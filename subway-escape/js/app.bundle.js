(()=>{var _c="160";var Wd=0,Uh=1,Xd=2;var Sf=1,Yd=2,hi=3,wn=0,Qt=1,Ft=2;var Si=0,Us=1,di=2,Nh=3,Bh=4,qd=5,qi=100,Zd=101,$d=102,Oh=103,Hh=104,Kd=200,jd=201,Jd=202,Qd=203,Cl=204,Pl=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,cp=0,hp=1,up=2,Do=3,fp=4,dp=5,pp=6,mp=7,wf=0,gp=1,yp=2,$n=0,xp=1,_p=2,vp=3,Mp=4,Ep=5,Tp=6,Fh="attached",bp="detached",Af=300,Os=301,Hs=302,Ll=303,Il=304,fa=306,yn=1e3,fn=1001,Lr=1002,Vt=1003,Uo=1004;var br=1005;var At=1006,vc=1007;var wi=1008;var Kn=1009,Sp=1010,wp=1011,Mc=1012,Rf=1013,Ti=1014,ui=1015,Qi=1016,Cf=1017,Pf=1018,Ki=1020,Ap=1021,mn=1023,Rp=1024,Cp=1025,ji=1026,Fs=1027,Pp=1028,Lf=1029,Lp=1030,If=1031,Df=1033,Ya=33776,qa=33777,Za=33778,$a=33779,kh=35840,zh=35841,Gh=35842,Vh=35843,Uf=36196,Wh=37492,Xh=37496,Yh=37808,qh=37809,Zh=37810,$h=37811,Kh=37812,jh=37813,Jh=37814,Qh=37815,eu=37816,tu=37817,nu=37818,iu=37819,su=37820,ru=37821,Ka=36492,ou=36494,au=36495,Ip=36283,lu=36284,cu=36285,hu=36286;var ks=2300,es=2301,ja=2302,uu=2400,fu=2401,du=2402,Dp=2500;var Nf=0,da=1,Gr=2,Bf=3e3,Ji=3001,Up=3200,Np=3201,Of=0,Bp=1,gn="",lt="srgb",Xt="srgb-linear",Ec="display-p3",pa="display-p3-linear",No="linear",wt="srgb",Bo="rec709",Oo="p3";var us=7680;var pu=519,Op=512,Hp=513,Fp=514,Hf=515,kp=516,zp=517,Gp=518,Vp=519,Dl=35044;var mu="300 es",Ul=1035,fi=2e3,Ho=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Sr=Math.PI/180,zs=180/Math.PI;function Wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Wt(s,e,t){return Math.max(e,Math.min(t,s))}function Tc(s,e){return(s%e+e)%e}function Wp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xp(s,e,t){return s!==e?(t-s)/(e-s):0}function wr(s,e,t){return(1-t)*s+t*e}function Yp(s,e,t,n){return wr(s,e,1-Math.exp(-t*n))}function qp(s,e=1){return e-Math.abs(Tc(s,e*2)-e)}function Zp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $p(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Kp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jp(s,e){return s+Math.random()*(e-s)}function Jp(s){return s*(.5-Math.random())}function Qp(s){s!==void 0&&(gu=s);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e0(s){return s*Sr}function t0(s){return s*zs}function Nl(s){return(s&s-1)===0&&s!==0}function n0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function i0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ff={DEG2RAD:Sr,RAD2DEG:zs,generateUUID:Wn,clamp:Wt,euclideanModulo:Tc,mapLinear:Wp,inverseLerp:Xp,lerp:wr,damp:Yp,pingpong:qp,smoothstep:Zp,smootherstep:$p,randInt:Kp,randFloat:jp,randFloatSpread:Jp,seededRandom:Qp,degToRad:e0,radToDeg:t0,isPowerOfTwo:Nl,ceilPowerOfTwo:n0,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:i0,normalize:_t,denormalize:Zn},xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],x=i[1],_=i[4],T=i[7],A=i[2],M=i[5],S=i[8];return r[0]=o*y+a*x+l*A,r[3]=o*m+a*_+l*M,r[6]=o*d+a*T+l*S,r[1]=c*y+u*x+h*A,r[4]=c*m+u*_+h*M,r[7]=c*d+u*T+h*S,r[2]=f*y+p*x+g*A,r[5]=f*m+p*_+g*M,r[8]=f*d+p*T+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,g=t*h+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(i*c-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new rt;function kf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function s0(){let s=Ir("canvas");return s.style.display="block",s}var yu={};function Ar(s){s in yu||(yu[s]=!0,console.warn(s))}var xu=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_u=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[Xt]:{transfer:No,primaries:Bo,toReference:s=>s,fromReference:s=>s},[lt]:{transfer:wt,primaries:Bo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[pa]:{transfer:No,primaries:Oo,toReference:s=>s.applyMatrix3(_u),fromReference:s=>s.applyMatrix3(xu)},[Ec]:{transfer:wt,primaries:Oo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(_u),fromReference:s=>s.applyMatrix3(xu).convertLinearToSRGB()}},r0=new Set([Xt,pa]),dt={enabled:!0,_workingColorSpace:Xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!r0.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=eo[e].toReference,i=eo[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return eo[s].primaries},getTransfer:function(s){return s===gn?No:eo[s].transfer}};function Ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fs===void 0&&(fs=Ir("canvas")),fs.width=e.width,fs.height=e.height;let n=fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ns(t[n]/255)*255):t[n]=Ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o0=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Wn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(el(i[o].image)):r.push(el(i[o]))}else r=el(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a0=0,nn=class s extends Ai{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=At,o=wi,a=mn,l=Kn,c=s.DEFAULT_ANISOTROPY,u=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Wn(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ji?lt:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===lt?Ji:Bf}set encoding(e){Ar("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?lt:gn}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Af;nn.DEFAULT_ANISOTROPY=1;var yt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(p+1)/2,A=(d+1)/2,M=(u+f)/4,S=(h+y)/4,B=(g+m)/4;return _>T&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=S/n):T>A?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=M/i,r=B/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=S/r,i=B/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-y)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ar("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ji?lt:gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*y,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let A=Math.sqrt(_),M=Math.atan2(A,d*x);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}let T=a*x;if(l=l*m+f*T,c=c*m+p*T,u=u*m+g*T,h=h*m+y*T,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new D,vu=new pn,In=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),no.subVectors(this.max,pr),ds.subVectors(e.a,pr),ps.subVectors(e.b,pr),ms.subVectors(e.c,pr),xi.subVectors(ps,ds),_i.subVectors(ms,ps),Gi.subVectors(ds,ms);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return!nl(t,ds,ps,ms,no)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,ds,ps,ms,no))?!1:(io.crossVectors(xi,_i),t=[io.x,io.y,io.z],nl(t,ds,ps,ms,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,to=new In,ds=new D,ps=new D,ms=new D,xi=new D,_i=new D,Gi=new D,pr=new D,no=new D,io=new D,Vi=new D;function nl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vi.fromArray(s,r);let a=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var l0=new In,mr=new D,il=new D,An=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(il)),this.expandByPoint(mr.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new D,sl=new D,so=new D,vi=new D,rl=new D,ro=new D,ol=new D,ts=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sl.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(so),a=vi.dot(this.direction),l=-vi.dot(so),c=vi.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(sl).addScaledVector(so,f),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,r){rl.subVectors(t,e),ro.subVectors(n,e),ol.crossVectors(rl,ro);let o=this.direction.dot(ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(ro.crossVectors(vi,ro));if(l<0)return null;let c=a*this.direction.dot(rl.cross(vi));if(c<0||l+c>o)return null;let u=-a*vi.dot(ol);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,g,y,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,h0)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Mi.crossVectors(n,bn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Mi.crossVectors(n,bn)),Mi.normalize(),oo.crossVectors(bn,Mi),i[0]=Mi.x,i[4]=oo.x,i[8]=bn.x,i[1]=Mi.y,i[5]=oo.y,i[9]=bn.y,i[2]=Mi.z,i[6]=oo.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],x=n[3],_=n[7],T=n[11],A=n[15],M=i[0],S=i[4],B=i[8],E=i[12],R=i[1],H=i[5],Y=i[9],se=i[13],P=i[2],I=i[6],L=i[10],N=i[14],U=i[3],k=i[7],O=i[11],W=i[15];return r[0]=o*M+a*R+l*P+c*U,r[4]=o*S+a*H+l*I+c*k,r[8]=o*B+a*Y+l*L+c*O,r[12]=o*E+a*se+l*N+c*W,r[1]=u*M+h*R+f*P+p*U,r[5]=u*S+h*H+f*I+p*k,r[9]=u*B+h*Y+f*L+p*O,r[13]=u*E+h*se+f*N+p*W,r[2]=g*M+y*R+m*P+d*U,r[6]=g*S+y*H+m*I+d*k,r[10]=g*B+y*Y+m*L+d*O,r[14]=g*E+y*se+m*N+d*W,r[3]=x*M+_*R+T*P+A*U,r[7]=x*S+_*H+T*I+A*k,r[11]=x*B+_*Y+T*L+A*O,r[15]=x*E+_*se+T*N+A*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+d*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],x=h*m*c-y*f*c+y*l*p-a*m*p-h*l*d+a*f*d,_=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,T=u*y*c-g*h*c+g*a*p-o*y*p-u*a*d+o*h*d,A=g*h*l-u*y*l-g*a*f+o*y*f+u*a*m-o*h*m,M=t*x+n*_+i*T+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(y*f*r-h*m*r-y*i*p+n*m*p+h*i*d-n*f*d)*S,e[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*d+n*l*d)*S,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*S,e[4]=_*S,e[5]=(u*m*r-g*f*r+g*i*p-t*m*p-u*i*d+t*f*d)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*d-t*l*d)*S,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*p+t*l*p)*S,e[8]=T*S,e[9]=(g*h*r-u*y*r-g*n*p+t*y*p+u*n*d-t*h*d)*S,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*d+t*a*d)*S,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*S,e[12]=A*S,e[13]=(u*y*i-g*h*i+g*n*f-t*y*f-u*n*m+t*h*m)*S,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*m-t*a*m)*S,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,g=r*h,y=o*u,m=o*h,d=a*h,x=l*c,_=l*u,T=l*h,A=n.x,M=n.y,S=n.z;return i[0]=(1-(y+d))*A,i[1]=(p+T)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(p-T)*M,i[5]=(1-(f+d))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(g+_)*S,i[9]=(m-x)*S,i[10]=(1-(f+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=gs.set(i[0],i[1],i[2]).length(),o=gs.set(i[4],i[5],i[6]).length(),a=gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let c=1/r,u=1/o,h=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=fi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(a===fi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=fi){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),f=(t+e)*c,p=(n+i)*u,g,y;if(a===fi)g=(o+r)*h,y=-2*h;else if(a===Ho)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new D,zn=new qe,c0=new D(0,0,0),h0=new D(1,1,1),Mi=new D,oo=new D,bn=new D,Mu=new qe,Eu=new pn,Ri=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,Tu=new D,ys=new pn,oi=new qe,ao=new D,gr=new D,f0=new D,d0=new pn,bu=new D(1,0,0),Su=new D(0,1,0),wu=new D(0,0,1),p0={type:"added"},m0={type:"removed"},Rt=class s extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new Ri,n=new pn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new rt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(gr,ao,this.up):oi.lookAt(ao,gr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(p0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,f0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new D,ai=new D,al=new D,li=new D,xs=new D,_s=new D,Au=new D,ll=new D,cl=new D,hl=new D,lo=!1,$i=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),ai.subVectors(n,t),al.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(ai),l=Gn.dot(al),c=ai.dot(ai),u=ai.dot(al),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getUV(e,t,n,i,r,o,a,l){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),ai.subVectors(e,t),Gn.cross(ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Gn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xs.subVectors(i,n),_s.subVectors(r,n),ll.subVectors(e,n);let l=xs.dot(ll),c=_s.dot(ll);if(l<=0&&c<=0)return t.copy(n);cl.subVectors(e,i);let u=xs.dot(cl),h=_s.dot(cl);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(xs,o);hl.subVectors(e,r);let p=xs.dot(hl),g=_s.dot(hl);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(_s,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Au.subVectors(r,i),a=(h-u)/(h-u+(p-g)),t.copy(i).addScaledVector(Au,a);let d=1/(m+y+f);return o=y*d,a=f*d,t.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},co={h:0,s:0,l:0};function ul(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Tc(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return dt.fromWorkingColorSpace(an.copy(this),e),Math.round(Wt(an.r*255,0,255))*65536+Math.round(Wt(an.g*255,0,255))*256+Math.round(Wt(an.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=lt){dt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(co);let n=wr(Ei.h,co.h,t),i=wr(Ei.s,co.s,t),r=wr(Ei.l,co.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new De;De.NAMES=zf;var g0=0,xn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Us,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Pl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==Pl&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ct=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new D,ho=new xe,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dl&&(e.usage=this.usage),e}};var Vo=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var y0=0,Ln=new qe,fl=new Rt,vs=new D,Sn=new In,yr=new In,Jt=new D,Yt=class s extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Wo:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new vt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Sn.min,yr.min),Sn.expandByPoint(Jt),Jt.addVectors(Sn.max,yr.max),Sn.expandByPoint(Jt)):(Sn.expandByPoint(yr.min),Sn.expandByPoint(yr.max))}Sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Jt.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(e,c),Jt.add(vs)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let R=0;R<a;R++)c[R]=new D,u[R]=new D;let h=new D,f=new D,p=new D,g=new xe,y=new xe,m=new xe,d=new D,x=new D;function _(R,H,Y){h.fromArray(i,R*3),f.fromArray(i,H*3),p.fromArray(i,Y*3),g.fromArray(o,R*2),y.fromArray(o,H*2),m.fromArray(o,Y*2),f.sub(h),p.sub(h),y.sub(g),m.sub(g);let se=1/(y.x*m.y-m.x*y.y);isFinite(se)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(se),x.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(se),c[R].add(d),c[H].add(d),c[Y].add(d),u[R].add(x),u[H].add(x),u[Y].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let R=0,H=T.length;R<H;++R){let Y=T[R],se=Y.start,P=Y.count;for(let I=se,L=se+P;I<L;I+=3)_(n[I+0],n[I+1],n[I+2])}let A=new D,M=new D,S=new D,B=new D;function E(R){S.fromArray(r,R*3),B.copy(S);let H=c[R];A.copy(H),A.sub(S.multiplyScalar(S.dot(H))).normalize(),M.crossVectors(B,H);let se=M.dot(u[R])<0?-1:1;l[R*4]=A.x,l[R*4+1]=A.y,l[R*4+2]=A.z,l[R*4+3]=se}for(let R=0,H=T.length;R<H;++R){let Y=T[R],se=Y.start,P=Y.count;for(let I=se,L=se+P;I<L;I+=3)E(n[I+0]),E(n[I+1]),E(n[I+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new Gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new qe,Wi=new ts,uo=new An,Cu=new D,Ms=new D,Es=new D,Ts=new D,dl=new D,fo=new D,po=new xe,mo=new xe,go=new xe,Pu=new D,Lu=new D,Iu=new D,yo=new D,xo=new D,z=class extends Rt{constructor(e=new Yt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(dl.fromBufferAttribute(h,e),o?fo.addScaledVector(dl,u):fo.addScaledVector(dl.sub(t),u))}t.add(fo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(uo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(uo,Cu)===null||Wi.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=x,A=_;T<A;T+=3){let M=a.getX(T),S=a.getX(T+1),B=a.getX(T+2);i=_o(this,d,e,n,c,u,h,M,S,B),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=a.getX(m),_=a.getX(m+1),T=a.getX(m+2);i=_o(this,o,e,n,c,u,h,x,_,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let T=x,A=_;T<A;T+=3){let M=T,S=T+1,B=T+2;i=_o(this,d,e,n,c,u,h,M,S,B),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=m,_=m+1,T=m+2;i=_o(this,o,e,n,c,u,h,x,_,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function x0(s,e,t,n,i,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===wn,a),l===null)return null;xo.copy(a),xo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:s}}function _o(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ms),s.getVertexPosition(l,Es),s.getVertexPosition(c,Ts);let u=x0(s,e,t,n,Ms,Es,Ts,yo);if(u){i&&(po.fromBufferAttribute(i,a),mo.fromBufferAttribute(i,l),go.fromBufferAttribute(i,c),u.uv=$i.getInterpolation(yo,Ms,Es,Ts,po,mo,go,new xe)),r&&(po.fromBufferAttribute(r,a),mo.fromBufferAttribute(r,l),go.fromBufferAttribute(r,c),u.uv1=$i.getInterpolation(yo,Ms,Es,Ts,po,mo,go,new xe),u.uv2=u.uv1),o&&(Pu.fromBufferAttribute(o,a),Lu.fromBufferAttribute(o,l),Iu.fromBufferAttribute(o,c),u.normal=$i.getInterpolation(yo,Ms,Es,Ts,Pu,Lu,Iu,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};$i.getNormal(Ms,Es,Ts,h.normal),u.face=h}return u}var $=class s extends Yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function g(y,m,d,x,_,T,A,M,S,B,E){let R=T/S,H=A/B,Y=T/2,se=A/2,P=M/2,I=S+1,L=B+1,N=0,U=0,k=new D;for(let O=0;O<L;O++){let W=O*H-se;for(let te=0;te<I;te++){let G=te*R-Y;k[y]=G*x,k[m]=W*_,k[d]=P,c.push(k.x,k.y,k.z),k[y]=0,k[m]=0,k[d]=M>0?1:-1,u.push(k.x,k.y,k.z),h.push(te/S),h.push(1-O/B),N+=1}}for(let O=0;O<B;O++)for(let W=0;W<S;W++){let te=f+W+I*O,G=f+W+I*(O+1),J=f+(W+1)+I*(O+1),de=f+(W+1)+I*O;l.push(te,G,de),l.push(G,J,de),U+=6}a.addGroup(p,U,E),p+=U,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(s){let e={};for(let t=0;t<s.length;t++){let n=Gs(s[t]);for(let i in n)e[i]=n[i]}return e}function _0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gf(s){return s.getRenderTarget()===null?s.outputColorSpace:dt.workingColorSpace}var Ks={clone:Gs,merge:un},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends Vs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ss=1,Hl=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(bs,Ss,e,t);i.layers=this.layers,this.add(i);let r=new Ht(bs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new Ht(bs,Ss,e,t);o.layers=this.layers,this.add(o);let a=new Ht(bs,Ss,e,t);a.layers=this.layers,this.add(a);let l=new Ht(bs,Ss,e,t);l.layers=this.layers,this.add(l);let c=new Ht(bs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends nn{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fl=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ar("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?lt:gn),this.texture=new Xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:At}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Si});r.uniforms.tEquirect.value=t;let o=new z(i,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=At),new Hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},pl=new D,E0=new D,T0=new rt,Vn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pl.subVectors(n,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T0.getNormalMatrix(e),i=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new An,vo=new D,Ur=class{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],x=i[13],_=i[14],T=i[15];if(n[0].setComponents(l-r,f-c,m-p,T-d).normalize(),n[1].setComponents(l+r,f+c,m+p,T+d).normalize(),n[2].setComponents(l+o,f+u,m+g,T+x).normalize(),n[3].setComponents(l-o,f-u,m-g,T-x).normalize(),n[4].setComponents(l-a,f-h,m-y,T-_).normalize(),t===fi)n[5].setComponents(l+a,f+h,m+y,T+_).normalize();else if(t===Ho)n[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vo.x=i.normal.x>0?e.max.x:e.min.x,vo.y=i.normal.y>0?e.max.y:e.min.y,vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function b0(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,u){let h=c.array,f=c.usage,p=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,f),c.onUploadCallback();let y;if(h instanceof Float32Array)y=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=s.SHORT;else if(h instanceof Uint32Array)y=s.UNSIGNED_INT;else if(h instanceof Int32Array)y=s.INT;else if(h instanceof Int8Array)y=s.BYTE;else if(h instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let f=u.array,p=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,c),p.count===-1&&g.length===0&&s.bufferSubData(h,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let d=g[y];t?s.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):s.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):s.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,i(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Pe=class s extends Yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let x=d*f-o;for(let _=0;_<c;_++){let T=_*h-r;g.push(T,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let _=x+c*d,T=x+c*(d+1),A=x+1+c*(d+1),M=x+1+c*d;p.push(_,T,M),p.push(T,A,M)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`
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
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:I0,batching_pars_vertex:D0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:B0,bsdfs:O0,iridescence_fragment:H0,bumpmap_pars_fragment:F0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:q0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:ym,lights_toon_fragment:_m,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Em,lights_physical_fragment:Tm,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:wm,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Im,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:Om,morphcolor_vertex:Hm,morphnormal_vertex:Fm,morphtarget_pars_vertex:km,morphtarget_vertex:zm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:Ym,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:jm,opaque_fragment:Jm,packing:Qm,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:yg,transmission_fragment:xg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:Eg,worldpos_vertex:Tg,background_vert:bg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Ig,distanceRGBA_frag:Dg,equirect_vert:Ug,equirect_frag:Ng,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:Hg,meshbasic_frag:Fg,meshlambert_vert:kg,meshlambert_frag:zg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:Yg,meshphong_frag:qg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:jg,points_vert:Jg,points_frag:Qg,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},ve={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qn={basic:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:un([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:un([ve.lights,ve.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};qn.physical={uniforms:un([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Mo={r:0,b:0,g:0};function sy(s,e,t,n,i,r,o){let a=new De(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(m,d){let x=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?t:e).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===fa)?(u===void 0&&(u=new z(new $(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Gs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=dt.getTransfer(_.colorSpace)!==wt,(h!==_||f!==_.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new z(new Pe(2,2),new _n({name:"BackgroundMaterial",uniforms:Gs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=dt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,d){m.getRGB(Mo,Gf(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function ry(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,u=!1;function h(P,I,L,N,U){let k=!1;if(o){let O=y(N,L,I);c!==O&&(c=O,p(c.object)),k=d(P,N,L,U),k&&x(P,N,L,U)}else{let O=I.wireframe===!0;(c.geometry!==N.id||c.program!==L.id||c.wireframe!==O)&&(c.geometry=N.id,c.program=L.id,c.wireframe=O,k=!0)}U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(k||u)&&(u=!1,B(P,I,L,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function y(P,I,L){let N=L.wireframe===!0,U=a[P.id];U===void 0&&(U={},a[P.id]=U);let k=U[I.id];k===void 0&&(k={},U[I.id]=k);let O=k[N];return O===void 0&&(O=m(f()),k[N]=O),O}function m(P){let I=[],L=[],N=[];for(let U=0;U<i;U++)I[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,I,L,N){let U=c.attributes,k=I.attributes,O=0,W=L.getAttributes();for(let te in W)if(W[te].location>=0){let J=U[te],de=k[te];if(de===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;O++}return c.attributesNum!==O||c.index!==N}function x(P,I,L,N){let U={},k=I.attributes,O=0,W=L.getAttributes();for(let te in W)if(W[te].location>=0){let J=k[te];J===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),U[te]=de,O++}c.attributes=U,c.attributesNum=O,c.index=N}function _(){let P=c.newAttributes;for(let I=0,L=P.length;I<L;I++)P[I]=0}function T(P){A(P,0)}function A(P,I){let L=c.newAttributes,N=c.enabledAttributes,U=c.attributeDivisors;L[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),U[P]!==I&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),U[P]=I)}function M(){let P=c.newAttributes,I=c.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==P[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function S(P,I,L,N,U,k,O){O===!0?s.vertexAttribIPointer(P,I,L,U,k):s.vertexAttribPointer(P,I,L,N,U,k)}function B(P,I,L,N){if(n.isWebGL2===!1&&(P.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let U=N.attributes,k=L.getAttributes(),O=I.defaultAttributeValues;for(let W in k){let te=k[W];if(te.location>=0){let G=U[W];if(G===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let J=G.normalized,de=G.itemSize,Se=t.get(G);if(Se===void 0)continue;let Te=Se.buffer,Le=Se.type,ke=Se.bytesPerElement,Ie=n.isWebGL2===!0&&(Le===s.INT||Le===s.UNSIGNED_INT||G.gpuType===Rf);if(G.isInterleavedBufferAttribute){let Ke=G.data,q=Ke.stride,Lt=G.offset;if(Ke.isInstancedInterleavedBuffer){for(let Ue=0;Ue<te.locationSize;Ue++)A(te.location+Ue,Ke.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let Ue=0;Ue<te.locationSize;Ue++)T(te.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Ue=0;Ue<te.locationSize;Ue++)S(te.location+Ue,de/te.locationSize,Le,J,q*ke,(Lt+de/te.locationSize*Ue)*ke,Ie)}else{if(G.isInstancedBufferAttribute){for(let Ke=0;Ke<te.locationSize;Ke++)A(te.location+Ke,G.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ke=0;Ke<te.locationSize;Ke++)T(te.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Ke=0;Ke<te.locationSize;Ke++)S(te.location+Ke,de/te.locationSize,Le,J,de*ke,de/te.locationSize*Ke*ke,Ie)}}else if(O!==void 0){let J=O[W];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(te.location,J);break;case 3:s.vertexAttrib3fv(te.location,J);break;case 4:s.vertexAttrib4fv(te.location,J);break;default:s.vertexAttrib1fv(te.location,J)}}}}M()}function E(){Y();for(let P in a){let I=a[P];for(let L in I){let N=I[L];for(let U in N)g(N[U].object),delete N[U];delete I[L]}delete a[P]}}function R(P){if(a[P.id]===void 0)return;let I=a[P.id];for(let L in I){let N=I[L];for(let U in N)g(N[U].object),delete N[U];delete I[L]}delete a[P.id]}function H(P){for(let I in a){let L=a[I];if(L[P.id]===void 0)continue;let N=L[P.id];for(let U in N)g(N[U].object),delete N[U];delete L[P.id]}}function Y(){se(),u=!0,c!==l&&(c=l,p(c.object))}function se(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:se,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:T,disableUnusedAttributes:M}}function oy(s,e,t,n){let i=n.isWebGL2,r;function o(u){r=u}function a(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function ay(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),d=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=o||e.has("OES_texture_float"),A=_&&T,M=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:A,maxSamples:M}}function ly(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Vn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,_=x*4,T=d.clippingState||null;l.value=T,T=u(g,f,_,p);for(let A=0;A!==_;++A)T[A]=t[A];d.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=p+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,T=p;_!==y;++_,T+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function cy(s){let e=new WeakMap;function t(o,a){return a===Ll?o.mapping=Os:a===Il&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Il)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fl(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ws=class extends Vs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=4,Du=[.125,.215,.35,.446,.526,.582],Zi=20,ml=new Ws,Uu=new De,gl=null,yl=0,xl=0,Yi=(1+Math.sqrt(5))/2,ws=1/Yi,Nu=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Yi,ws),new D(0,Yi,-ws),new D(ws,0,Yi),new D(-ws,0,Yi),new D(Yi,ws,0),new D(-Yi,ws,0)],Yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){gl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,yl,xl),e.scissorTest=!1,Eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:At,minFilter:At,generateMipmaps:!1,type:Qi,format:mn,colorSpace:Xt,depthBuffer:!1},i=Bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,e,t)}return i}_compileMaterial(e){let t=new z(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,n,i){let a=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Uu),u.toneMapping=$n,u.autoClear=!1;let p=new ct({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new z(new $,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Uu),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let _=this._cubeSize;Eo(i,x*_,d>2?_:0,_,_),u.setRenderTarget(i),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Os||e.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Eo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Nu[(i-1)%Nu.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new z(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let d=[],x=0;for(let S=0;S<Zi;++S){let B=S/y,E=Math.exp(-B*B/2);d.push(E),S===0?x+=E:S<m&&(x+=2*E)}for(let S=0;S<d.length;S++)d[S]=d[S]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[i],A=3*T*(i>_-Is?i-_+Is:0),M=4*(this._cubeSize-T);Eo(t,A,M,3*T,2*T),l.setRenderTarget(t),l.render(h,ml)}};function hy(s){let e=[],t=[],n=[],i=s,r=s-Is+1+Du.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Is?l=Du[o-s+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,m=2,d=1,x=new Float32Array(y*g*p),_=new Float32Array(m*g*p),T=new Float32Array(d*g*p);for(let M=0;M<p;M++){let S=M%3*2/3-1,B=M>2?0:-1,E=[S,B,0,S+2/3,B,0,S+2/3,B+1,0,S,B,0,S+2/3,B+1,0,S,B+1,0];x.set(E,y*g*M),_.set(f,m*g*M);let R=[M,M,M,M,M,M];T.set(R,d*g*M)}let A=new Yt;A.setAttribute("position",new Gt(x,y)),A.setAttribute("uv",new Gt(_,m)),A.setAttribute("faceIndex",new Gt(T,d)),e.push(A),i>Is&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bu(s,e,t){let n=new dn(s,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function uy(s,e,t){let n=new Float32Array(Zi),i=new D(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ou(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function fy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Il,u=l===Os||l===Hs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Yo(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Yo(s));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function py(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let y=p[g];for(let m=0,d=y.length;m<d;m++)e.update(y[m],s.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,T=x.length;_<T;_+=3){let A=x[_+0],M=x[_+1],S=x[_+2];f.push(A,M,M,S,S,A)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,T=x.length/3-1;_<T;_+=3){let A=_+0,M=_+1,S=_+2;f.push(A,M,M,S,S,A)}}else return;let m=new(kf(f)?Wo:Vo)(f,1);m.version=y;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function my(s,e,t,n){let i=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,g){s.drawElements(r,g,a,p*l),t.update(g,r,1)}function h(p,g,y){if(y===0)return;let m,d;if(i)m=s,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,a,p*l,y),t.update(g,r,y)}function f(p,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,y);let d=0;for(let x=0;x<y;x++)d+=g[x];t.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function gy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yy(s,e){return s[0]-e[0]}function xy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function _y(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new yt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,y=r.get(u);if(y===void 0||y.count!==g){let P=function(){Y.dispose(),r.delete(u),u.removeEventListener("dispose",P)};y!==void 0&&y.texture.dispose();let x=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,A=u.morphAttributes.position||[],M=u.morphAttributes.normal||[],S=u.morphAttributes.color||[],B=0;x===!0&&(B=1),_===!0&&(B=2),T===!0&&(B=3);let E=u.attributes.position.count*B,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let H=new Float32Array(E*R*4*g),Y=new Go(H,E,R,g);Y.type=ui,Y.needsUpdate=!0;let se=B*4;for(let I=0;I<g;I++){let L=A[I],N=M[I],U=S[I],k=E*R*4*I;for(let O=0;O<L.count;O++){let W=O*se;x===!0&&(o.fromBufferAttribute(L,O),H[k+W+0]=o.x,H[k+W+1]=o.y,H[k+W+2]=o.z,H[k+W+3]=0),_===!0&&(o.fromBufferAttribute(N,O),H[k+W+4]=o.x,H[k+W+5]=o.y,H[k+W+6]=o.z,H[k+W+7]=0),T===!0&&(o.fromBufferAttribute(U,O),H[k+W+8]=o.x,H[k+W+9]=o.y,H[k+W+10]=o.z,H[k+W+11]=U.itemSize===4?o.w:1)}}y={count:g,texture:Y,size:new xe(E,R)},r.set(u,y),u.addEventListener("dispose",P)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let d=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",d),h.getUniforms().setValue(s,"morphTargetInfluences",f),h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<p;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(xy);for(let _=0;_<8;_++)_<p&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(yy);let y=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let _=0;_<8;_++){let T=a[_],A=T[0],M=T[1];A!==Number.MAX_SAFE_INTEGER&&M?(y&&u.getAttribute("morphTarget"+_)!==y[A]&&u.setAttribute("morphTarget"+_,y[A]),m&&u.getAttribute("morphNormal"+_)!==m[A]&&u.setAttribute("morphNormal"+_,m[A]),i[_]=M,d+=M):(y&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),m&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}let x=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function vy(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var qo=class extends nn{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:ji,u!==ji&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ji&&(n=Ti),n===void 0&&u===Fs&&(n=Ki),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wf=new nn,Xf=new qo(1,1);Xf.compareFunction=Hf;var Yf=new Go,qf=new Ol,Zf=new Xo,Fu=[],ku=[],zu=new Float32Array(16),Gu=new Float32Array(9),Vu=new Float32Array(4);function js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ma(s,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function My(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function Ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function Sy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Vu.set(n),s.uniformMatrix2fv(this.addr,!1,Vu),Zt(t,n)}}function wy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Gu.set(n),s.uniformMatrix3fv(this.addr,!1,Gu),Zt(t,n)}}function Ay(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;zu.set(n),s.uniformMatrix4fv(this.addr,!1,zu),Zt(t,n)}}function Ry(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function Iy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function By(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Xf:Wf;t.setTexture2D(e||r,i)}function Oy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qf,i)}function Hy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zf,i)}function Fy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yf,i)}function ky(s){switch(s){case 5126:return My;case 35664:return Ey;case 35665:return Ty;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Iy;case 36294:return Dy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Fy}}function zy(s,e){s.uniform1fv(this.addr,e)}function Gy(s,e){let t=js(e,this.size,2);s.uniform2fv(this.addr,t)}function Vy(s,e){let t=js(e,this.size,3);s.uniform3fv(this.addr,t)}function Wy(s,e){let t=js(e,this.size,4);s.uniform4fv(this.addr,t)}function Xy(s,e){let t=js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Yy(s,e){let t=js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qy(s,e){let t=js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zy(s,e){s.uniform1iv(this.addr,e)}function $y(s,e){s.uniform2iv(this.addr,e)}function Ky(s,e){s.uniform3iv(this.addr,e)}function jy(s,e){s.uniform4iv(this.addr,e)}function Jy(s,e){s.uniform1uiv(this.addr,e)}function Qy(s,e){s.uniform2uiv(this.addr,e)}function ex(s,e){s.uniform3uiv(this.addr,e)}function tx(s,e){s.uniform4uiv(this.addr,e)}function nx(s,e,t){let n=this.cache,i=e.length,r=ma(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Wf,r[o])}function ix(s,e,t){let n=this.cache,i=e.length,r=ma(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||qf,r[o])}function sx(s,e,t){let n=this.cache,i=e.length,r=ma(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zf,r[o])}function rx(s,e,t){let n=this.cache,i=e.length,r=ma(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function ox(s){switch(s){case 5126:return zy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return Yy;case 35676:return qy;case 5124:case 35670:return Zy;case 35667:case 35671:return $y;case 35668:case 35672:return Ky;case 35669:case 35673:return jy;case 5125:return Jy;case 36294:return Qy;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ox(t.type)}},Gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function Wu(s,e){s.seq.push(e),s.map[e.id]=e}function ax(s,e,t){let n=s.name,i=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),o=_l.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Wu(t,c===void 0?new kl(a,s,e):new zl(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Gl(a),Wu(t,h)),t=h}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);ax(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Xu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var lx=37297,cx=0;function hx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ux(s){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(s),n;switch(e===t?n="":e===Oo&&t===Bo?n="LinearDisplayP3ToLinearSRGB":e===Bo&&t===Oo&&(n="LinearSRGBToLinearDisplayP3"),s){case Xt:case pa:return[n,"LinearTransferOETF"];case lt:case Ec:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Yu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+hx(s.getShaderSource(e),o)}else return i}function fx(s,e){let t=ux(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function dx(s,e){let t;switch(e){case xp:t="Linear";break;case _p:t="Reinhard";break;case vp:t="OptimizedCineon";break;case Mp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function px(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ds).join(`
`)}function gx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ds(s){return s!==""}function qu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(s){return s.replace(xx,vx)}var _x=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vx(s,e){let t=et[e];if(t===void 0){let n=_x.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(s){return s.replace(Mx,Ex)}function Ex(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ku(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function bx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Os:case Hs:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function wx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wf:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Rx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Tx(t),c=bx(t),u=Sx(t),h=wx(t),f=Ax(t),p=t.isWebGL2?"":px(t),g=mx(t),y=gx(r),m=i.createProgram(),d,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ds).join(`
`),d.length>0&&(d+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ds).join(`
`),x.length>0&&(x+=`
`)):(d=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),x=[p,Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?et.tonemapping_pars_fragment:"",t.toneMapping!==$n?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Vl(o),o=qu(o,t),o=Zu(o,t),a=Vl(a),a=qu(a,t),a=Zu(a,t),o=$u(o),a=$u(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=_+d+o,A=_+x+a,M=Xu(i,i.VERTEX_SHADER,T),S=Xu(i,i.FRAGMENT_SHADER,A);i.attachShader(m,M),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function B(Y){if(s.debug.checkShaderErrors){let se=i.getProgramInfoLog(m).trim(),P=i.getShaderInfoLog(M).trim(),I=i.getShaderInfoLog(S).trim(),L=!0,N=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,S);else{let U=Yu(i,M,"vertex"),k=Yu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+se+`
`+U+`
`+k)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(P===""||I==="")&&(N=!1);N&&(Y.diagnostics={runnable:L,programLog:se,vertexShader:{log:P,prefix:d},fragmentShader:{log:I,prefix:x}})}i.deleteShader(M),i.deleteShader(S),E=new Bs(i,m),R=yx(i,m)}let E;this.getUniforms=function(){return E===void 0&&B(this),E};let R;this.getAttributes=function(){return R===void 0&&B(this),R};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(m,lx)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var Cx=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Px(s,e,t,n,i,r,o){let a=new Dr,l=new Wl,c=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return E===0?"uv":`uv${E}`}function m(E,R,H,Y,se){let P=Y.fog,I=se.geometry,L=E.isMeshStandardMaterial?Y.environment:null,N=(E.isMeshStandardMaterial?t:e).get(E.envMap||L),U=N&&N.mapping===fa?N.image.height:null,k=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=O!==void 0?O.length:0,te=0;I.morphAttributes.position!==void 0&&(te=1),I.morphAttributes.normal!==void 0&&(te=2),I.morphAttributes.color!==void 0&&(te=3);let G,J,de,Se;if(k){let ln=qn[k];G=ln.vertexShader,J=ln.fragmentShader}else G=E.vertexShader,J=E.fragmentShader,l.update(E),de=l.getVertexShaderID(E),Se=l.getFragmentShaderID(E);let Te=s.getRenderTarget(),Le=se.isInstancedMesh===!0,ke=se.isBatchedMesh===!0,Ie=!!E.map,Ke=!!E.matcap,q=!!N,Lt=!!E.aoMap,Ue=!!E.lightMap,He=!!E.bumpMap,Re=!!E.normalMap,he=!!E.displacementMap,ne=!!E.emissiveMap,w=!!E.metalnessMap,b=!!E.roughnessMap,V=E.anisotropy>0,ie=E.clearcoat>0,ee=E.iridescence>0,Q=E.sheen>0,ue=E.transmission>0,re=V&&!!E.anisotropyMap,fe=ie&&!!E.clearcoatMap,Ce=ie&&!!E.clearcoatNormalMap,Ne=ie&&!!E.clearcoatRoughnessMap,oe=ee&&!!E.iridescenceMap,ft=ee&&!!E.iridescenceThicknessMap,$e=Q&&!!E.sheenColorMap,Ge=Q&&!!E.sheenRoughnessMap,Oe=!!E.specularMap,Ae=!!E.specularColorMap,Xe=!!E.specularIntensityMap,ut=ue&&!!E.transmissionMap,gt=ue&&!!E.thicknessMap,je=!!E.gradientMap,me=!!E.alphaMap,F=E.alphaTest>0,Me=!!E.alphaHash,Ee=!!E.extensions,Ve=!!I.attributes.uv1,Fe=!!I.attributes.uv2,Et=!!I.attributes.uv3,Tt=$n;return E.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Tt=s.toneMapping),{isWebGL2:u,shaderID:k,shaderType:E.type,shaderName:E.name,vertexShader:G,fragmentShader:J,defines:E.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ke,instancing:Le,instancingColor:Le&&se.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Xt,map:Ie,matcap:Ke,envMap:q,envMapMode:q&&N.mapping,envMapCubeUVHeight:U,aoMap:Lt,lightMap:Ue,bumpMap:He,normalMap:Re,displacementMap:f&&he,emissiveMap:ne,normalMapObjectSpace:Re&&E.normalMapType===Bp,normalMapTangentSpace:Re&&E.normalMapType===Of,metalnessMap:w,roughnessMap:b,anisotropy:V,anisotropyMap:re,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ne,iridescence:ee,iridescenceMap:oe,iridescenceThicknessMap:ft,sheen:Q,sheenColorMap:$e,sheenRoughnessMap:Ge,specularMap:Oe,specularColorMap:Ae,specularIntensityMap:Xe,transmission:ue,transmissionMap:ut,thicknessMap:gt,gradientMap:je,opaque:E.transparent===!1&&E.blending===Us,alphaMap:me,alphaTest:F,alphaHash:Me,combine:E.combine,mapUv:Ie&&y(E.map.channel),aoMapUv:Lt&&y(E.aoMap.channel),lightMapUv:Ue&&y(E.lightMap.channel),bumpMapUv:He&&y(E.bumpMap.channel),normalMapUv:Re&&y(E.normalMap.channel),displacementMapUv:he&&y(E.displacementMap.channel),emissiveMapUv:ne&&y(E.emissiveMap.channel),metalnessMapUv:w&&y(E.metalnessMap.channel),roughnessMapUv:b&&y(E.roughnessMap.channel),anisotropyMapUv:re&&y(E.anisotropyMap.channel),clearcoatMapUv:fe&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&y(E.sheenRoughnessMap.channel),specularMapUv:Oe&&y(E.specularMap.channel),specularColorMapUv:Ae&&y(E.specularColorMap.channel),specularIntensityMapUv:Xe&&y(E.specularIntensityMap.channel),transmissionMapUv:ut&&y(E.transmissionMap.channel),thicknessMapUv:gt&&y(E.thicknessMap.channel),alphaMapUv:me&&y(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||V),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:Fe,vertexUv3s:Et,pointsUvs:se.isPoints===!0&&!!I.attributes.uv&&(Ie||me),fog:!!P,useFog:E.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:se.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:te,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ie&&E.map.isVideoTexture===!0&&dt.getTransfer(E.map.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ft,flipSided:E.side===Qt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Ee&&E.extensions.derivatives===!0,extensionFragDepth:Ee&&E.extensions.fragDepth===!0,extensionDrawBuffers:Ee&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ee&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ee&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let H in E.defines)R.push(H),R.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(x(R,E),_(R,E),R.push(s.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapCubeUVHeight),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.morphAttributeCount),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function _(E,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),E.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function T(E){let R=g[E.type],H;if(R){let Y=qn[R];H=Ks.clone(Y.uniforms)}else H=E.uniforms;return H}function A(E,R){let H;for(let Y=0,se=c.length;Y<se;Y++){let P=c[Y];if(P.cacheKey===R){H=P,++H.usedTimes;break}}return H===void 0&&(H=new Rx(s,R,E,r),c.push(H)),H}function M(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),E.destroy()}}function S(E){l.remove(E)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:T,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:B}}function Lx(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ju(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ju(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,g,y,m){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},s[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=y,d.group=m),e++,d}function a(h,f,p,g,y,m){let d=o(h,f,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(h,f,p,g,y,m){let d=o(h,f,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Ix),n.length>1&&n.sort(f||ju),i.length>1&&i.sort(f||ju)}function u(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Dx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ju,s.set(n,[o])):i>=r.length?(o=new Ju,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ux(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new De};break;case"SpotLight":t={position:new D,direction:new D,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Nx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Bx=0;function Ox(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hx(s,e){let t=new Ux,n=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);let r=new D,o=new qe,a=new qe;function l(u,h){let f=0,p=0,g=0;for(let Y=0;Y<9;Y++)i.probe[Y].set(0,0,0);let y=0,m=0,d=0,x=0,_=0,T=0,A=0,M=0,S=0,B=0,E=0;u.sort(Ox);let R=h===!0?Math.PI:1;for(let Y=0,se=u.length;Y<se;Y++){let P=u[Y],I=P.color,L=P.intensity,N=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=I.r*L*R,p+=I.g*L*R,g+=I.b*L*R;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],L);E++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*R),P.castShadow){let O=P.shadow,W=n.get(P);W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,i.directionalShadow[y]=W,i.directionalShadowMap[y]=U,i.directionalShadowMatrix[y]=P.shadow.matrix,T++}i.directional[y]=k,y++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(I).multiplyScalar(L*R),k.distance=N,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[d]=k;let O=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,O.updateMatrices(P),P.castShadow&&B++),i.spotLightMatrix[d]=O.matrix,P.castShadow){let W=n.get(P);W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,i.spotShadow[d]=W,i.spotShadowMap[d]=U,M++}d++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(I).multiplyScalar(L),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=k,x++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*R),k.distance=P.distance,k.decay=P.decay,P.castShadow){let O=P.shadow,W=n.get(P);W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=P.shadow.matrix,A++}i.point[m]=k,m++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(L*R),k.groundColor.copy(P.groundColor).multiplyScalar(L*R),i.hemi[_]=k,_++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=g;let H=i.hash;(H.directionalLength!==y||H.pointLength!==m||H.spotLength!==d||H.rectAreaLength!==x||H.hemiLength!==_||H.numDirectionalShadows!==T||H.numPointShadows!==A||H.numSpotShadows!==M||H.numSpotMaps!==S||H.numLightProbes!==E)&&(i.directional.length=y,i.spot.length=d,i.rectArea.length=x,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=M+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=E,H.directionalLength=y,H.pointLength=m,H.spotLength=d,H.rectAreaLength=x,H.hemiLength=_,H.numDirectionalShadows=T,H.numPointShadows=A,H.numSpotShadows=M,H.numSpotMaps=S,H.numLightProbes=E,i.version=Bx++)}function c(u,h){let f=0,p=0,g=0,y=0,m=0,d=h.matrixWorldInverse;for(let x=0,_=u.length;x<_;x++){let T=u[x];if(T.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(T.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),a.identity(),o.copy(T.matrixWorld),o.premultiply(d),a.extractRotation(o),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),p++}else if(T.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:i}}function Qu(s,e){let t=new Hx(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Fx(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Qu(s,e),t.set(r,[l])):o>=a.length?(l=new Qu(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Yl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function Gx(s,e,t){let n=new Ur,i=new xe,r=new xe,o=new yt,a=new Yl({depthPacking:Np}),l=new ql,c={},u=t.maxTextureSize,h={[wn]:Qt,[Qt]:wn,[Ft]:Ft},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:kx,fragmentShader:zx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new z(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sf;let d=this.type;this.render=function(M,S,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),R=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Si),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let se=d!==hi&&this.type===hi,P=d===hi&&this.type!==hi;for(let I=0,L=M.length;I<L;I++){let N=M[I],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let k=U.getFrameExtents();if(i.multiply(k),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/k.x),i.x=r.x*k.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/k.y),i.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null||se===!0||P===!0){let W=this.type!==hi?{minFilter:Vt,magFilter:Vt}:{};U.map!==null&&U.map.dispose(),U.map=new dn(i.x,i.y,W),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let O=U.getViewportCount();for(let W=0;W<O;W++){let te=U.getViewport(W);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),Y.viewport(o),U.updateMatrices(N,W),n=U.getFrustum(),T(S,B,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===hi&&x(U,B),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(E,R,H)};function x(M,S){let B=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new dn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(S,null,B,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(S,null,B,p,y,null)}function _(M,S,B,E){let R=null,H=B.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)R=H;else if(R=B.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let Y=R.uuid,se=S.uuid,P=c[Y];P===void 0&&(P={},c[Y]=P);let I=P[se];I===void 0&&(I=R.clone(),P[se]=I,S.addEventListener("dispose",A)),R=I}if(R.visible=S.visible,R.wireframe=S.wireframe,E===hi?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,B.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=s.properties.get(R);Y.light=B}return R}function T(M,S,B,E,R){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===hi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld);let se=e.update(M),P=M.material;if(Array.isArray(P)){let I=se.groups;for(let L=0,N=I.length;L<N;L++){let U=I[L],k=P[U.materialIndex];if(k&&k.visible){let O=_(M,k,E,R);M.onBeforeShadow(s,M,S,B,se,O,U),s.renderBufferDirect(B,null,se,O,M,U),M.onAfterShadow(s,M,S,B,se,O,U)}}}else if(P.visible){let I=_(M,P,E,R);M.onBeforeShadow(s,M,S,B,se,I,null),s.renderBufferDirect(B,null,se,I,M,null),M.onAfterShadow(s,M,S,B,se,I,null)}}let Y=M.children;for(let se=0,P=Y.length;se<P;se++)T(Y[se],S,B,E,R)}function A(M){M.target.removeEventListener("dispose",A);for(let B in c){let E=c[B],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Vx(s,e,t){let n=t.isWebGL2;function i(){let F=!1,Me=new yt,Ee=null,Ve=new yt(0,0,0,0);return{setMask:function(Fe){Ee!==Fe&&!F&&(s.colorMask(Fe,Fe,Fe,Fe),Ee=Fe)},setLocked:function(Fe){F=Fe},setClear:function(Fe,Et,Tt,Kt,ln){ln===!0&&(Fe*=Kt,Et*=Kt,Tt*=Kt),Me.set(Fe,Et,Tt,Kt),Ve.equals(Me)===!1&&(s.clearColor(Fe,Et,Tt,Kt),Ve.copy(Me))},reset:function(){F=!1,Ee=null,Ve.set(-1,0,0,0)}}}function r(){let F=!1,Me=null,Ee=null,Ve=null;return{setTest:function(Fe){Fe?ke(s.DEPTH_TEST):Ie(s.DEPTH_TEST)},setMask:function(Fe){Me!==Fe&&!F&&(s.depthMask(Fe),Me=Fe)},setFunc:function(Fe){if(Ee!==Fe){switch(Fe){case cp:s.depthFunc(s.NEVER);break;case hp:s.depthFunc(s.ALWAYS);break;case up:s.depthFunc(s.LESS);break;case Do:s.depthFunc(s.LEQUAL);break;case fp:s.depthFunc(s.EQUAL);break;case dp:s.depthFunc(s.GEQUAL);break;case pp:s.depthFunc(s.GREATER);break;case mp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Fe}},setLocked:function(Fe){F=Fe},setClear:function(Fe){Ve!==Fe&&(s.clearDepth(Fe),Ve=Fe)},reset:function(){F=!1,Me=null,Ee=null,Ve=null}}}function o(){let F=!1,Me=null,Ee=null,Ve=null,Fe=null,Et=null,Tt=null,Kt=null,ln=null;return{setTest:function(bt){F||(bt?ke(s.STENCIL_TEST):Ie(s.STENCIL_TEST))},setMask:function(bt){Me!==bt&&!F&&(s.stencilMask(bt),Me=bt)},setFunc:function(bt,cn,Yn){(Ee!==bt||Ve!==cn||Fe!==Yn)&&(s.stencilFunc(bt,cn,Yn),Ee=bt,Ve=cn,Fe=Yn)},setOp:function(bt,cn,Yn){(Et!==bt||Tt!==cn||Kt!==Yn)&&(s.stencilOp(bt,cn,Yn),Et=bt,Tt=cn,Kt=Yn)},setLocked:function(bt){F=bt},setClear:function(bt){ln!==bt&&(s.clearStencil(bt),ln=bt)},reset:function(){F=!1,Me=null,Ee=null,Ve=null,Fe=null,Et=null,Tt=null,Kt=null,ln=null}}}let a=new i,l=new r,c=new o,u=new WeakMap,h=new WeakMap,f={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,T=null,A=null,M=null,S=null,B=null,E=new De(0,0,0),R=0,H=!1,Y=null,se=null,P=null,I=null,L=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=k>=2);let W=null,te={},G=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),de=new yt().fromArray(G),Se=new yt().fromArray(J);function Te(F,Me,Ee,Ve){let Fe=new Uint8Array(4),Et=s.createTexture();s.bindTexture(F,Et),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<Ee;Tt++)n&&(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)?s.texImage3D(Me,0,s.RGBA,1,1,Ve,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Me+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return Et}let Le={};Le[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Le[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Le[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Le[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ke(s.DEPTH_TEST),l.setFunc(Do),ne(!1),w(Uh),ke(s.CULL_FACE),Re(Si);function ke(F){f[F]!==!0&&(s.enable(F),f[F]=!0)}function Ie(F){f[F]!==!1&&(s.disable(F),f[F]=!1)}function Ke(F,Me){return p[F]!==Me?(s.bindFramebuffer(F,Me),p[F]=Me,n&&(F===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Me),F===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Me)),!0):!1}function q(F,Me){let Ee=y,Ve=!1;if(F)if(Ee=g.get(Me),Ee===void 0&&(Ee=[],g.set(Me,Ee)),F.isWebGLMultipleRenderTargets){let Fe=F.texture;if(Ee.length!==Fe.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Tt=Fe.length;Et<Tt;Et++)Ee[Et]=s.COLOR_ATTACHMENT0+Et;Ee.length=Fe.length,Ve=!0}}else Ee[0]!==s.COLOR_ATTACHMENT0&&(Ee[0]=s.COLOR_ATTACHMENT0,Ve=!0);else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Ve=!0);Ve&&(t.isWebGL2?s.drawBuffers(Ee):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ee))}function Lt(F){return m!==F?(s.useProgram(F),m=F,!0):!1}let Ue={[qi]:s.FUNC_ADD,[Zd]:s.FUNC_SUBTRACT,[$d]:s.FUNC_REVERSE_SUBTRACT};if(n)Ue[Oh]=s.MIN,Ue[Hh]=s.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(Ue[Oh]=F.MIN_EXT,Ue[Hh]=F.MAX_EXT)}let He={[Kd]:s.ZERO,[jd]:s.ONE,[Jd]:s.SRC_COLOR,[Cl]:s.SRC_ALPHA,[sp]:s.SRC_ALPHA_SATURATE,[np]:s.DST_COLOR,[ep]:s.DST_ALPHA,[Qd]:s.ONE_MINUS_SRC_COLOR,[Pl]:s.ONE_MINUS_SRC_ALPHA,[ip]:s.ONE_MINUS_DST_COLOR,[tp]:s.ONE_MINUS_DST_ALPHA,[rp]:s.CONSTANT_COLOR,[op]:s.ONE_MINUS_CONSTANT_COLOR,[ap]:s.CONSTANT_ALPHA,[lp]:s.ONE_MINUS_CONSTANT_ALPHA};function Re(F,Me,Ee,Ve,Fe,Et,Tt,Kt,ln,bt){if(F===Si){d===!0&&(Ie(s.BLEND),d=!1);return}if(d===!1&&(ke(s.BLEND),d=!0),F!==qd){if(F!==x||bt!==H){if((_!==qi||M!==qi)&&(s.blendEquation(s.FUNC_ADD),_=qi,M=qi),bt)switch(F){case Us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case di:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case di:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,A=null,S=null,B=null,E.set(0,0,0),R=0,x=F,H=bt}return}Fe=Fe||Me,Et=Et||Ee,Tt=Tt||Ve,(Me!==_||Fe!==M)&&(s.blendEquationSeparate(Ue[Me],Ue[Fe]),_=Me,M=Fe),(Ee!==T||Ve!==A||Et!==S||Tt!==B)&&(s.blendFuncSeparate(He[Ee],He[Ve],He[Et],He[Tt]),T=Ee,A=Ve,S=Et,B=Tt),(Kt.equals(E)===!1||ln!==R)&&(s.blendColor(Kt.r,Kt.g,Kt.b,ln),E.copy(Kt),R=ln),x=F,H=!1}function he(F,Me){F.side===Ft?Ie(s.CULL_FACE):ke(s.CULL_FACE);let Ee=F.side===Qt;Me&&(Ee=!Ee),ne(Ee),F.blending===Us&&F.transparent===!1?Re(Si):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),a.setMask(F.colorWrite);let Ve=F.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),V(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ke(s.SAMPLE_ALPHA_TO_COVERAGE):Ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(F){Y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),Y=F)}function w(F){F!==Wd?(ke(s.CULL_FACE),F!==se&&(F===Uh?s.cullFace(s.BACK):F===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ie(s.CULL_FACE),se=F}function b(F){F!==P&&(U&&s.lineWidth(F),P=F)}function V(F,Me,Ee){F?(ke(s.POLYGON_OFFSET_FILL),(I!==Me||L!==Ee)&&(s.polygonOffset(Me,Ee),I=Me,L=Ee)):Ie(s.POLYGON_OFFSET_FILL)}function ie(F){F?ke(s.SCISSOR_TEST):Ie(s.SCISSOR_TEST)}function ee(F){F===void 0&&(F=s.TEXTURE0+N-1),W!==F&&(s.activeTexture(F),W=F)}function Q(F,Me,Ee){Ee===void 0&&(W===null?Ee=s.TEXTURE0+N-1:Ee=W);let Ve=te[Ee];Ve===void 0&&(Ve={type:void 0,texture:void 0},te[Ee]=Ve),(Ve.type!==F||Ve.texture!==Me)&&(W!==Ee&&(s.activeTexture(Ee),W=Ee),s.bindTexture(F,Me||Le[F]),Ve.type=F,Ve.texture=Me)}function ue(){let F=te[W];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(F){de.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),de.copy(F))}function ut(F){Se.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Se.copy(F))}function gt(F,Me){let Ee=h.get(Me);Ee===void 0&&(Ee=new WeakMap,h.set(Me,Ee));let Ve=Ee.get(F);Ve===void 0&&(Ve=s.getUniformBlockIndex(Me,F.name),Ee.set(F,Ve))}function je(F,Me){let Ve=h.get(Me).get(F);u.get(Me)!==Ve&&(s.uniformBlockBinding(Me,Ve,F.__bindingPointIndex),u.set(Me,Ve))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},W=null,te={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,T=null,A=null,M=null,S=null,B=null,E=new De(0,0,0),R=0,H=!1,Y=null,se=null,P=null,I=null,L=null,de.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ke,disable:Ie,bindFramebuffer:Ke,drawBuffers:q,useProgram:Lt,setBlending:Re,setMaterial:he,setFlipSided:ne,setCullFace:w,setLineWidth:b,setPolygonOffset:V,setScissorTest:ie,activeTexture:ee,bindTexture:Q,unbindTexture:ue,compressedTexImage2D:re,compressedTexImage3D:fe,texImage2D:Oe,texImage3D:Ae,updateUBOMapping:gt,uniformBlockBinding:je,texStorage2D:$e,texStorage3D:Ge,texSubImage2D:Ce,texSubImage3D:Ne,compressedTexSubImage2D:oe,compressedTexSubImage3D:ft,scissor:Xe,viewport:ut,reset:me}}function Wx(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return p?new OffscreenCanvas(w,b):Ir("canvas")}function y(w,b,V,ie){let ee=1;if((w.width>ie||w.height>ie)&&(ee=ie/Math.max(w.width,w.height)),ee<1||b===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Q=b?Fo:Math.floor,ue=Q(ee*w.width),re=Q(ee*w.height);h===void 0&&(h=g(ue,re));let fe=V?g(ue,re):h;return fe.width=ue,fe.height=re,fe.getContext("2d").drawImage(w,0,0,ue,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+ue+"x"+re+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Nl(w.width)&&Nl(w.height)}function d(w){return a?!1:w.wrapS!==fn||w.wrapT!==fn||w.minFilter!==Vt&&w.minFilter!==At}function x(w,b){return w.generateMipmaps&&b&&w.minFilter!==Vt&&w.minFilter!==At}function _(w){s.generateMipmap(w)}function T(w,b,V,ie,ee=!1){if(a===!1)return b;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=b;if(b===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),b===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),b===s.RGBA){let ue=ee?No:dt.getTransfer(ie);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=ue===wt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function A(w,b,V){return x(w,V)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==At?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function M(w){return w===Vt||w===Uo||w===br?s.NEAREST:s.LINEAR}function S(w){let b=w.target;b.removeEventListener("dispose",S),E(b),b.isVideoTexture&&u.delete(b)}function B(w){let b=w.target;b.removeEventListener("dispose",B),H(b)}function E(w){let b=n.get(w);if(b.__webglInit===void 0)return;let V=w.source,ie=f.get(V);if(ie){let ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(w),Object.keys(ie).length===0&&f.delete(V)}n.remove(w)}function R(w){let b=n.get(w);s.deleteTexture(b.__webglTexture);let V=w.source,ie=f.get(V);delete ie[b.__cacheKey],o.memory.textures--}function H(w){let b=w.texture,V=n.get(w),ie=n.get(b);if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(V.__webglFramebuffer[ee]))for(let Q=0;Q<V.__webglFramebuffer[ee].length;Q++)s.deleteFramebuffer(V.__webglFramebuffer[ee][Q]);else s.deleteFramebuffer(V.__webglFramebuffer[ee]);V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer[ee])}else{if(Array.isArray(V.__webglFramebuffer))for(let ee=0;ee<V.__webglFramebuffer.length;ee++)s.deleteFramebuffer(V.__webglFramebuffer[ee]);else s.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&s.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let ee=0;ee<V.__webglColorRenderbuffer.length;ee++)V.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(V.__webglColorRenderbuffer[ee]);V.__webglDepthRenderbuffer&&s.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ee=0,Q=b.length;ee<Q;ee++){let ue=n.get(b[ee]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(b[ee])}n.remove(b),n.remove(w)}let Y=0;function se(){Y=0}function P(){let w=Y;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),Y+=1,w}function I(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function L(w,b){let V=n.get(w);if(w.isVideoTexture&&he(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){let ie=w.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(V,w,b);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function N(w,b){let V=n.get(w);if(w.version>0&&V.__version!==w.version){de(V,w,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function U(w,b){let V=n.get(w);if(w.version>0&&V.__version!==w.version){de(V,w,b);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function k(w,b){let V=n.get(w);if(w.version>0&&V.__version!==w.version){Se(V,w,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}let O={[yn]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},W={[Vt]:s.NEAREST,[Uo]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[At]:s.LINEAR,[vc]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},te={[Op]:s.NEVER,[Vp]:s.ALWAYS,[Hp]:s.LESS,[Hf]:s.LEQUAL,[Fp]:s.EQUAL,[Gp]:s.GEQUAL,[kp]:s.GREATER,[zp]:s.NOTEQUAL};function G(w,b,V){if(V?(s.texParameteri(w,s.TEXTURE_WRAP_S,O[b.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,O[b.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,O[b.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,W[b.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,W[b.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==fn||b.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,M(b.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,M(b.minFilter)),b.minFilter!==Vt&&b.minFilter!==At&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Vt||b.minFilter!==br&&b.minFilter!==wi||b.type===ui&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===Qi&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(s.texParameterf(w,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function J(w,b){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",S));let ie=b.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let Q=I(b);if(Q!==w.__cacheKey){ee[Q]===void 0&&(ee[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[Q].usedTimes++;let ue=ee[w.__cacheKey];ue!==void 0&&(ee[w.__cacheKey].usedTimes--,ue.usedTimes===0&&R(b)),w.__cacheKey=Q,w.__webglTexture=ee[Q].texture}return V}function de(w,b,V){let ie=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=s.TEXTURE_3D);let ee=J(w,b),Q=b.source;t.bindTexture(ie,w.__webglTexture,s.TEXTURE0+V);let ue=n.get(Q);if(Q.version!==ue.__version||ee===!0){t.activeTexture(s.TEXTURE0+V);let re=dt.getPrimaries(dt.workingColorSpace),fe=b.colorSpace===gn?null:dt.getPrimaries(b.colorSpace),Ce=b.colorSpace===gn||re===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ne=d(b)&&m(b.image)===!1,oe=y(b.image,Ne,!1,i.maxTextureSize);oe=ne(b,oe);let ft=m(oe)||a,$e=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),Oe=T(b.internalFormat,$e,Ge,b.colorSpace,b.isVideoTexture);G(ie,b,ft);let Ae,Xe=b.mipmaps,ut=a&&b.isVideoTexture!==!0&&Oe!==Uf,gt=ue.__version===void 0||ee===!0,je=A(b,oe,ft);if(b.isDepthTexture)Oe=s.DEPTH_COMPONENT,a?b.type===ui?Oe=s.DEPTH_COMPONENT32F:b.type===Ti?Oe=s.DEPTH_COMPONENT24:b.type===Ki?Oe=s.DEPTH24_STENCIL8:Oe=s.DEPTH_COMPONENT16:b.type===ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ji&&Oe===s.DEPTH_COMPONENT&&b.type!==Mc&&b.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ti,Ge=r.convert(b.type)),b.format===Fs&&Oe===s.DEPTH_COMPONENT&&(Oe=s.DEPTH_STENCIL,b.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Ki,Ge=r.convert(b.type))),gt&&(ut?t.texStorage2D(s.TEXTURE_2D,1,Oe,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Oe,oe.width,oe.height,0,$e,Ge,null));else if(b.isDataTexture)if(Xe.length>0&&ft){ut&&gt&&t.texStorage2D(s.TEXTURE_2D,je,Oe,Xe[0].width,Xe[0].height);for(let me=0,F=Xe.length;me<F;me++)Ae=Xe[me],ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,$e,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,$e,Ge,Ae.data);b.generateMipmaps=!1}else ut?(gt&&t.texStorage2D(s.TEXTURE_2D,je,Oe,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,$e,Ge,oe.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,oe.width,oe.height,0,$e,Ge,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ut&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,Oe,Xe[0].width,Xe[0].height,oe.depth);for(let me=0,F=Xe.length;me<F;me++)Ae=Xe[me],b.format!==mn?$e!==null?ut?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,oe.depth,$e,Ae.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,Oe,Ae.width,Ae.height,oe.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,oe.depth,$e,Ge,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,Oe,Ae.width,Ae.height,oe.depth,0,$e,Ge,Ae.data)}else{ut&&gt&&t.texStorage2D(s.TEXTURE_2D,je,Oe,Xe[0].width,Xe[0].height);for(let me=0,F=Xe.length;me<F;me++)Ae=Xe[me],b.format!==mn?$e!==null?ut?t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,$e,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,$e,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,$e,Ge,Ae.data)}else if(b.isDataArrayTexture)ut?(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,Oe,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,$e,Ge,oe.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,oe.width,oe.height,oe.depth,0,$e,Ge,oe.data);else if(b.isData3DTexture)ut?(gt&&t.texStorage3D(s.TEXTURE_3D,je,Oe,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,$e,Ge,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,oe.width,oe.height,oe.depth,0,$e,Ge,oe.data);else if(b.isFramebufferTexture){if(gt)if(ut)t.texStorage2D(s.TEXTURE_2D,je,Oe,oe.width,oe.height);else{let me=oe.width,F=oe.height;for(let Me=0;Me<je;Me++)t.texImage2D(s.TEXTURE_2D,Me,Oe,me,F,0,$e,Ge,null),me>>=1,F>>=1}}else if(Xe.length>0&&ft){ut&&gt&&t.texStorage2D(s.TEXTURE_2D,je,Oe,Xe[0].width,Xe[0].height);for(let me=0,F=Xe.length;me<F;me++)Ae=Xe[me],ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,$e,Ge,Ae):t.texImage2D(s.TEXTURE_2D,me,Oe,$e,Ge,Ae);b.generateMipmaps=!1}else ut?(gt&&t.texStorage2D(s.TEXTURE_2D,je,Oe,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,$e,Ge,oe)):t.texImage2D(s.TEXTURE_2D,0,Oe,$e,Ge,oe);x(b,ft)&&_(ie),ue.__version=Q.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Se(w,b,V){if(b.image.length!==6)return;let ie=J(w,b),ee=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+V);let Q=n.get(ee);if(ee.version!==Q.__version||ie===!0){t.activeTexture(s.TEXTURE0+V);let ue=dt.getPrimaries(dt.workingColorSpace),re=b.colorSpace===gn?null:dt.getPrimaries(b.colorSpace),fe=b.colorSpace===gn||ue===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,Ne=b.image[0]&&b.image[0].isDataTexture,oe=[];for(let me=0;me<6;me++)!Ce&&!Ne?oe[me]=y(b.image[me],!1,!0,i.maxCubemapSize):oe[me]=Ne?b.image[me].image:b.image[me],oe[me]=ne(b,oe[me]);let ft=oe[0],$e=m(ft)||a,Ge=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),Ae=T(b.internalFormat,Ge,Oe,b.colorSpace),Xe=a&&b.isVideoTexture!==!0,ut=Q.__version===void 0||ie===!0,gt=A(b,ft,$e);G(s.TEXTURE_CUBE_MAP,b,$e);let je;if(Ce){Xe&&ut&&t.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ae,ft.width,ft.height);for(let me=0;me<6;me++){je=oe[me].mipmaps;for(let F=0;F<je.length;F++){let Me=je[F];b.format!==mn?Ge!==null?Xe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F,0,0,Me.width,Me.height,Ge,Me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F,Ae,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F,0,0,Me.width,Me.height,Ge,Oe,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F,Ae,Me.width,Me.height,0,Ge,Oe,Me.data)}}}else{je=b.mipmaps,Xe&&ut&&(je.length>0&&gt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ae,oe[0].width,oe[0].height));for(let me=0;me<6;me++)if(Ne){Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,oe[me].width,oe[me].height,Ge,Oe,oe[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ae,oe[me].width,oe[me].height,0,Ge,Oe,oe[me].data);for(let F=0;F<je.length;F++){let Ee=je[F].image[me].image;Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F+1,0,0,Ee.width,Ee.height,Ge,Oe,Ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F+1,Ae,Ee.width,Ee.height,0,Ge,Oe,Ee.data)}}else{Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,Oe,oe[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ae,Ge,Oe,oe[me]);for(let F=0;F<je.length;F++){let Me=je[F];Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F+1,0,0,Ge,Oe,Me.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,F+1,Ae,Ge,Oe,Me.image[me])}}}x(b,$e)&&_(s.TEXTURE_CUBE_MAP),Q.__version=ee.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Te(w,b,V,ie,ee,Q){let ue=r.convert(V.format,V.colorSpace),re=r.convert(V.type),fe=T(V.internalFormat,ue,re,V.colorSpace);if(!n.get(b).__hasExternalTextures){let Ne=Math.max(1,b.width>>Q),oe=Math.max(1,b.height>>Q);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Q,fe,Ne,oe,b.depth,0,ue,re,null):t.texImage2D(ee,Q,fe,Ne,oe,0,ue,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),Re(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ee,n.get(V).__webglTexture,0,He(b)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ee,n.get(V).__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(w,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,w),b.depthBuffer&&!b.stencilBuffer){let ie=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(V||Re(b)){let ee=b.depthTexture;ee&&ee.isDepthTexture&&(ee.type===ui?ie=s.DEPTH_COMPONENT32F:ee.type===Ti&&(ie=s.DEPTH_COMPONENT24));let Q=He(b);Re(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,ie,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,ie,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,ie,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(b.depthBuffer&&b.stencilBuffer){let ie=He(b);V&&Re(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,b.width,b.height):Re(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let ie=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ee=0;ee<ie.length;ee++){let Q=ie[ee],ue=r.convert(Q.format,Q.colorSpace),re=r.convert(Q.type),fe=T(Q.internalFormat,ue,re,Q.colorSpace),Ce=He(b);V&&Re(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,fe,b.width,b.height):Re(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,fe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,fe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);let ie=n.get(b.depthTexture).__webglTexture,ee=He(b);if(b.depthTexture.format===ji)Re(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Fs)Re(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ie(w){let b=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ke(b.__webglFramebuffer,w)}else if(V){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]=s.createRenderbuffer(),Le(b.__webglDepthbuffer[ie],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),Le(b.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(w,b,V){let ie=n.get(w);b!==void 0&&Te(ie.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ie(w)}function q(w){let b=w.texture,V=n.get(w),ie=n.get(b);w.addEventListener("dispose",B),w.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=b.version,o.memory.textures++);let ee=w.isWebGLCubeRenderTarget===!0,Q=w.isWebGLMultipleRenderTargets===!0,ue=m(w)||a;if(ee){V.__webglFramebuffer=[];for(let re=0;re<6;re++)if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[re]=[];for(let fe=0;fe<b.mipmaps.length;fe++)V.__webglFramebuffer[re][fe]=s.createFramebuffer()}else V.__webglFramebuffer[re]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)V.__webglFramebuffer[re]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Q)if(i.drawBuffers){let re=w.texture;for(let fe=0,Ce=re.length;fe<Ce;fe++){let Ne=n.get(re[fe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&Re(w)===!1){let re=Q?b:[b];V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let Ce=re[fe];V.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let Ne=r.convert(Ce.format,Ce.colorSpace),oe=r.convert(Ce.type),ft=T(Ce.internalFormat,Ne,oe,Ce.colorSpace,w.isXRRenderTarget===!0),$e=He(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,ft,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),G(s.TEXTURE_CUBE_MAP,b,ue);for(let re=0;re<6;re++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Te(V.__webglFramebuffer[re][fe],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,fe);else Te(V.__webglFramebuffer[re],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(b,ue)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let re=w.texture;for(let fe=0,Ce=re.length;fe<Ce;fe++){let Ne=re[fe],oe=n.get(Ne);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),G(s.TEXTURE_2D,Ne,ue),Te(V.__webglFramebuffer,w,Ne,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),x(Ne,ue)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?re=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(re,ie.__webglTexture),G(re,b,ue),a&&b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Te(V.__webglFramebuffer[fe],w,b,s.COLOR_ATTACHMENT0,re,fe);else Te(V.__webglFramebuffer,w,b,s.COLOR_ATTACHMENT0,re,0);x(b,ue)&&_(re),t.unbindTexture()}w.depthBuffer&&Ie(w)}function Lt(w){let b=m(w)||a,V=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ie=0,ee=V.length;ie<ee;ie++){let Q=V[ie];if(x(Q,b)){let ue=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,re=n.get(Q).__webglTexture;t.bindTexture(ue,re),_(ue),t.unbindTexture()}}}function Ue(w){if(a&&w.samples>0&&Re(w)===!1){let b=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],V=w.width,ie=w.height,ee=s.COLOR_BUFFER_BIT,Q=[],ue=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=n.get(w),fe=w.isWebGLMultipleRenderTargets===!0;if(fe)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){Q.push(s.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&Q.push(ue);let Ne=re.__ignoreDepthValues!==void 0?re.__ignoreDepthValues:!1;if(Ne===!1&&(w.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),fe&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,re.__webglColorRenderbuffer[Ce]),Ne===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ue]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ue])),fe){let oe=n.get(b[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,V,ie,0,0,V,ie,ee,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,re.__webglColorRenderbuffer[Ce]);let Ne=n.get(b[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,Ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}}function He(w){return Math.min(i.maxSamples,w.samples)}function Re(w){let b=n.get(w);return a&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(w){let b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function ne(w,b){let V=w.colorSpace,ie=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Ul||V!==Xt&&V!==gn&&(dt.getTransfer(V)===wt?a===!1?e.has("EXT_sRGB")===!0&&ie===mn?(w.format=Ul,w.minFilter=At,w.generateMipmaps=!1):b=ko.sRGBToLinear(b):(ie!==mn||ee!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}this.allocateTextureUnit=P,this.resetTextureUnits=se,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=U,this.setTextureCube=k,this.rebindTextures=Ke,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Re}function Xx(s,e,t){let n=t.isWebGL2;function i(r,o=gn){let a,l=dt.getTransfer(o);if(r===Kn)return s.UNSIGNED_BYTE;if(r===Cf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Pf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Sp)return s.BYTE;if(r===wp)return s.SHORT;if(r===Mc)return s.UNSIGNED_SHORT;if(r===Rf)return s.INT;if(r===Ti)return s.UNSIGNED_INT;if(r===ui)return s.FLOAT;if(r===Qi)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ap)return s.ALPHA;if(r===mn)return s.RGBA;if(r===Rp)return s.LUMINANCE;if(r===Cp)return s.LUMINANCE_ALPHA;if(r===ji)return s.DEPTH_COMPONENT;if(r===Fs)return s.DEPTH_STENCIL;if(r===Ul)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Pp)return s.RED;if(r===Lf)return s.RED_INTEGER;if(r===Lp)return s.RG;if(r===If)return s.RG_INTEGER;if(r===Df)return s.RGBA_INTEGER;if(r===Ya||r===qa||r===Za||r===$a)if(l===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Za)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$a)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kh||r===zh||r===Gh||r===Vh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===kh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Uf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wh||r===Xh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wh)return l===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Xh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yh||r===qh||r===Zh||r===$h||r===Kh||r===jh||r===Jh||r===Qh||r===eu||r===tu||r===nu||r===iu||r===su||r===ru)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Yh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$h)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===eu)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tu)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nu)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===iu)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===su)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ru)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ka||r===ou||r===au)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ka)return l===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ou)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===au)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ip||r===lu||r===cu||r===hu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ka)return a.COMPRESSED_RED_RGTC1_EXT;if(r===lu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ki?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Zl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ze=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$l=class extends Ai{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,y=t.getContextAttributes(),m=null,d=null,x=[],_=[],T=new xe,A=null,M=new Ht;M.layers.enable(1),M.viewport=new yt;let S=new Ht;S.layers.enable(2),S.viewport=new yt;let B=[M,S],E=new Zl;E.layers.enable(1),E.layers.enable(2);let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=x[G];return J===void 0&&(J=new Rr,x[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=x[G];return J===void 0&&(J=new Rr,x[G]=J),J.getGripSpace()},this.getHand=function(G){let J=x[G];return J===void 0&&(J=new Rr,x[G]=J),J.getHandSpace()};function Y(G){let J=_.indexOf(G.inputSource);if(J===-1)return;let de=x[J];de!==void 0&&(de.update(G.inputSource,G.frame,c||o),de.dispatchEvent({type:G.type,data:G.inputSource}))}function se(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",se),i.removeEventListener("inputsourceschange",P);for(let G=0;G<x.length;G++){let J=_[G];J!==null&&(_[G]=null,x[G].disconnect(J))}R=null,H=null,e.setRenderTarget(m),p=null,f=null,h=null,i=null,d=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",se),i.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:i.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new dn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let J=null,de=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?Fs:ji,de=y.stencil?Ki:Ti);let Te={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(Te),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new dn(f.textureWidth,f.textureHeight,{format:mn,type:Kn,depthTexture:new qo(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Le=e.properties.get(d);Le.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function P(G){for(let J=0;J<G.removed.length;J++){let de=G.removed[J],Se=_.indexOf(de);Se>=0&&(_[Se]=null,x[Se].disconnect(de))}for(let J=0;J<G.added.length;J++){let de=G.added[J],Se=_.indexOf(de);if(Se===-1){for(let Le=0;Le<x.length;Le++)if(Le>=_.length){_.push(de),Se=Le;break}else if(_[Le]===null){_[Le]=de,Se=Le;break}if(Se===-1)break}let Te=x[Se];Te&&Te.connect(de)}}let I=new D,L=new D;function N(G,J,de){I.setFromMatrixPosition(J.matrixWorld),L.setFromMatrixPosition(de.matrixWorld);let Se=I.distanceTo(L),Te=J.projectionMatrix.elements,Le=de.projectionMatrix.elements,ke=Te[14]/(Te[10]-1),Ie=Te[14]/(Te[10]+1),Ke=(Te[9]+1)/Te[5],q=(Te[9]-1)/Te[5],Lt=(Te[8]-1)/Te[0],Ue=(Le[8]+1)/Le[0],He=ke*Lt,Re=ke*Ue,he=Se/(-Lt+Ue),ne=he*-Lt;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ne),G.translateZ(he),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let w=ke+he,b=Ie+he,V=He-ne,ie=Re+(Se-ne),ee=Ke*Ie/b*w,Q=q*Ie/b*w;G.projectionMatrix.makePerspective(V,ie,ee,Q,w,b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function U(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;E.near=S.near=M.near=G.near,E.far=S.far=M.far=G.far,(R!==E.near||H!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,H=E.far);let J=G.parent,de=E.cameras;U(E,J);for(let Se=0;Se<de.length;Se++)U(de[Se],J);de.length===2?N(E,M,S):E.projectionMatrix.copy(M.projectionMatrix),k(G,E,J)};function k(G,J,de){de===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=zs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let O=null;function W(G,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Se=!1;de.length!==E.cameras.length&&(E.cameras.length=0,Se=!0);for(let Te=0;Te<de.length;Te++){let Le=de[Te],ke=null;if(p!==null)ke=p.getViewport(Le);else{let Ke=h.getViewSubImage(f,Le);ke=Ke.viewport,Te===0&&(e.setRenderTargetTextures(d,Ke.colorTexture,f.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(d))}let Ie=B[Te];Ie===void 0&&(Ie=new Ht,Ie.layers.enable(Te),Ie.viewport=new yt,B[Te]=Ie),Ie.matrix.fromArray(Le.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Le.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ke.x,ke.y,ke.width,ke.height),Te===0&&(E.matrix.copy(Ie.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Se===!0&&E.cameras.push(Ie)}}for(let de=0;de<x.length;de++){let Se=_[de],Te=x[de];Se!==null&&Te!==void 0&&Te.update(Se,J,c||o)}O&&O(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let te=new Vf;te.setAnimationLoop(W),this.setAnimationLoop=function(G){O=G},this.dispose=function(){}}};function qx(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Gf(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,x,_,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,T)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*_,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zx(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){let T=_.program;n.uniformBlockBinding(x,T)}function c(x,_){let T=i[x.id];T===void 0&&(g(x),T=u(x),i[x.id]=T,x.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(x,A);let M=e.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function u(x){let _=h();x.__bindingPointIndex=_;let T=s.createBuffer(),A=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,T),T}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=i[x.id],T=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,S=T.length;M<S;M++){let B=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,R=B.length;E<R;E++){let H=B[E];if(p(H,M,E,A)===!0){let Y=H.__offset,se=Array.isArray(H.value)?H.value:[H.value],P=0;for(let I=0;I<se.length;I++){let L=se[I],N=y(L);typeof L=="number"||typeof L=="boolean"?(H.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,Y+P,H.__data)):L.isMatrix3?(H.__data[0]=L.elements[0],H.__data[1]=L.elements[1],H.__data[2]=L.elements[2],H.__data[3]=0,H.__data[4]=L.elements[3],H.__data[5]=L.elements[4],H.__data[6]=L.elements[5],H.__data[7]=0,H.__data[8]=L.elements[6],H.__data[9]=L.elements[7],H.__data[10]=L.elements[8],H.__data[11]=0):(L.toArray(H.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,_,T,A){let M=x.value,S=_+"_"+T;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{let B=A[S];if(typeof M=="number"||typeof M=="boolean"){if(B!==M)return A[S]=M,!0}else if(B.equals(M)===!1)return B.copy(M),!0}return!1}function g(x){let _=x.uniforms,T=0,A=16;for(let S=0,B=_.length;S<B;S++){let E=Array.isArray(_[S])?_[S]:[_[S]];for(let R=0,H=E.length;R<H;R++){let Y=E[R],se=Array.isArray(Y.value)?Y.value:[Y.value];for(let P=0,I=se.length;P<I;P++){let L=se[P],N=y(L),U=T%A;U!==0&&A-U<N.boundary&&(T+=A-U),Y.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=N.storage}}}let M=T%A;return M>0&&(T+=A-M),x.__size=T,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Nr=class{constructor(e={}){let{canvas:t=s0(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,d=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=lt,this._useLegacyLights=!1,this.toneMapping=$n,this.toneMappingExposure=1;let _=this,T=!1,A=0,M=0,S=null,B=-1,E=null,R=new yt,H=new yt,Y=null,se=new De(0),P=0,I=t.width,L=t.height,N=1,U=null,k=null,O=new yt(0,0,I,L),W=new yt(0,0,I,L),te=!1,G=new Ur,J=!1,de=!1,Se=null,Te=new qe,Le=new xe,ke=new D,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return S===null?N:1}let q=n;function Lt(C,X){for(let K=0;K<C.length;K++){let j=C[K],Z=t.getContext(j,X);if(Z!==null)return Z}return null}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_c}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",Me,!1),q===null){let X=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&X.shift(),q=Lt(X,C),q===null)throw Lt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ue,He,Re,he,ne,w,b,V,ie,ee,Q,ue,re,fe,Ce,Ne,oe,ft,$e,Ge,Oe,Ae,Xe,ut;function gt(){Ue=new dy(q),He=new ay(q,Ue,e),Ue.init(He),Ae=new Xx(q,Ue,He),Re=new Vx(q,Ue,He),he=new gy(q),ne=new Lx,w=new Wx(q,Ue,Re,ne,He,Ae,he),b=new cy(_),V=new fy(_),ie=new b0(q,He),Xe=new ry(q,Ue,ie,He),ee=new py(q,ie,he,Xe),Q=new vy(q,ee,ie,he),$e=new _y(q,He,w),Ne=new ly(ne),ue=new Px(_,b,V,Ue,He,Xe,Ne),re=new qx(_,ne),fe=new Dx,Ce=new Fx(Ue,He),ft=new sy(_,b,V,Re,Q,f,l),oe=new Gx(_,Q,He),ut=new Zx(q,he,He,Re),Ge=new oy(q,Ue,he,He),Oe=new my(q,Ue,he,He),he.programs=ue.programs,_.capabilities=He,_.extensions=Ue,_.properties=ne,_.renderLists=fe,_.shadowMap=oe,_.state=Re,_.info=he}gt();let je=new $l(_,q);this.xr=je,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(I,L,!1))},this.getSize=function(C){return C.set(I,L)},this.setSize=function(C,X,K=!0){if(je.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,L=X,t.width=Math.floor(C*N),t.height=Math.floor(X*N),K===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(I*N,L*N).floor()},this.setDrawingBufferSize=function(C,X,K){I=C,L=X,N=K,t.width=Math.floor(C*K),t.height=Math.floor(X*K),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(O)},this.setViewport=function(C,X,K,j){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,X,K,j),Re.viewport(R.copy(O).multiplyScalar(N).floor())},this.getScissor=function(C){return C.copy(W)},this.setScissor=function(C,X,K,j){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,X,K,j),Re.scissor(H.copy(W).multiplyScalar(N).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Re.setScissorTest(te=C)},this.setOpaqueSort=function(C){U=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(C=!0,X=!0,K=!0){let j=0;if(C){let Z=!1;if(S!==null){let be=S.texture.format;Z=be===Df||be===If||be===Lf}if(Z){let be=S.texture.type,Be=be===Kn||be===Ti||be===Mc||be===Ki||be===Cf||be===Pf,Ye=ft.getClearColor(),Ze=ft.getClearAlpha(),tt=Ye.r,Je=Ye.g,Qe=Ye.b;Be?(p[0]=tt,p[1]=Je,p[2]=Qe,p[3]=Ze,q.clearBufferuiv(q.COLOR,0,p)):(g[0]=tt,g[1]=Je,g[2]=Qe,g[3]=Ze,q.clearBufferiv(q.COLOR,0,g))}else j|=q.COLOR_BUFFER_BIT}X&&(j|=q.DEPTH_BUFFER_BIT),K&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),fe.dispose(),Ce.dispose(),ne.dispose(),b.dispose(),V.dispose(),Q.dispose(),Xe.dispose(),ut.dispose(),ue.dispose(),je.dispose(),je.removeEventListener("sessionstart",ln),je.removeEventListener("sessionend",bt),Se&&(Se.dispose(),Se=null),cn.stop()};function me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=he.autoReset,X=oe.enabled,K=oe.autoUpdate,j=oe.needsUpdate,Z=oe.type;gt(),he.autoReset=C,oe.enabled=X,oe.autoUpdate=K,oe.needsUpdate=j,oe.type=Z}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let X=C.target;X.removeEventListener("dispose",Ee),Ve(X)}function Ve(C){Fe(C),ne.remove(C)}function Fe(C){let X=ne.get(C).programs;X!==void 0&&(X.forEach(function(K){ue.releaseProgram(K)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,K,j,Z,be){X===null&&(X=Ie);let Be=Z.isMesh&&Z.matrixWorld.determinant()<0,Ye=kd(C,X,K,j,Z);Re.setMaterial(j,Be);let Ze=K.index,tt=1;if(j.wireframe===!0){if(Ze=ee.getWireframeAttribute(K),Ze===void 0)return;tt=2}let Je=K.drawRange,Qe=K.attributes.position,Ot=Je.start*tt,Tn=(Je.start+Je.count)*tt;be!==null&&(Ot=Math.max(Ot,be.start*tt),Tn=Math.min(Tn,(be.start+be.count)*tt)),Ze!==null?(Ot=Math.max(Ot,0),Tn=Math.min(Tn,Ze.count)):Qe!=null&&(Ot=Math.max(Ot,0),Tn=Math.min(Tn,Qe.count));let jt=Tn-Ot;if(jt<0||jt===1/0)return;Xe.setup(Z,j,Ye,K,Ze);let ii,It=Ge;if(Ze!==null&&(ii=ie.get(Ze),It=Oe,It.setIndex(ii)),Z.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*Ke()),It.setMode(q.LINES)):It.setMode(q.TRIANGLES);else if(Z.isLine){let st=j.linewidth;st===void 0&&(st=1),Re.setLineWidth(st*Ke()),Z.isLineSegments?It.setMode(q.LINES):Z.isLineLoop?It.setMode(q.LINE_LOOP):It.setMode(q.LINE_STRIP)}else Z.isPoints?It.setMode(q.POINTS):Z.isSprite&&It.setMode(q.TRIANGLES);if(Z.isBatchedMesh)It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)It.renderInstances(Ot,jt,Z.count);else if(K.isInstancedBufferGeometry){let st=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ga=Math.min(K.instanceCount,st);It.renderInstances(Ot,jt,Ga)}else It.render(Ot,jt)};function Et(C,X,K){C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=Qt,C.needsUpdate=!0,Qr(C,X,K),C.side=wn,C.needsUpdate=!0,Qr(C,X,K),C.side=Ft):Qr(C,X,K)}this.compile=function(C,X,K=null){K===null&&(K=C),m=Ce.get(K),m.init(),x.push(m),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),C!==K&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights(_._useLegacyLights);let j=new Set;return C.traverse(function(Z){let be=Z.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){let Ye=be[Be];Et(Ye,K,Z),j.add(Ye)}else Et(be,K,Z),j.add(be)}),x.pop(),m=null,j},this.compileAsync=function(C,X,K=null){let j=this.compile(C,X,K);return new Promise(Z=>{function be(){if(j.forEach(function(Be){ne.get(Be).currentProgram.isReady()&&j.delete(Be)}),j.size===0){Z(C);return}setTimeout(be,10)}Ue.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Tt=null;function Kt(C){Tt&&Tt(C)}function ln(){cn.stop()}function bt(){cn.start()}let cn=new Vf;cn.setAnimationLoop(Kt),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(C){Tt=C,je.setAnimationLoop(C),C===null?cn.stop():cn.start()},je.addEventListener("sessionstart",ln),je.addEventListener("sessionend",bt),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),je.enabled===!0&&je.isPresenting===!0&&(je.cameraAutoUpdate===!0&&je.updateCamera(X),X=je.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,X,S),m=Ce.get(C,x.length),m.init(),x.push(m),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(Te),de=this.localClippingEnabled,J=Ne.init(this.clippingPlanes,de),y=fe.get(C,d.length),y.init(),d.push(y),Yn(C,X,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(U,k),this.info.render.frame++,J===!0&&Ne.beginShadows();let K=m.state.shadowsArray;if(oe.render(K,C,X),J===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(y,C),m.setupLights(_._useLegacyLights),X.isArrayCamera){let j=X.cameras;for(let Z=0,be=j.length;Z<be;Z++){let Be=j[Z];Rh(y,C,Be,Be.viewport)}}else Rh(y,C,X);S!==null&&(w.updateMultisampleRenderTarget(S),w.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(_,C,X),Xe.resetDefaultState(),B=-1,E=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Yn(C,X,K,j){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){j&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);let Be=Q.update(C),Ye=C.material;Ye.visible&&y.push(C,Be,Ye,K,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){let Be=Q.update(C),Ye=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ke.copy(Be.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(Ye)){let Ze=Be.groups;for(let tt=0,Je=Ze.length;tt<Je;tt++){let Qe=Ze[tt],Ot=Ye[Qe.materialIndex];Ot&&Ot.visible&&y.push(C,Be,Ot,K,ke.z,Qe)}}else Ye.visible&&y.push(C,Be,Ye,K,ke.z,null)}}let be=C.children;for(let Be=0,Ye=be.length;Be<Ye;Be++)Yn(be[Be],X,K,j)}function Rh(C,X,K,j){let Z=C.opaque,be=C.transmissive,Be=C.transparent;m.setupLightsView(K),J===!0&&Ne.setGlobalState(_.clippingPlanes,K),be.length>0&&Fd(Z,be,X,K),j&&Re.viewport(R.copy(j)),Z.length>0&&Jr(Z,X,K),be.length>0&&Jr(be,X,K),Be.length>0&&Jr(Be,X,K),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Fd(C,X,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let be=He.isWebGL2;Se===null&&(Se=new dn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")?Qi:Kn,minFilter:wi,samples:be?4:0})),_.getDrawingBufferSize(Le),be?Se.setSize(Le.x,Le.y):Se.setSize(Fo(Le.x),Fo(Le.y));let Be=_.getRenderTarget();_.setRenderTarget(Se),_.getClearColor(se),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Ye=_.toneMapping;_.toneMapping=$n,Jr(C,K,j),w.updateMultisampleRenderTarget(Se),w.updateRenderTargetMipmap(Se);let Ze=!1;for(let tt=0,Je=X.length;tt<Je;tt++){let Qe=X[tt],Ot=Qe.object,Tn=Qe.geometry,jt=Qe.material,ii=Qe.group;if(jt.side===Ft&&Ot.layers.test(j.layers)){let It=jt.side;jt.side=Qt,jt.needsUpdate=!0,Ch(Ot,K,j,Tn,jt,ii),jt.side=It,jt.needsUpdate=!0,Ze=!0}}Ze===!0&&(w.updateMultisampleRenderTarget(Se),w.updateRenderTargetMipmap(Se)),_.setRenderTarget(Be),_.setClearColor(se,P),_.toneMapping=Ye}function Jr(C,X,K){let j=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,be=C.length;Z<be;Z++){let Be=C[Z],Ye=Be.object,Ze=Be.geometry,tt=j===null?Be.material:j,Je=Be.group;Ye.layers.test(K.layers)&&Ch(Ye,X,K,Ze,tt,Je)}}function Ch(C,X,K,j,Z,be){C.onBeforeRender(_,X,K,j,Z,be),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(_,X,K,j,C,be),Z.transparent===!0&&Z.side===Ft&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,_.renderBufferDirect(K,X,j,Z,C,be),Z.side=wn,Z.needsUpdate=!0,_.renderBufferDirect(K,X,j,Z,C,be),Z.side=Ft):_.renderBufferDirect(K,X,j,Z,C,be),C.onAfterRender(_,X,K,j,Z,be)}function Qr(C,X,K){X.isScene!==!0&&(X=Ie);let j=ne.get(C),Z=m.state.lights,be=m.state.shadowsArray,Be=Z.state.version,Ye=ue.getParameters(C,Z.state,be,X,K),Ze=ue.getProgramCacheKey(Ye),tt=j.programs;j.environment=C.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(C.isMeshStandardMaterial?V:b).get(C.envMap||j.environment),tt===void 0&&(C.addEventListener("dispose",Ee),tt=new Map,j.programs=tt);let Je=tt.get(Ze);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===Be)return Lh(C,Ye),Je}else Ye.uniforms=ue.getUniforms(C),C.onBuild(K,Ye,_),C.onBeforeCompile(Ye,_),Je=ue.acquireProgram(Ye,Ze),tt.set(Ze,Je),j.uniforms=Ye.uniforms;let Qe=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qe.clippingPlanes=Ne.uniform),Lh(C,Ye),j.needsLights=Gd(C),j.lightsStateVersion=Be,j.needsLights&&(Qe.ambientLightColor.value=Z.state.ambient,Qe.lightProbe.value=Z.state.probe,Qe.directionalLights.value=Z.state.directional,Qe.directionalLightShadows.value=Z.state.directionalShadow,Qe.spotLights.value=Z.state.spot,Qe.spotLightShadows.value=Z.state.spotShadow,Qe.rectAreaLights.value=Z.state.rectArea,Qe.ltc_1.value=Z.state.rectAreaLTC1,Qe.ltc_2.value=Z.state.rectAreaLTC2,Qe.pointLights.value=Z.state.point,Qe.pointLightShadows.value=Z.state.pointShadow,Qe.hemisphereLights.value=Z.state.hemi,Qe.directionalShadowMap.value=Z.state.directionalShadowMap,Qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qe.spotShadowMap.value=Z.state.spotShadowMap,Qe.spotLightMatrix.value=Z.state.spotLightMatrix,Qe.spotLightMap.value=Z.state.spotLightMap,Qe.pointShadowMap.value=Z.state.pointShadowMap,Qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=Je,j.uniformsList=null,Je}function Ph(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Bs.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Lh(C,X){let K=ne.get(C);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function kd(C,X,K,j,Z){X.isScene!==!0&&(X=Ie),w.resetTextureUnits();let be=X.fog,Be=j.isMeshStandardMaterial?X.environment:null,Ye=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Xt,Ze=(j.isMeshStandardMaterial?V:b).get(j.envMap||Be),tt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Qe=!!K.morphAttributes.position,Ot=!!K.morphAttributes.normal,Tn=!!K.morphAttributes.color,jt=$n;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(jt=_.toneMapping);let ii=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=ii!==void 0?ii.length:0,st=ne.get(j),Ga=m.state.lights;if(J===!0&&(de===!0||C!==E)){let Pn=C===E&&j.id===B;Ne.setState(j,C,Pn)}let Ut=!1;j.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Ga.state.version||st.outputColorSpace!==Ye||Z.isBatchedMesh&&st.batching===!1||!Z.isBatchedMesh&&st.batching===!0||Z.isInstancedMesh&&st.instancing===!1||!Z.isInstancedMesh&&st.instancing===!0||Z.isSkinnedMesh&&st.skinning===!1||!Z.isSkinnedMesh&&st.skinning===!0||Z.isInstancedMesh&&st.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&st.instancingColor===!1&&Z.instanceColor!==null||st.envMap!==Ze||j.fog===!0&&st.fog!==be||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Ne.numPlanes||st.numIntersection!==Ne.numIntersection)||st.vertexAlphas!==tt||st.vertexTangents!==Je||st.morphTargets!==Qe||st.morphNormals!==Ot||st.morphColors!==Tn||st.toneMapping!==jt||He.isWebGL2===!0&&st.morphTargetsCount!==It)&&(Ut=!0):(Ut=!0,st.__version=j.version);let ki=st.currentProgram;Ut===!0&&(ki=Qr(j,X,Z));let Ih=!1,dr=!1,Va=!1,rn=ki.getUniforms(),zi=st.uniforms;if(Re.useProgram(ki.program)&&(Ih=!0,dr=!0,Va=!0),j.id!==B&&(B=j.id,dr=!0),Ih||E!==C){rn.setValue(q,"projectionMatrix",C.projectionMatrix),rn.setValue(q,"viewMatrix",C.matrixWorldInverse);let Pn=rn.map.cameraPosition;Pn!==void 0&&Pn.setValue(q,ke.setFromMatrixPosition(C.matrixWorld)),He.logarithmicDepthBuffer&&rn.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&rn.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,dr=!0,Va=!0)}if(Z.isSkinnedMesh){rn.setOptional(q,Z,"bindMatrix"),rn.setOptional(q,Z,"bindMatrixInverse");let Pn=Z.skeleton;Pn&&(He.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),rn.setValue(q,"boneTexture",Pn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(rn.setOptional(q,Z,"batchingTexture"),rn.setValue(q,"batchingTexture",Z._matricesTexture,w));let Wa=K.morphAttributes;if((Wa.position!==void 0||Wa.normal!==void 0||Wa.color!==void 0&&He.isWebGL2===!0)&&$e.update(Z,K,ki),(dr||st.receiveShadow!==Z.receiveShadow)&&(st.receiveShadow=Z.receiveShadow,rn.setValue(q,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(zi.envMap.value=Ze,zi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),dr&&(rn.setValue(q,"toneMappingExposure",_.toneMappingExposure),st.needsLights&&zd(zi,Va),be&&j.fog===!0&&re.refreshFogUniforms(zi,be),re.refreshMaterialUniforms(zi,j,N,L,Se),Bs.upload(q,Ph(st),zi,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Bs.upload(q,Ph(st),zi,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&rn.setValue(q,"center",Z.center),rn.setValue(q,"modelViewMatrix",Z.modelViewMatrix),rn.setValue(q,"normalMatrix",Z.normalMatrix),rn.setValue(q,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Pn=j.uniformsGroups;for(let Xa=0,Vd=Pn.length;Xa<Vd;Xa++)if(He.isWebGL2){let Dh=Pn[Xa];ut.update(Dh,ki),ut.bind(Dh,ki)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ki}function zd(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Gd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,X,K){ne.get(C.texture).__webglTexture=X,ne.get(C.depthTexture).__webglTexture=K;let j=ne.get(C);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,X){let K=ne.get(C);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,K=0){S=C,A=X,M=K;let j=!0,Z=null,be=!1,Be=!1;if(C){let Ze=ne.get(C);Ze.__useDefaultFramebuffer!==void 0?(Re.bindFramebuffer(q.FRAMEBUFFER,null),j=!1):Ze.__webglFramebuffer===void 0?w.setupRenderTarget(C):Ze.__hasExternalTextures&&w.rebindTextures(C,ne.get(C.texture).__webglTexture,ne.get(C.depthTexture).__webglTexture);let tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Be=!0);let Je=ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?Z=Je[X][K]:Z=Je[X],be=!0):He.isWebGL2&&C.samples>0&&w.useMultisampledRTT(C)===!1?Z=ne.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[K]:Z=Je,R.copy(C.viewport),H.copy(C.scissor),Y=C.scissorTest}else R.copy(O).multiplyScalar(N).floor(),H.copy(W).multiplyScalar(N).floor(),Y=te;if(Re.bindFramebuffer(q.FRAMEBUFFER,Z)&&He.drawBuffers&&j&&Re.drawBuffers(C,Z),Re.viewport(R),Re.scissor(H),Re.setScissorTest(Y),be){let Ze=ne.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ze.__webglTexture,K)}else if(Be){let Ze=ne.get(C.texture),tt=X||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ze.__webglTexture,K||0,tt)}B=-1},this.readRenderTargetPixels=function(C,X,K,j,Z,be,Be){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){Re.bindFramebuffer(q.FRAMEBUFFER,Ye);try{let Ze=C.texture,tt=Ze.format,Je=Ze.type;if(tt!==mn&&Ae.convert(tt)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qe=Je===Qi&&(Ue.has("EXT_color_buffer_half_float")||He.isWebGL2&&Ue.has("EXT_color_buffer_float"));if(Je!==Kn&&Ae.convert(Je)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===ui&&(He.isWebGL2||Ue.has("OES_texture_float")||Ue.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-j&&K>=0&&K<=C.height-Z&&q.readPixels(X,K,j,Z,Ae.convert(tt),Ae.convert(Je),be)}finally{let Ze=S!==null?ne.get(S).__webglFramebuffer:null;Re.bindFramebuffer(q.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(C,X,K=0){let j=Math.pow(2,-K),Z=Math.floor(X.image.width*j),be=Math.floor(X.image.height*j);w.setTexture2D(X,0),q.copyTexSubImage2D(q.TEXTURE_2D,K,0,0,C.x,C.y,Z,be),Re.unbindTexture()},this.copyTextureToTexture=function(C,X,K,j=0){let Z=X.image.width,be=X.image.height,Be=Ae.convert(K.format),Ye=Ae.convert(K.type);w.setTexture2D(K,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment),X.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,j,C.x,C.y,Z,be,Be,Ye,X.image.data):X.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,j,C.x,C.y,X.mipmaps[0].width,X.mipmaps[0].height,Be,X.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,j,C.x,C.y,Be,Ye,X.image),j===0&&K.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),Re.unbindTexture()},this.copyTextureToTexture3D=function(C,X,K,j,Z=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let be=C.max.x-C.min.x+1,Be=C.max.y-C.min.y+1,Ye=C.max.z-C.min.z+1,Ze=Ae.convert(j.format),tt=Ae.convert(j.type),Je;if(j.isData3DTexture)w.setTexture3D(j,0),Je=q.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)w.setTexture2DArray(j,0),Je=q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,j.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,j.unpackAlignment);let Qe=q.getParameter(q.UNPACK_ROW_LENGTH),Ot=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Tn=q.getParameter(q.UNPACK_SKIP_PIXELS),jt=q.getParameter(q.UNPACK_SKIP_ROWS),ii=q.getParameter(q.UNPACK_SKIP_IMAGES),It=K.isCompressedTexture?K.mipmaps[Z]:K.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,It.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,C.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,C.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,C.min.z),K.isDataTexture||K.isData3DTexture?q.texSubImage3D(Je,Z,X.x,X.y,X.z,be,Be,Ye,Ze,tt,It.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Je,Z,X.x,X.y,X.z,be,Be,Ye,Ze,It.data)):q.texSubImage3D(Je,Z,X.x,X.y,X.z,be,Be,Ye,Ze,tt,It),q.pixelStorei(q.UNPACK_ROW_LENGTH,Qe),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ot),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Tn),q.pixelStorei(q.UNPACK_SKIP_ROWS,jt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ii),Z===0&&j.generateMipmaps&&q.generateMipmap(Je),Re.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){A=0,M=0,S=null,Re.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ec?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===pa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===lt?Ji:Bf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?lt:Xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Kl=class extends Nr{};Kl.prototype.isWebGL1Renderer=!0;var Zo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new D,ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ci=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,xr=new D,Rs=new D,Cs=new D,Ps=new xe,_r=new xe,$f=new qe,To=new D,vr=new D,bo=new D,ef=new xe,vl=new xe,tf=new xe,is=class extends Rt{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ys(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new ns(n,3,0,!1)),As.setAttribute("uv",new ns(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),$f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;So(To.set(-.5,-.5,0),Cs,o,Rs,i,r),So(vr.set(.5,-.5,0),Cs,o,Rs,i,r),So(bo.set(.5,.5,0),Cs,o,Rs,i,r),ef.set(0,0),vl.set(1,0),tf.set(1,1);let a=e.ray.intersectTriangle(To,vr,bo,!1,xr);if(a===null&&(So(vr.set(-.5,.5,0),Cs,o,Rs,i,r),vl.set(0,1),a=e.ray.intersectTriangle(To,bo,vr,!1,xr),a===null))return;let l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:$i.getInterpolation(xr,To,vr,bo,ef,vl,tf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function So(s,e,t,n,i,r){Ps.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_r.x=r*Ps.x-i*Ps.y,_r.y=i*Ps.x+r*Ps.y):_r.copy(Ps),s.copy(e),s.x+=_r.x,s.y+=_r.y,s.applyMatrix4($f)}var nf=new D,sf=new yt,rf=new yt,$x=new D,of=new qe,wo=new D,Ml=new An,af=new qe,El=new ts,$o=class extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(i),e.ray.intersectsSphere(Ml)!==!1&&(af.copy(i).invert(),El.copy(e.ray).applyMatrix4(af),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;sf.fromBufferAttribute(i.attributes.skinIndex,e),rf.fromBufferAttribute(i.attributes.skinWeight,e),nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rf.getComponent(r);if(o!==0){let a=sf.getComponent(r);of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($x.copy(nf).applyMatrix4(of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Br=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jl=class extends nn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Vt,u=Vt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new qe,Kx=new qe,Ko=class s{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Kx;lf.multiplyMatrices(a,t[r]),lf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jl(t,e,e,mn,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Br),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ss=class extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new qe,cf=new qe,Ao=[],hf=new In,jx=new qe,Mr=new z,Er=new An,jo=class extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),hf.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Er.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),cf.multiplyMatrices(n,Ls),Mr.matrixWorld=cf,Mr.raycast(e,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Or=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uf=new D,ff=new D,df=new qe,Tl=new ts,Ro=new An,qs=class extends Rt{constructor(e=new Yt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)uf.fromBufferAttribute(t,i-1),ff.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=uf.distanceTo(ff);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;df.copy(i).invert(),Tl.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,u=new D,h=new D,f=new D,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let d=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=d,T=x-1;_<T;_+=p){let A=g.getX(_),M=g.getX(_+1);if(c.fromBufferAttribute(m,A),u.fromBufferAttribute(m,M),Tl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let B=e.ray.origin.distanceTo(f);B<e.near||B>e.far||t.push({distance:B,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let _=d,T=x-1;_<T;_+=p){if(c.fromBufferAttribute(m,_),u.fromBufferAttribute(m,_+1),Tl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let M=e.ray.origin.distanceTo(f);M<e.near||M>e.far||t.push({distance:M,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},pf=new D,mf=new D,Jo=class extends qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)pf.fromBufferAttribute(t,i),mf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pf.distanceTo(mf);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new qe,Jl=new ts,Co=new An,Po=new D,ea=class extends Rt{constructor(e=new Yt,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;gf.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){let m=c.getX(g);Po.fromBufferAttribute(h,m),yf(Po,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Po.fromBufferAttribute(h,g),yf(Po,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yf(s,e,t,n,i,r,o){let a=Jl.distanceSqToPoint(s);if(a<t){let l=new D;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Dn=class extends nn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new xe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,i=[],r=[],o=[],a=new D,l=new qe;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Wt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fr=class extends Un{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new xe,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ql=class extends Fr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Lo=new D,bl=new Sc,Sl=new Sc,wl=new Sc,ec=class extends Un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Lo.subVectors(i[0],i[1]).add(i[0]),c=Lo);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Lo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),bl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,m),Sl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,m),wl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Sl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),wl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(bl.calc(l),Sl.calc(l),wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Jx(s,e){let t=1-s;return t*t*e}function Qx(s,e){return 2*(1-s)*s*e}function e_(s,e){return s*s*e}function Cr(s,e,t,n){return Jx(s,e)+Qx(s,t)+e_(s,n)}function t_(s,e){let t=1-s;return t*t*t*e}function n_(s,e){let t=1-s;return 3*t*t*s*e}function i_(s,e){return 3*(1-s)*s*s*e}function s_(s,e){return s*s*s*e}function Pr(s,e,t,n,i){return t_(s,e)+n_(s,t)+i_(s,n)+s_(s,i)}var ta=class extends Un{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends Un{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y),Pr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Un{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends Un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Un{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,i.x,r.x,o.x),Cr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,i.x,r.x,o.x),Cr(e,i.y,r.y,o.y),Cr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(xf(a,l.x,c.x,u.x,h.x),xf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}},_f=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:ec,CubicBezierCurve:ta,CubicBezierCurve3:tc,EllipseCurve:Fr,LineCurve:na,LineCurve3:nc,QuadraticBezierCurve:ia,QuadraticBezierCurve3:ic,SplineCurve:sa}),sc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _f[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new _f[i.type]().fromJSON(i))}return this}},rc=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ia(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ta(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Fr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oc=class s extends Yt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Wt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,f=new xe,p=new D,g=new D,y=new D,m=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let x=0;x<=t;x++){let _=n+x*u*i,T=Math.sin(_),A=Math.cos(_);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*T,h.y=e[M].y,h.z=e[M].x*A,o.push(h.x,h.y,h.z),f.x=x/t,f.y=M/(e.length-1),a.push(f.x,f.y);let S=l[3*M+0]*T,B=l[3*M+1],E=l[3*M+0]*A;c.push(S,B,E)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let T=_+x*e.length,A=T,M=T+e.length,S=T+e.length+1,B=T+1;r.push(A,M,B),r.push(S,B,M)}this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},vn=class s extends oc{constructor(e=1,t=1,n=4,i=8){let r=new rc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Pi=class s extends Yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,u=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},We=class s extends Yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,y=[],m=n/2,d=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(p,2));function x(){let T=new D,A=new D,M=0,S=(t-e)/n;for(let B=0;B<=r;B++){let E=[],R=B/r,H=R*(t-e)+e;for(let Y=0;Y<=i;Y++){let se=Y/i,P=se*l+a,I=Math.sin(P),L=Math.cos(P);A.x=H*I,A.y=-R*n+m,A.z=H*L,h.push(A.x,A.y,A.z),T.set(I,S,L).normalize(),f.push(T.x,T.y,T.z),p.push(se,1-R),E.push(g++)}y.push(E)}for(let B=0;B<i;B++)for(let E=0;E<r;E++){let R=y[E][B],H=y[E+1][B],Y=y[E+1][B+1],se=y[E][B+1];u.push(R,H,se),u.push(H,Y,se),M+=6}c.addGroup(d,M,0),d+=M}function _(T){let A=g,M=new xe,S=new D,B=0,E=T===!0?e:t,R=T===!0?1:-1;for(let Y=1;Y<=i;Y++)h.push(0,m*R,0),f.push(0,R,0),p.push(.5,.5),g++;let H=g;for(let Y=0;Y<=i;Y++){let P=Y/i*l+a,I=Math.cos(P),L=Math.sin(P);S.x=E*L,S.y=m*R,S.z=E*I,h.push(S.x,S.y,S.z),f.push(0,R,0),M.x=I*.5+.5,M.y=L*.5*R+.5,p.push(M.x,M.y),g++}for(let Y=0;Y<i;Y++){let se=A+Y,P=H+Y;T===!0?u.push(P,P+1,se):u.push(P+1,P,se),B+=3}c.addGroup(d,B,T===!0?1:2),d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class s extends We{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pt=class s extends Yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let x=[],_=d/n,T=0;d===0&&o===0?T=.5/t:d===n&&l===Math.PI&&(T=-.5/t);for(let A=0;A<=t;A++){let M=A/t;h.x=-e*Math.cos(i+M*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(i+M*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(M+T,1-_),x.push(c++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let _=u[d][x+1],T=u[d][x],A=u[d+1][x],M=u[d+1][x+1];(d!==0||o>0)&&p.push(_,T,M),(d!==n-1||l<Math.PI)&&p.push(T,A,M)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class s extends Yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let y=g/i*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(y,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pe=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Io(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function r_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function o_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Kf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=e,a=2*t-n;break;case du:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=e,l=2*n-t;break;case du:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,T=p*m-p*y;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+x*o[c+A]+_*o[l+A]+T*o[h+A];return r}},lc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},cc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&r_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=es;var Ii=class extends Bn{};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ks;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Bn{};ra.prototype.ValueTypeName="color";var pi=class extends Bn{};pi.prototype.ValueTypeName="number";var hc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jn=class extends Bn{InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.DefaultInterpolation=es;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Bn{};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ks;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends Bn{};mi.prototype.ValueTypeName="vector";var oa=class{constructor(e,t=-1,n,i=Dp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(l_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=o_(l);l=vf(l,1,u),c=vf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new pi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,g,y){if(p.length!==0){let m=[],d=[];Kf(p,m,d,g),m.length!==0&&y.push(new h(f,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)p[f[g].morphTargets[y]]=-1;for(let y in p){let m=[],d=[];for(let x=0;x!==f[g].morphTargets.length;++x){let _=f[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new pi(".morphTargetInfluence["+y+"]",m,d))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(mi,p+".position",f,"pos",i),n(Jn,p+".quaternion",f,"rot",i),n(mi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function a_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return ra;case"quaternion":return Jn;case"bool":case"boolean":return Ii;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function l_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=a_(s.type);if(s.times===void 0){let t=[],n=[];Kf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var bi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},uc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},c_=new uc,gi=class{constructor(e){this.manager=e!==void 0?e:c_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ci={},fc=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends gi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:i});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ci[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0,y=0,m=new ReadableStream({start(d){x();function x(){h.read().then(({done:_,value:T})=>{if(_)d.close();else{y+=T.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let M=0,S=u.length;M<S;M++){let B=u[M];B.onProgress&&B.onProgress(A)}d.enqueue(T),x()}})}}});return new Response(m)}else throw new fc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{bi.add(e,c);let u=ci[e];delete ci[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=ci[e];if(u===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var dc=class extends gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ir("img");function l(){u(),bi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Zs=class extends gi{constructor(e){super(e)}load(e,t,n,i){let r=new nn,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},rs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},aa=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Al=new qe,Mf=new D,Ef=new D,zr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pc=class extends zr{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$s=class extends rs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tf=new qe,Tr=new D,Rl=new D,mc=class extends zr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tr),Rl.copy(n.position),Rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rl),n.updateMatrixWorld(),i.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf)}},Qn=class extends rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gc=class extends zr{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ca=class extends rs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ui=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ha=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),bi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(e,l),r.manager.itemStart(e)}};var wc="\\[\\]\\.:\\/",h_=new RegExp("["+wc+"]","g"),Ac="[^"+wc+"]",u_="[^"+wc.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",Ac),d_=/(WCOD+)?/.source.replace("WCOD",u_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),g_=new RegExp("^"+f_+d_+p_+m_+"$"),y_=["material","materials","bones","map"],yc=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h_,"")}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=yc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var ua=class{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(bf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)xc(e[i],this,n,t);return n.sort(bf),n}};function bf(s,e){return s.distance-e.distance}function xc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)xc(i[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function Wr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Yt,c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=jf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][f]);let g=jf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function jf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let o=new e(r),a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;let l=new Gt(o,t,n);return i!==void 0&&(l.gpuType=i),l}function Rc(s,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Gr||e===da){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Gr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ga=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Zc(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);o=Ui.resolveURL(c,this.path)}else o=Ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new kr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nd){try{o[ot.KHR_BINARY_GLTF]=new $c(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new Dc;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new Kc(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new jc;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new Jc;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function x_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ic=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new la(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qn(u),c.distance=h;break;case"spot":c=new $s(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Dc=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(i)}},Uc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Nc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(a,a)}return Promise.all(r)}},Bc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Oc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Hc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Fc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}},kc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(r)}},Gc=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Wc=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Xc=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Yc=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qc=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},Zc=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let g of h){let y=new qe,m=new D,d=new pn,x=new D(1,1,1),_=new jo(g.geometry,g.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),_.setMatrixAt(T,y.compose(m,d,x));for(let T in l)if(T==="_COLOR_0"){let A=l[T];_.instanceColor=new ss(A.array,A.itemSize,A.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&g.geometry.setAttribute(T,l[T]);Rt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},nd="glTF",Xr=12,Jf={JSON:1313821514,BIN:5130562},$c=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Jf.JSON){let c=new Uint8Array(e,Xr+o,a);this.content=n.decode(c)}else if(l===Jf.BIN){let c=Xr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=eh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=eh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Js[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let y=p.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}h(p)},a,c,Xt,f)})})}},jc=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jc=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},ya=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,g=e*c,y=g-c,m=-2*p+3*f,d=p-f,x=1-m,_=d-f+h;for(let T=0;T!==a;T++){let A=o[y+T+a],M=o[y+T+l]*u,S=o[g+T+a],B=o[g+T]*u;r[T]=x*A+_*M+m*S+d*B}return r}},__=new pn,Qc=class extends ya{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return __.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qf={9728:Vt,9729:At,9984:Uo,9985:vc,9986:br,9987:wi},ed={33071:fn,33648:Lr,10497:yn},Cc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v_={CUBICSPLINE:void 0,LINEAR:es,STEP:ks},Pc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),s.DefaultMaterial}function os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function T_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b_(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lc(t.attributes):e=s.indices+":"+Lc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Lc(s.targets[n]);return e}function Lc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function th(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var w_=new qe,nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Zs(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return os(r,a,i),Bi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ui.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Cc[i.type],a=Js[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Gt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cc[i.type],c=Js[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(p&&p!==h){let d=Math.floor(f/p),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,_=t.cache.get(x);_||(y=new c(a,d*p,i.count*p/u),_=new Ys(y,p/u),t.cache.add(x,_)),m=new ns(_,l,f%p/u,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new Gt(y,l,g);if(i.sparse!==void 0){let d=Cc.SCALAR,x=Js[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,A=new x(o[1],_,i.sparse.count*d),M=new c(o[2],T,i.sparse.count*l);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized));for(let S=0,B=A.length;S<B;S++){let E=A[S];if(m.setX(E,M[S*l]),l>=2&&m.setY(E,M[S*l+1]),l>=3&&m.setZ(E,M[S*l+2]),l>=4&&m.setW(E,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Qf[f.magFilter]||At,u.minFilter=Qf[f.minFilter]||wi,u.wrapS=ed[f.wrapS]||yn,u.wrapT=ed[f.wrapT]||yn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new nn(y);m.needsUpdate=!0,f(m)}),t.load(Ui.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||S_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Or,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let h=i[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,lt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let u=r.alphaMode||Pc.OPAQUE;if(u===Pc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Pc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ct){let h=r.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],Xt)}return r.emissiveTexture!==void 0&&o!==ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,lt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&os(i,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return td(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=b_(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=td(new Yt,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?M_(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let y=u[p],m=o[p],d,x=c[p];if(m.mode===On.TRIANGLES||m.mode===On.TRIANGLE_STRIP||m.mode===On.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new $o(y,x):new z(y,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===On.TRIANGLE_STRIP?d.geometry=Rc(d.geometry,da):m.mode===On.TRIANGLE_FAN&&(d.geometry=Rc(d.geometry,Gr));else if(m.mode===On.LINES)d=new Jo(y,x);else if(m.mode===On.LINE_STRIP)d=new qs(y,x);else if(m.mode===On.LINE_LOOP)d=new Qo(y,x);else if(m.mode===On.POINTS)d=new ea(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&T_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Bi(d,r),m.extensions&&os(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&os(i,h[0],r),h[0];let f=new ze;r.extensions&&os(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Ff.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ko(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],y=h[3],m=h[4],d=[];for(let x=0,_=f.length;x<_;x++){let T=f[x],A=p[x],M=g[x],S=y[x],B=m[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,A,M,S,B);if(E)for(let R=0;R<E.length;R++)d.push(E[R])}return new oa(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,w_)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Br:c.length>1?u=new ze:c.length===1?u=c[0]:u=new Rt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&os(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ze;n.name&&(r.name=i.createUniqueName(n.name)),Bi(r,n),n.extensions&&os(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof xn||f instanceof nn)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ni[r.path]===Ni.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ni[r.path]){case Ni.weights:c=pi;break;case Ni.rotation:c=Jn;break;case Ni.position:case Ni.scale:c=mi;break;default:switch(n.itemSize){case 1:c=pi;break;case 2:case 3:default:c=mi;break}break}let u=i.interpolation!==void 0?v_[i.interpolation]:es,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Ni[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=th(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Jn?Qc:ya;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A_(s,e,t){let n=e.attributes,i=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=th(Js[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let y=th(Js[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function td(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=eh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Bi(s,e),A_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?E_(s,e.targets,t):s})}var R_=typeof location<"u"&&location.protocol==="file:",xa=typeof window<"u"&&window.__SE_EMBEDDED__||null;function Qs(s){return R_&&xa&&xa.files&&xa.files[s]?xa.files[s]:"./"+s}var id=["concourse_floor","platform_wall","wall_white_tiles","restroom_tiles","tactile_tiles","ceiling","concrete_wall","metal_plate","rust_metal","shutter","seat_fabric"],sd=["vending_red","vending_blue","poster_platform","poster_train","poster_lasttrain"],Yr=["footsteps","footsteps_alt","jump","land","train_door","chime","vending_drop","vend_coin","vend_coins","breath_heavy","breath_panic","breath_heavy2","monster_breath","heartbeat","metal_creak","metal_creak2","metal_scrape","thud_knock","thud_low","pipe_thud","flicker","flicker_on","fluorescent_hum","metal_bang","door_bang","gate_hit","bang_echo","power_cut","power_down","switch_click","monster_growl","monster_growl2","monster_growl3","monster_growl_long","ambience_station","train_arrive","brake","jumpscare","train_ride","rail_clack","wind_night","ui_beep","ui_click","booth_door","heart_thump","breath_gasp","clock_tick"];function C_(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var P_={concourse_floor:{base:[128,128,124],style:"tile",grout:[72,72,70],tile:4,rough:.82},platform_wall:{base:[150,150,146],style:"tile",grout:[90,90,88],tile:3,rough:.86},wall_white_tiles:{base:[210,210,205],style:"tile",grout:[120,122,120],tile:3,rough:.55},restroom_tiles:{base:[140,102,90],style:"tile",grout:[64,48,44],tile:4,rough:.6},tactile_tiles:{base:[205,168,40],style:"stud",grout:[110,92,30],tile:3,rough:.75},ceiling:{base:[190,190,184],style:"concrete",grout:[150,150,146],tile:2,rough:.9},concrete_wall:{base:[128,128,122],style:"concrete",grout:[80,80,76],tile:2,rough:.92},metal_plate:{base:[165,170,174],style:"metal",grout:[120,124,128],tile:3,rough:.45},rust_metal:{base:[132,92,62],style:"concrete",grout:[70,48,32],tile:2,rough:.8},shutter:{base:[150,154,156],style:"metal",grout:[100,104,106],tile:2,rough:.55},seat_fabric:{base:[48,122,82],style:"fabric",grout:[30,80,54],tile:4,rough:.92}};function L_(s){let e=P_[s]||{base:[128,128,128],style:"concrete",grout:[80,80,80],tile:2,rough:.8},t=256,n=C_(s.split("").reduce((c,u)=>c+u.charCodeAt(0),7)),i=new Float32Array(t*t),r=c=>{let u=document.createElement("canvas");u.width=u.height=t;let h=u.getContext("2d");return c(h,u),u},o,a,l;if(e.style==="tile"||e.style==="stud"){let c=e.tile;o=r(h=>{h.fillStyle=`rgb(${e.grout.join(",")})`,h.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=(n()-.5)*16;if(h.fillStyle=`rgb(${e.base.map(m=>Math.max(0,Math.min(255,m+y))).join(",")})`,h.fillRect(g*f+2,p*f+2,f-4,f-4),e.style==="stud")for(let m=0;m<4;m++)for(let d=0;d<4;d++)h.fillStyle="rgba(255,255,255,0.25)",h.beginPath(),h.arc(g*f+f*(.25+d*.17),p*f+f*(.25+m*.17),f*.045,0,6.3),h.fill()}for(let p=0;p<500;p++)h.fillStyle=`rgba(0,0,0,${n()*.06})`,h.fillRect(n()*t,n()*t,n()*20,n()*20)}),a=r(h=>{h.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,h.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=e.rough+(n()-.5)*.15,m=Math.round(Math.max(0,Math.min(1,y))*255);h.fillStyle=`rgb(${m},${m},${m})`,h.fillRect(g*f+3,p*f+3,f-6,f-6),i[(p*f+f/2)*t+(g*f+f/2)]=1}});for(let h=0;h<t;h++)for(let f=0;f<t;f++){let p=f%(t/c)/(t/c),g=h%(t/c)/(t/c),y=Math.min(p,1-p,g,1-g);i[h*t+f]=y>.04?.8+n()*.15:.2}l=r(h=>{let f=h.createImageData(t,t);for(let p=0;p<t;p++)for(let g=0;g<t;g++){let y=i[p*t+(g-1+t)%t],m=i[p*t+(g+1)%t],d=i[(p-1+t)%t*t+g],x=i[(p+1)%t*t+g],_=(y-m)*2.2,T=(d-x)*2.2,A=1,M=Math.hypot(_,T,A),S=(p*t+g)*4;f.data[S]=Math.round((_/M*.5+.5)*255),f.data[S+1]=Math.round((T/M*.5+.5)*255),f.data[S+2]=Math.round((A/M*.5+.5)*255),f.data[S+3]=255}h.putImageData(f,0,0)})}else if(e.style==="metal"||e.style==="fabric")o=r((c,u)=>{c.fillStyle=`rgb(${e.base.join(",")})`,c.fillRect(0,0,t,t);for(let h=0;h<(e.style==="metal"?900:3e3);h++){let f=n()*(e.style==="metal"?.1:.16);c.fillStyle=(n()>.5?"rgba(255,255,255,":"rgba(0,0,0,")+f+")",e.style==="metal"?c.fillRect(0,n()*t,t,1+n()*1.5):c.fillRect(n()*t,n()*t,2+n()*5,1+n()*3)}}),a=r(c=>{c.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,c.fillRect(0,0,t,t);for(let u=0;u<1200;u++){let h=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.25))*255);c.fillStyle=`rgb(${h},${h},${h})`,c.fillRect(n()*t,n()*t,3,1)}}),l=r(c=>{c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,t,t);for(let u=0;u<900;u++){let h=128+Math.round((n()-.5)*60);c.fillStyle=`rgb(${h},${h},255)`,e.style==="metal"?c.fillRect(0,n()*t,t,1):c.fillRect(n()*t,n()*t,4,2)}});else{o=r(u=>{u.fillStyle=`rgb(${e.base.join(",")})`,u.fillRect(0,0,t,t);for(let h=0;h<9e3;h++){let f=n()>.5?255:0,p=n()*.07;u.fillStyle=`rgba(${f},${f},${f},${p})`;let g=1+n()*14;u.fillRect(n()*t,n()*t,g,g)}for(let h=0;h<26;h++){u.strokeStyle=`rgba(0,0,0,${.05+n()*.08})`,u.lineWidth=1+n()*2,u.beginPath();let f=n()*t,p=n()*t;u.moveTo(f,p),u.lineTo(f+(n()-.5)*60,p+n()*90),u.stroke()}}),a=r(u=>{u.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,u.fillRect(0,0,t,t);for(let h=0;h<4e3;h++){let f=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.3))*255);u.fillStyle=`rgb(${f},${f},${f})`,u.fillRect(n()*t,n()*t,3+n()*6,3+n()*6)}});for(let u=0;u<t*t;u++)i[u]=n();let c=new Float32Array(t*t);for(let u=0;u<t;u++)for(let h=0;h<t;h++){let f=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)f+=i[(u+p+t)%t*t+(h+g+t)%t];c[u*t+h]=f/9}l=r(u=>{let h=u.createImageData(t,t);for(let f=0;f<t;f++)for(let p=0;p<t;p++){let g=c[f*t+(p-1+t)%t],y=c[f*t+(p+1)%t],m=c[(f-1+t)%t*t+p],d=c[(f+1)%t*t+p],x=(g-y)*6,_=(m-d)*6,T=1,A=Math.hypot(x,_,T),M=(f*t+p)*4;h.data[M]=Math.round((x/A*.5+.5)*255),h.data[M+1]=Math.round((_/A*.5+.5)*255),h.data[M+2]=Math.round((T/A*.5+.5)*255),h.data[M+3]=255}u.putImageData(h,0,0)})}return{diff:o,nor:l,rough:a}}function I_(s){let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");if(s.startsWith("vending")){let n=s==="vending_blue";t.fillStyle=n?"#1c3f9e":"#c21b1b",t.fillRect(0,0,512,768),t.fillStyle="#f2f4f8",t.fillRect(46,44,420,300);for(let i=0;i<3;i++)for(let r=0;r<12;r++)t.fillStyle=["#d22","#2a6","#29c","#e90","#333","#6ac"][Math.floor(Math.random()*6)],t.fillRect(58+r*33,80+i*86,24,62);t.fillStyle="#1b1d24",t.fillRect(46,520,420,110),t.fillStyle="#e8e8ee",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("DRINK  \u3064\u3081\u305F\u301C\u3044",256,400)}else{let n=t.createLinearGradient(0,0,0,768);n.addColorStop(0,"#1b2733"),n.addColorStop(.55,"#0e141b"),n.addColorStop(1,"#05070a"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#3c4d5e",t.lineWidth=3;for(let i=0;i<24;i++)t.beginPath(),t.moveTo(0,180+i*22),t.lineTo(512,220+i*22),t.stroke();t.fillStyle="#f0f0ea",t.font="bold 46px sans-serif",t.textAlign="center",t.fillText(s==="poster_platform"?"\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5":s==="poster_train"?"\u5730\u4E0B\u9244\u306E\u5B89\u5168":"\u7D42\u96FB LAST TRAIN",256,640)}return e}var _a=class{constructor(e){this.renderer=e,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.tex={},this.single={},this.loaded=0,this.total=id.length*3+sd.length,this.failed=[],this._pending=[]}_configure(e,t){e.wrapS=e.wrapT=yn,e.anisotropy=this.maxAniso,e.colorSpace=t?lt:gn,e.needsUpdate=!0}init(e){let t=new Zs,n=[];for(let i of id){let r=L_(i),o={};for(let a of["diff","nor","rough"]){let l=new Dn(r[a]);this._configure(l,a==="diff"),o[a]=l;let c=Qs(`assets/textures/${i}_${a}.jpg`);n.push(new Promise(u=>{t.load(c,h=>{l.image=h.image,l.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),u(!0)},void 0,()=>{this.failed.push(`${i}_${a}`),this.loaded++,e&&e(this.loaded,this.total),u(!1)})}))}this.tex[i]=o}for(let i of sd){let r=I_(i),o=new Dn(r);o.colorSpace=lt,o.anisotropy=this.maxAniso,o.needsUpdate=!0,this.single[i]=o;let a=Qs(`assets/img/${i}.jpg`);n.push(new Promise(l=>{t.load(a,c=>{o.image=c.image,o.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),l(!0)},void 0,()=>{this.failed.push(i),this.loaded++,e&&e(this.loaded,this.total),l(!1)})}))}return Promise.all(n)}};var D_={footsteps:["noiseThump",140,60,.11,.5],footsteps_alt:["noiseThump",120,55,.11,.5],jump:["sweep",180,340,.18,.25],land:["thump",110,45,.18,.9],thud_low:["thump",70,32,.35,1],thud_knock:["knock",90,45,.28,.9],pipe_thud:["knock",130,70,.5,.8],train_door:["hiss",900,300,1.2,.4],chime:["chime",660,880,1.6,.35],vending_drop:["drop",160,55,.5,.9],vend_coin:["chime",1200,1500,.25,.3],vend_coins:["coins",900,400,.8,.5],breath_heavy:["breath",.5,0,1.4,.5],breath_panic:["breath",.65,0,1,.55],breath_heavy2:["breath",.5,0,1.4,.5],monster_breath:["breath",.22,0,1.8,.6],heartbeat:["heartbeat",0,0,.9,.8],metal_creak:["creak",320,180,1.4,.5],metal_creak2:["creak",420,220,1,.5],metal_scrape:["creak",700,260,1.2,.45],flicker:["flicker",0,0,.9,.5],flicker_on:["flicker",0,0,.7,.5],fluorescent_hum:["hum",100,0,2,.25],metal_bang:["bang",170,70,.5,.9],door_bang:["bang",120,50,.45,.9],gate_hit:["bang",240,90,.4,.8],bang_echo:["bang",140,60,.9,.9],power_cut:["powerdown",220,40,.9,.8],power_down:["powerdown",260,45,.9,.8],switch_click:["click",1500,600,.07,.6],monster_growl:["growl",95,55,1.2,.7],monster_growl2:["growl",80,48,1.4,.7],monster_growl3:["growl",110,60,.9,.7],monster_growl_long:["growl",70,38,2.6,.85],ambience_station:["hum",55,0,3,.35],train_arrive:["rumble",70,35,3,.5],brake:["creak",950,420,2,.4],jumpscare:["scream",520,1300,.9,.9],train_ride:["rumble",70,35,3,.5],rail_clack:["knock",420,180,.18,.55],wind_night:["hiss",520,300,2,.35],ui_beep:["chime",880,1320,.25,.35],ui_click:["click",1200,600,.08,.45],booth_door:["creak",380,180,.9,.5],heart_thump:["heartbeat",0,0,.65,.85],breath_gasp:["breath",.6,0,1.2,.55],clock_tick:["click",1800,900,.04,.5]};function U_(s){let e=s.indexOf(",");if(e<0)throw new Error("bad data uri");let t=s.slice(0,e),n=s.slice(e+1),i;/;base64/i.test(t)?i=atob(n):i=decodeURIComponent(n);let r=i.length,o=new Uint8Array(r);for(let a=0;a<r;a++)o[a]=i.charCodeAt(a)&255;return o.buffer}function er(s,e,t){return s<e?e:s>t?t:s}var va=class{constructor(){this.clips={},this.unlocked=!1,this.ctx=null,this.listener={x:0,y:0,z:0},this.failed=[],this.loops=[],this.masterVolume=1,this.playingCount=0,this.decodedCount=0,this.synthFallbackCount=0,this.activeVoices=new Set,this.pendingLoops=new Set,this.clockTick=null,this.flickerBed=null,this.maxVoices=64,this.preloadDone=!1,this._primed=!1,this._gestureInstalled=!1}_createContext(){if(this.ctx)return this.ctx;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}catch{this.ctx=null}return this._installGestureResume(),this.ctx}_resumeCtx(){let e=this.ctx;if(!e)return null;let t=e.state;if(t==="suspended"||t==="interrupted")try{let n=e.resume();if(n&&n.then)return n.then(()=>{this._flushPending()}).catch(()=>{})}catch{}return null}_installGestureResume(){if(this._gestureInstalled||typeof window>"u")return;this._gestureInstalled=!0;let e=()=>{this.ctx&&this.ctx.state!=="running"&&this._resumeCtx()};["pointerdown","touchstart","touchend","mousedown","keydown","click"].forEach(t=>{try{window.addEventListener(t,e,{passive:!0,capture:!0})}catch{}});try{document.addEventListener("visibilitychange",()=>{document.hidden||e()})}catch{}}_fetchArrayBuffer(e){if(typeof e=="string"&&e.startsWith("data:"))try{return Promise.resolve(U_(e))}catch{}return typeof fetch!="function"?Promise.reject(new Error("no fetch")):fetch(e).then(t=>{if(!t.ok)throw new Error("HTTP "+t.status);return t.arrayBuffer()})}_decode(e,t){return new Promise((n,i)=>{let r;try{r=e.decodeAudioData(t,n,o=>i(o||new Error("decode error")))}catch(o){i(o);return}r&&typeof r.then=="function"&&r.then(n,i)})}preload(e){let t=this._createContext(),n=Yr.length,i=0;this.decodedCount=0,this.failed=[],this.preloadDone=!1;let r=async c=>{let u=Qs(`assets/sounds/${c}.mp3`),h=!1,f=null,p=null;if(!t)p="no AudioContext";else try{let g=await this._fetchArrayBuffer(u);f=await this._decode(t,g),h=!!f&&f.length>0&&f.duration>0,h||(p="empty buffer")}catch(g){p=String(g&&g.message||g)}if(this.clips[c]={ok:h,buffer:h?f:null,duration:h?f.duration:0,err:p},h?this.decodedCount++:(this.failed.push(c),console.warn("[audio] decode failed:",c,p)),i++,e)try{e(i,n)}catch{}},o=0,a=async()=>{for(;o<n;){let c=Yr[o++];await r(c)}},l=[];for(let c=0;c<Math.min(6,n);c++)l.push(a());return Promise.all(l).then(()=>(this.preloadDone=!0,this._flushPending(),{total:n,decoded:this.decodedCount,failed:this.failed.slice()}))}unlock(){let e=this._createContext(),t=!this.unlocked;if(this.unlocked=!0,e){if(!this._primed||t){this._primed=!0;try{let n=e.createBuffer(1,1,e.sampleRate||44100),i=e.createBufferSource();i.buffer=n,i.connect(e.destination),i.start(0)}catch{}}this._resumeCtx()}this._flushPending()}_flushPending(){if(!(!this.ctx||this.ctx.state!=="running")){for(let e of Array.from(this.pendingLoops))e._pendingStart&&!e.src&&!e.stopped&&e._begin(e.clip);this.clockTick&&!this.clockTick.src&&this._beginClockTick(this.clockTick),this.train&&!this.train.src&&this._beginTrain(this.train),this.wind&&!this.wind.src&&this._beginWind(this.wind)}}setListener(e,t,n){this.listener.x=e,this.listener.y=t,this.listener.z=n}resume(){this._createContext(),this._resumeCtx(),this._flushPending()}stopVoices(e=null,t=.15){let n=this.ctx;for(let i of Array.from(this.activeVoices)){if(e&&i.name!==e)continue;this.activeVoices.delete(i),this.playingCount=Math.max(0,this.playingCount-1);let r=i.src,o=i.g;r.onended=()=>{try{o.disconnect()}catch{}};try{if(n&&t>0){let a=n.currentTime;o.gain.cancelScheduledValues(a),o.gain.setValueAtTime(o.gain.value,a),o.gain.linearRampToValueAtTime(1e-4,a+t),r.stop(a+t+.02)}else r.stop()}catch{}}}_getClip(e){let t=this.clips[e];return t||{ok:!1,buffer:null}}_playBuffer(e,t,n,i){let r=this.ctx;if(!r||!e||!e.ok||!e.buffer)return!1;if(r.state!=="running"&&this._resumeCtx(),this.activeVoices.size>=this.maxVoices)return!0;try{let o=r.createBufferSource();o.buffer=e.buffer,o.playbackRate.value=er(n,.55,2.2);let a=r.createGain();a.gain.value=er(t,0,1.5),o.connect(a),a.connect(r.destination);let l={src:o,g:a,name:i||null};return this.playingCount++,this.activeVoices.add(l),o.onended=()=>{this.activeVoices.has(l)&&(this.playingCount=Math.max(0,this.playingCount-1),this.activeVoices.delete(l));try{a.disconnect()}catch{}},o.start(0),!0}catch{return!1}}play(e,t={}){if(!this.unlocked)return;let n=t.volume!==void 0?t.volume:1,i=t.rate!==void 0?t.rate:1,r=n;if(t.pos){let a=t.pos.x-this.listener.x,l=t.pos.y-this.listener.y,c=t.pos.z-this.listener.z,u=Math.hypot(a,l,c),h=t.range||20;if(u>h)return;let f=Math.max(0,1-u/h);if(r*=Math.pow(f,1.5),r<.012)return;i*=1-Math.min(.08,u*.002)}r=Math.max(0,Math.min(1,r*this.masterVolume));let o=this._getClip(e);o.ok&&o.buffer&&this._playBuffer(o,r,i,e)||(this.synthFallbackCount++,this.synth(e,{volume:r,rate:i}))}play3d(e,t,n={}){this.play(e,{...n,pos:t})}makeLoop(e,t={}){let n=t.volume!==void 0?t.volume:.5,i=t.rate!==void 0?t.rate:1,r=this._getClip(e),o=!1,a={name:e,clip:r,src:null,gain:null,targetVol:0,targetRate:i,curVol:0,_initialVol:n,stopped:!1,started:!1,_pendingStart:!1,setVolume:l=>{a.targetVol=Math.max(0,Math.min(1.5,l))},setRate:l=>{a.targetRate=l},start:()=>{a.started||(a.started=!0,a._pendingStart=!0,a._begin(r))},stop:()=>{o=!0,a.stopped=!0,a._pendingStart=!1,this.pendingLoops.delete(a);let l=a.src,c=a.gain;if(a.src=null,a.gain=null,l){l.onended=null;try{l.stop()}catch{}}if(c)try{c.disconnect()}catch{}},update:l=>{if(o||(a._pendingStart&&!a.src&&a._begin(r),!a.src||!a.gain))return;let c=a.curVol,u=c+(a.targetVol-c)*Math.min(1,l*6);a.curVol=u;try{a.gain.gain.value=Math.max(0,Math.min(1,u*this.masterVolume))}catch{}let h=er(a.targetRate,.5,2.2);if(Math.abs(a.src.playbackRate.value-h)>.005)try{a.src.playbackRate.value=h}catch{}},_begin:l=>{if(a.src||a.stopped)return;let c=this._getClip(a.name);c&&c.ok&&(l=c);let u=this.ctx;if(!u||u.state!=="running"||!l||!l.ok||!l.buffer){a._pendingStart&&this.pendingLoops.add(a);return}try{let h=u.createBufferSource();h.buffer=l.buffer,h.loop=!0,h.playbackRate.value=er(a.targetRate,.5,2.2);let f=u.createGain();f.gain.value=Math.max(0,Math.min(1,a.curVol*this.masterVolume)),h.connect(f),f.connect(u.destination),h.start(0),a.src=h,a.gain=f,this.pendingLoops.delete(a)}catch{a._pendingStart&&this.pendingLoops.add(a)}}};return this.loops.push(a),a}startTrainRumble(){if(this.train)return;let t={clip:this._getClip("train_ride"),src:null,gain:null,level:1,phase:0,on:!0,targetVol:.48,targetRate:1.14,curVol:0,curRate:1};this.train=t,this.setTrainSpeed(1),this._beginTrain(t)}_beginTrain(e){if(!e||e.src||!this.train||this.train!==e)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0,n.playbackRate.value=er(e.curRate,.55,2.2);let i=t.createGain();i.gain.value=Math.max(0,Math.min(1,e.curVol*this.masterVolume)),n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}setTrainSpeed(e){if(!this.train)return;let t=this.train;e=Math.max(0,Math.min(1,e)),t.level=e,t.targetVol=Math.max(0,Math.min(1,.05+.43*e)),t.targetRate=.74+.4*e}stopTrainRumble(){if(!this.train)return;let e=this.train;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1100,this.train=null;let t=this.ctx;if(e.src&&t){let n=e.src,i=e.gain;e.src=null,e.gain=null;try{let r=t.currentTime,o=i.gain;o.cancelScheduledValues(r),o.setValueAtTime(o.value,r),o.linearRampToValueAtTime(1e-4,r+.35),n.stop(r+.4),n.onended=()=>{try{i.disconnect()}catch{}}}catch{try{n.stop()}catch{}try{i.disconnect()}catch{}}}else if(e.src)try{e.src.stop()}catch{}}_railClack(e){this.unlocked&&(!this.train||!this.train.on||this.play("rail_clack",{volume:Math.max(.05,Math.min(1,e*1.6)),rate:.85+Math.random()*.3}))}startWind(){if(this.wind)return;let t={clip:this._getClip("wind_night"),src:null,gain:null,targetVol:.34,on:!0,curVol:0,stopAt:0};this.wind=t,this._beginWind(t)}_beginWind(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}stopWind(){if(!this.wind)return;let e=this.wind;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1400}startClockTick(e={}){let t=e.volume!==void 0?e.volume:.55;if(this.clockTick){this.clockTick.on=!0,this.clockTick.targetVol=t,this.clockTick.stopAt=0;return}let n=this._getClip("clock_tick");this.clockTick={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginClockTick(this.clockTick)}_beginClockTick(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}stopClockTick(e=!1){let t=this.clockTick;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+600)}startFlickerBed(e={}){let t=e.volume!==void 0?e.volume:.7;if(this.flickerBed){this.flickerBed.on=!0,this.flickerBed.targetVol=t,this.flickerBed.stopAt=0;return}let n=this._getClip("flicker");this.flickerBed={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginFlickerBed(this.flickerBed)}_beginFlickerBed(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}setFlickerBed(e,t){let n=this.flickerBed;n&&(n.on=!!e,n.targetVol=t!==void 0?t:e?.78:.14)}stopFlickerBed(e=!1){let t=this.flickerBed;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+500)}synth(e,t={}){this.ctx||this._createContext();let n=this.ctx;if(!n)return;n.state==="suspended"&&this._resumeCtx();let i=D_[e]||["thump",120,60,.2,.5],[r,o,a,l,c]=i,u=Math.max(0,Math.min(1,c*(t.volume!==void 0?Math.min(1,t.volume):1)*.5)),h=t.rate||1,f=n.currentTime;try{if(r==="chime"){[0,.28,.56].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.value=[o,a,o*1.25][m],x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(u*.5,f+y+.02),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.7),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.75)});return}if(r==="heartbeat"){[0,.24].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.setValueAtTime(m?52:62,f+y),d.frequency.exponentialRampToValueAtTime(34,f+y+.16),x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(u*(m?.65:1),f+y+.015),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.2),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.22)});return}if(r==="noiseThump"||r==="thump"||r==="knock"||r==="bang"||r==="drop"||r==="click"||r==="hiss"||r==="rumble"||r==="flicker"||r==="breath"||r==="scream"||r==="powerdown"||r==="coins"){let y=Math.ceil(n.sampleRate*l),m=n.createBuffer(1,y,n.sampleRate),d=m.getChannelData(0);for(let A=0;A<y;A++){let M=A/y,S=r==="breath"?Math.sin(Math.PI*M)*(.6+.4*Math.sin(M*20)):r==="flicker"?(Math.random()>.55?1:.1)*(1-M):r==="scream"?M<.1?M*10:Math.max(0,1-M):Math.exp(-M*(r==="bang"||r==="knock"?7:16));d[A]=(Math.random()*2-1)*S}let x=n.createBufferSource();x.buffer=m,x.playbackRate.value=h;let _=n.createBiquadFilter();_.type=r==="hiss"||r==="breath"||r==="flicker"||r==="scream"?"bandpass":"lowpass",_.frequency.value=r==="hiss"?2200:r==="breath"?o*700:r==="rumble"?140:r==="knock"?520:r==="bang"?320:r==="click"?2400:360,_.Q.value=1.2;let T=n.createGain();if(T.gain.value=u,x.connect(_),_.connect(T),T.connect(n.destination),x.start(f),["noiseThump","thump","knock","bang","drop","powerdown"].includes(r)){let A=n.createOscillator(),M=n.createGain();A.type="sine",A.frequency.setValueAtTime(o*h,f),A.frequency.exponentialRampToValueAtTime(Math.max(20,a*h),f+l*.9),M.gain.setValueAtTime(u*.9,f),M.gain.exponentialRampToValueAtTime(1e-4,f+l),A.connect(M),M.connect(n.destination),A.start(f),A.stop(f+l+.02)}if(r==="drop"){let A=f+.12,M=n.createOscillator(),S=n.createGain();M.type="triangle",M.frequency.setValueAtTime(o,A),M.frequency.exponentialRampToValueAtTime(a,A+.18),S.gain.setValueAtTime(u,A),S.gain.exponentialRampToValueAtTime(1e-4,A+.25),M.connect(S),S.connect(n.destination),M.start(A),M.stop(A+.28)}if(r==="coins")for(let A=0;A<5;A++){let M=f+A*.09+Math.random()*.03,S=n.createOscillator(),B=n.createGain();S.type="square",S.frequency.value=1600+Math.random()*2200,B.gain.setValueAtTime(u*.35,M),B.gain.exponentialRampToValueAtTime(1e-4,M+.09),S.connect(B),B.connect(n.destination),S.start(M),S.stop(M+.1)}return}let p=n.createOscillator(),g=n.createGain();if(r==="growl"){p.type="sawtooth",p.frequency.setValueAtTime(o*h,f),p.frequency.linearRampToValueAtTime(a*h,f+l);let y=n.createOscillator(),m=n.createGain();y.frequency.value=18,m.gain.value=16,y.connect(m),m.connect(p.frequency),y.start(f),y.stop(f+l);let d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=480,g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(u,f+.08),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(d),d.connect(g),g.connect(n.destination)}else if(r==="creak"){p.type="sawtooth",p.frequency.setValueAtTime(o*h,f),p.frequency.linearRampToValueAtTime(a*h,f+l);let y=n.createBiquadFilter();y.type="bandpass",y.frequency.value=1100,y.Q.value=6,g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(u*.5,f+l*.2),g.gain.linearRampToValueAtTime(1e-4,f+l),p.connect(y),y.connect(g),g.connect(n.destination)}else p.type="sine",p.frequency.setValueAtTime(o*h,f),p.frequency.linearRampToValueAtTime(a*h||o,f+l),g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(u,f+Math.min(.05,l*.3)),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(g),g.connect(n.destination);p.start(f),p.stop(f+l+.05)}catch{}}uiBeep(e=880,t=.08,n=.15){if(!this.unlocked)return;let i=Math.max(.05,Math.min(1,n*5.5));e<=300?this.play("ui_click",{volume:i*.85,rate:.72}):e<1200?this.play("ui_beep",{volume:i,rate:Math.max(.7,Math.min(1.35,e/880))}):this.play("ui_beep",{volume:i*.9,rate:Math.min(1.6,e/1100)})}update(e){for(let t of this.loops)t.update(e);if(this.train&&this.train.on){let t=this.train;if(t.src||this._beginTrain(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*6),t.curRate+=(t.targetRate-t.curRate)*Math.min(1,e*6);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}try{t.src.playbackRate.value=er(t.curRate,.55,2.2)}catch{}}if(t.phase+=e*(1.1+4.4*t.level),t.phase>=1){t.phase-=1;let n=(.12+.42*t.level)*(.85+Math.random()*.3);t.level>.03&&this._railClack(n),t.level>.25&&setTimeout(()=>{this._railClack(n*.7)},78)}}if(this.flickerBed){let t=this.flickerBed;if(t.src||this._beginFlickerBed(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*14);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.flickerBed=null}}if(this.clockTick){let t=this.clockTick;if(t.src||this._beginClockTick(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*8);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.clockTick=null}}if(this.wind){let t=this.wind;if(t.src||this._beginWind(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*2.5);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.wind=null}}}};var rd=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,N_=`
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
`,B_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tComp;
void main() {
  gl_FragColor = vec4(texture2D(tComp, vUv).rgb, 1.0);
}
`,Ma=class{constructor(e,t={}){this.renderer=e,this.minShort=t.minShort||720,this.maxLong=t.maxLong||1560,this.taps=t.taps||6,this.lowW=4,this.lowH=4,this.sceneRT=new dn(4,4,{minFilter:At,magFilter:At,type:Kn,format:mn,depthBuffer:!0,stencilBuffer:!1}),this.compRT=[new dn(4,4,{minFilter:At,magFilter:At,depthBuffer:!1}),new dn(4,4,{minFilter:At,magFilter:At,depthBuffer:!1})],this.cur=0,this.uniforms={tScene:{value:this.sceneRT.texture},tHist:{value:this.compRT[1].texture},uRes:{value:new xe(4,4)},uTime:{value:0},uChroma:{value:0},uChromaBase:{value:65e-5},uBlur:{value:new xe(0,0)},uRadial:{value:0},uTrail:{value:0},uDanger:{value:0},uChase:{value:0},uHeart:{value:0},uExhaust:{value:0},uFlash:{value:0},uBuff:{value:0},uGlitch:{value:0},uWhite:{value:0},uBlack:{value:0},uPower:{value:0},uExposure:{value:1},uTaps:{value:this.taps}},this.quadGeo=new Pe(2,2),this.compMat=new _n({vertexShader:rd,fragmentShader:N_,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.blitMat=new _n({vertexShader:rd,fragmentShader:B_,uniforms:{tComp:{value:null}},depthTest:!1,depthWrite:!1}),this.quadMesh=new z(this.quadGeo,this.compMat),this.quadMesh.frustumCulled=!1,this.quadScene=new Xs,this.quadScene.add(this.quadMesh),this.quadCam=new Vs}setSize(e,t){let n=Math.max(1,e),i=Math.max(1,t),r=n/i,o,a;r>=1?(a=this.minShort,o=Math.round(a*r)):(o=this.minShort,a=Math.round(o/r));let l=Math.max(o,a);if(l>this.maxLong){let c=this.maxLong/l;o=Math.round(o*c),a=Math.round(a*c)}o=Math.max(16,o),a=Math.max(16,a),this.lowW=o,this.lowH=a,this.sceneRT.setSize(o,a),this.compRT[0].setSize(o,a),this.compRT[1].setSize(o,a),this.uniforms.uRes.value.set(o,a),this.renderer.setSize(n,i,!1)}getSize(){return{w:this.lowW,h:this.lowH}}render(e,t,n){let i=this.renderer;i.setRenderTarget(this.sceneRT),i.clear(),i.render(e,t);let r=1-this.cur,o=this.uniforms;o.tHist.value=this.compRT[this.cur].texture,o.uTime.value=n.time,o.uChroma.value=n.chroma,o.uBlur.value.set(n.blurX,n.blurY),o.uRadial.value=n.radial,o.uTrail.value=n.trail,o.uDanger.value=n.danger||0,o.uChase.value=n.chase||0,o.uHeart.value=n.heart||0,o.uExhaust.value=n.exhaust,o.uFlash.value=n.flash,o.uBuff.value=n.buff,o.uGlitch.value=n.glitch,o.uWhite.value=n.white,o.uBlack.value=n.black,o.uPower.value=n.power,o.uExposure.value=n.exposure,o.uTaps.value=this.taps,this.quadMesh.material=this.compMat,i.setRenderTarget(this.compRT[r]),i.render(this.quadScene,this.quadCam),this.blitMat.uniforms.tComp.value=this.compRT[r].texture,this.quadMesh.material=this.blitMat,i.setRenderTarget(null),i.render(this.quadScene,this.quadCam),this.cur=r}resetHistory(){let e=this.renderer,t=e.getRenderTarget();for(let n of this.compRT)e.setRenderTarget(n),e.setClearColor(0,1),e.clear();e.setRenderTarget(t)}};var tr=class s extends z{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ht;let n=this,i=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Vn,h=new D,f=new D,p=new D,g=new qe,y=new D(0,0,-1),m=new yt,d=new D,x=new D,_=new yt,T=new qe,A=this.camera,M=new dn(r,o,{samples:c,type:Qi}),S=new _n({name:l.name!==void 0?l.name:"unspecified",uniforms:Ks.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=M.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=T,this.material=S,this.onBeforeRender=function(B,E,R){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(R.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),d.subVectors(f,p),d.dot(h)>0)return;d.reflect(h).negate(),d.add(f),g.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(p),x.subVectors(f,y),x.reflect(h).negate(),x.add(f),A.position.copy(d),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(x),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(A.projectionMatrix),T.multiply(A.matrixWorldInverse),T.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let H=A.projectionMatrix;_.x=(Math.sign(m.x)+H.elements[8])/H.elements[0],_.y=(Math.sign(m.y)+H.elements[9])/H.elements[5],_.z=-1,_.w=(1+H.elements[10])/H.elements[14],m.multiplyScalar(2/m.dot(_)),H.elements[2]=m.x,H.elements[6]=m.y,H.elements[10]=m.z+1-a,H.elements[14]=m.w,n.visible=!1;let Y=B.getRenderTarget(),se=B.xr.enabled,P=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(M),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(E,A),B.xr.enabled=se,B.shadowMap.autoUpdate=P,B.setRenderTarget(Y);let I=R.viewport;I!==void 0&&B.state.viewport(I),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};tr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Oi=typeof window<"u"&&typeof navigator<"u"&&(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0);function Mn(s,e,t){let n=new qe,i=new pn,r=new Ri,o=new D,a=new D,l=e.map(h=>{let f=h.geo;return r.set(h.rx||0,h.ry||0,h.rz||0),i.setFromEuler(r),o.set(h.x||0,h.y||0,h.z||0),a.set(h.sx||1,h.sy||1,h.sz||1),n.compose(o,i,a),f.applyMatrix4(n),f}),c=l.length===1?l[0]:Wr(l,!1);if(l.length>1)for(let h of l)h.dispose();let u=new z(c,t);return s.add(u),u}function O_(s,e,t){let n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return s}function mt(s,e,t=1,n=1){let i=new Pe(s,e);return O_(i,s/t,e/n)}function Rn(s,e,t,n=1){let i=new $(s,e,t),r=i.attributes.uv,o=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]];for(let a=0;a<6;a++){let[l,c]=o[a];for(let u=0;u<4;u++){let h=a*4+u;r.setXY(h,r.getX(h)*l/n,r.getY(h)*c/n)}}return i}function Nt(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Dn(n);r.colorSpace=lt,r.anisotropy=4;let o=a=>(a&a-1)===0;return(!o(s)||!o(e))&&(r.generateMipmaps=!1,r.minFilter=At),r}var ht='"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';function ld(s){let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function od(s,e){let t=e==="green",n=t?"#3dff8a":"#ff3b30",i=t?"#04140b":"#1c0505";return Nt(512,160,(r,o,a)=>{r.fillStyle=i,r.fillRect(0,0,o,a),r.fillStyle=n,r.fillRect(0,0,o,10),r.fillRect(0,a-10,o,10),r.beginPath(),r.arc(84,80,52,0,6.3),r.fillStyle=n,r.fill(),r.fillStyle=i,r.font=`900 66px ${ht}`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(s),84,84),r.fillStyle=n,r.textAlign="left",r.font=`900 50px ${ht}`,r.fillText(e==="red"?"\u51FA\u53E3 \u5C01\u9396":"\u51FA\u53E3  EXIT",158,56),r.fillStyle="#ffffff",r.font=`700 42px ${ht}`,r.fillText(e==="red"?`${s}\uBC88 \uCD9C\uAD6C \uBD09\uC1C4`:`${s}\uBC88 \uCD9C\uAD6C`,158,112)})}function H_(){return Nt(1024,220,(s,e,t)=>{s.fillStyle="#0c1630",s.fillRect(0,0,e,t),s.fillStyle="#1fa85c",s.fillRect(0,t-44,e,22),s.fillStyle="#ffd54a",s.fillRect(0,t-22,e,8),s.fillStyle="#ffffff",s.textAlign="left",s.textBaseline="middle",s.font=`900 78px ${ht}`,s.fillText("\uC544\uC624\uBC14\uC5ED",48,86),s.font=`700 44px ${ht}`,s.fillStyle="#dfe8ff",s.fillText("\u9752\u8449\u99C5  AOBA STATION",420,78),s.font=`600 32px ${ht}`,s.fillStyle="#9fb4d8",s.fillText("M-12  \xB7  SUBWAY LINE",48,152)})}function F_(s,e){return Nt(1024,150,(t,n,i)=>{t.fillStyle="#101418",t.fillRect(0,0,n,i),t.strokeStyle="#2c343c",t.lineWidth=6,t.strokeRect(3,3,n-6,i-6),t.fillStyle="#f5f5f0",t.textAlign="center",t.textBaseline="middle",t.font=`800 54px ${ht}`,t.fillText(s,n/2,56),t.fillStyle="#a9c7e8",t.font=`600 34px ${ht}`,t.fillText(e,n/2,112)})}function k_(){return Nt(256,256,(s,e)=>{s.clearRect(0,0,e,e),s.beginPath(),s.arc(128,128,120,0,6.3),s.fillStyle="#e9e7df",s.fill(),s.lineWidth=10,s.strokeStyle="#15181c",s.stroke(),s.fillStyle="#15181c";for(let n=0;n<12;n++){let i=n/12*Math.PI*2;s.beginPath(),s.arc(128+Math.sin(i)*98,128-Math.cos(i)*98,n%3===0?8:4,0,6.3),s.fill()}let t=(n,i,r)=>{s.save(),s.translate(128,128),s.rotate(n),s.beginPath(),s.moveTo(0,14),s.lineTo(0,-i),s.lineWidth=r,s.lineCap="round",s.strokeStyle="#15181c",s.stroke(),s.restore()};t(.28/12*Math.PI*2,58,10),t(17/60*Math.PI*2,88,6),s.beginPath(),s.arc(128,128,9,0,6.3),s.fillStyle="#b32020",s.fill()})}function cd(s){return Nt(128,128,(e,t)=>{let n=e.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,s),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)})}function ih(){let s=Nt(256,64,(e,t,n)=>{e.fillStyle="#16140c",e.fillRect(0,0,t,n),e.fillStyle="#d9b21c";for(let i=-64;i<t+64;i+=48)e.beginPath(),e.moveTo(i,n),e.lineTo(i+24,n),e.lineTo(i+24+32,0),e.lineTo(i+32,0),e.closePath(),e.fill();for(let i=0;i<160;i++)e.fillStyle=`rgba(10,10,8,${.15+Math.random()*.35})`,e.fillRect(Math.random()*t,Math.random()*n,2+Math.random()*6,1+Math.random()*3)});return s.wrapS=s.wrapT=yn,s}function hd(){let s=ld(20040817),e=Nt(1024,256,(t,n,i)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#070a0f"),r.addColorStop(.5,"#10161d"),r.addColorStop(1,"#05070a"),t.fillStyle=r,t.fillRect(0,0,n,i);for(let l=0;l<4;l++){let c=l*256+52,u=t.createLinearGradient(c-40,0,c+70,0);u.addColorStop(0,"rgba(60,68,78,0)"),u.addColorStop(.5,"rgba(105,116,128,0.55)"),u.addColorStop(1,"rgba(30,36,44,0)"),t.fillStyle=u,t.fillRect(c-40,0,110,i),t.fillStyle="rgba(170,184,196,0.28)",t.fillRect(c+4,20,4,i-40)}for(let l=0;l<5;l++)t.fillStyle=`rgba(${70+l*16},${78+l*16},${86+l*16},0.65)`,t.fillRect(0,14+l*8,n,2+l%2);for(let l=0;l<90;l++){let c=24+s()*(i-60),u=90+s()*260,h=s()*n,f=.04+s()*.12,p=t.createLinearGradient(h,0,h+u,0);p.addColorStop(0,"rgba(190,205,220,0)"),p.addColorStop(.7,`rgba(190,205,220,${f})`),p.addColorStop(1,"rgba(190,205,220,0)"),t.fillStyle=p,t.fillRect(h,c,u,1+s()*2)}let o=(l,c,u,h,f,p)=>{for(let g of[0,-n,n]){let y=t.createLinearGradient(l+g-u,0,l+g+u*.35,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.78,f.replace("A",String(p))),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.fillRect(l+g-u,c,u*1.35,h);let m=t.createRadialGradient(l+g,c+h/2,1,l+g,c+h/2,h*5);m.addColorStop(0,f.replace("A",String(p))),m.addColorStop(.4,f.replace("A",String(p*.45))),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.fillRect(l+g-h*5,c+h/2-h*5,h*10,h*10)}};for(let l=0;l<9;l++)o(Math.floor(s()*n),20+s()*56,110+s()*150,7+s()*8,s()>.35?"rgba(205,224,242,A)":"rgba(255,214,150,A)",.95);for(let l=0;l<4;l++)o(Math.floor(s()*n),150+s()*44,70+s()*80,8,"rgba(255,186,120,A)",.55);o(420,68,130,12,"rgba(255,70,50,A)",1);let a=t.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(150,160,170,0.08)"),a.addColorStop(.5,"rgba(205,216,228,0.6)"),a.addColorStop(1,"rgba(150,160,170,0.08)"),t.fillStyle=a,t.fillRect(0,220,n,3),t.fillStyle="rgba(140,150,162,0.28)",t.fillRect(0,238,n,4)});return e.wrapS=yn,e.wrapT=fn,e}var sh=[{name:"COLA",c1:"#c81f1f",c2:"#f4f4f0",fg:"#ffffff"},{name:"METRIC",c1:"#e9e4d2",c2:"#b32020",fg:"#1c1c1c"},{name:"\u7DD1\u8336",c1:"#2f7a3c",c2:"#d6e9b8",fg:"#f4f4e6"},{name:"COFFEE",c1:"#2a1a12",c2:"#c9a15a",fg:"#f4e2b8"},{name:"AQUA",c1:"#1f6fc8",c2:"#d9f0ff",fg:"#ffffff"},{name:"ENERGY",c1:"#c8b21c",c2:"#191919",fg:"#ffffff"},{name:"ORANGE",c1:"#e07a1a",c2:"#ffe7b8",fg:"#ffffff"},{name:"CIDER",c1:"#1f9a8a",c2:"#eaf6f0",fg:"#ffffff"}];function ud(s){let e=sh[s%sh.length];return Nt(128,128,(t,n,i)=>{t.fillStyle=e.c1,t.fillRect(0,0,n,i),t.fillStyle=e.c2,t.fillRect(0,14,n,12),t.fillRect(0,i-22,n,10),t.fillStyle="#c4c8cc",t.fillRect(0,0,n,12),t.fillRect(0,i-12,n,12),t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,11,n,2),t.fillRect(0,i-14,n,2),t.fillStyle=e.c1,t.fillRect(n*.42,18,n*.16,i-40),t.fillStyle=e.fg,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${e.name.length>5?19:25}px ${ht}`,t.save(),t.translate(n/2,i/2),t.rotate(-Math.PI/2),t.fillText(e.name,0,0),t.restore(),t.fillStyle="rgba(255,255,255,0.22)",t.fillRect(10,12,9,i-24),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(n-16,12,16,i-24)})}function z_(){let s=ld(1200);return Nt(1024,512,(e,t,n)=>{e.fillStyle="#eceae2",e.fillRect(0,0,t,n),e.fillStyle="#0f1a2c",e.fillRect(0,0,t,84),e.fillStyle="#ffffff",e.font=`900 40px ${ht}`,e.textAlign="left",e.textBaseline="middle",e.fillText("\uB178\uC120\uB3C4  ROUTE MAP",28,44),e.font=`700 22px ${ht}`,e.fillStyle="#9fc0e8",e.fillText("\uC544\uC624\uBC14 \uC2DC\uC601 \uC9C0\uD558\uCCA0  \xB7  AOBA MUNICIPAL SUBWAY",400,46);let i=[{col:"#1f9a5c",pts:[[70,150],[250,150],[330,230],[560,230],[650,310],[940,310]]},{col:"#c83030",pts:[[90,400],[220,400],[300,320],[520,320],[600,230],[860,230],[940,150]]},{col:"#2860c8",pts:[[88,250],[330,250],[420,170],[700,170],[780,250],[950,250]]},{col:"#d3901c",pts:[[160,460],[330,460],[420,370],[640,370],[720,430],[930,430]]}];for(let r of i){e.strokeStyle=r.col,e.lineWidth=9,e.lineJoin="round",e.lineCap="round",e.beginPath(),r.pts.forEach(([o,a],l)=>l?e.lineTo(o,a):e.moveTo(o,a)),e.stroke();for(let[o,a]of r.pts)e.fillStyle="#ffffff",e.beginPath(),e.arc(o,a,9,0,6.3),e.fill(),e.strokeStyle=r.col,e.lineWidth=4,e.stroke(),e.fillStyle="#1b1b1b",e.font=`600 15px ${ht}`,e.textAlign="center",e.fillText(["\uC544\uC624\uBC14","\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uBBF8\uB098\uBBF8","\uCD94\uC624"][Math.floor(s()*8)],o,a-18)}e.fillStyle="#c83030",e.beginPath(),e.arc(560,230,17,0,6.3),e.fill(),e.fillStyle="#191919",e.font=`900 24px ${ht}`,e.textAlign="left",e.fillText("\u2190 \uD604\uC7AC \uC704\uCE58  \uC544\uC624\uBC14\uC5ED (Aoba)",590,262),e.strokeStyle="#b9b6ac",e.lineWidth=3,e.strokeRect(8,8,t-16,n-16)})}function G_(s){let e=["\u304D\u3063\u3077 \u5238\u58F2\u6A5F","\u5B9A\u671F\u5238 \u3046\u308A\u3070","\u30C1\u30E3\u30FC\u30B8 Charges"];return Nt(256,384,(t,n,i)=>{t.fillStyle=s===1?"#1c2b48":"#1a2a3a",t.fillRect(0,0,n,i),t.fillStyle="#0b1622",t.fillRect(18,20,n-36,150),t.fillStyle="#79c8e8",t.font=`800 20px ${ht}`,t.textAlign="center",t.textBaseline="top",t.fillText(e[s],n/2,30);for(let r=0;r<4;r++)t.strokeStyle=["#3dff8a","#ff8a5a","#5aa8ff","#ffd24a"][r],t.lineWidth=3,t.beginPath(),t.moveTo(32,78+r*18),t.lineTo(n-32,64+r*22),t.stroke();t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(18,20,n-36,60);for(let r=0;r<3;r++)for(let o=0;o<3;o++)t.fillStyle="#26405c",t.fillRect(20+o*76,188+r*44,64,34),t.fillStyle="#cfe3f2",t.font="700 16px Consolas,monospace",t.textAlign="center",t.fillText(["\xA5130","\xA5210","\xA5320","\xA5160","\xA5260","\xA5380","\xA5200","\xA5300","\xA5450"][r*3+o],52+o*76,198+r*44);t.fillStyle="#0a0f16",t.fillRect(26,336,86,26),t.fillStyle="#ff9a4a",t.font="700 16px Consolas,monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("\xA5 000",69,350),t.fillStyle="#9aa3ad",t.fillRect(178,330,48,8),t.fillStyle="#111",t.fillRect(180,340,44,4),t.strokeStyle="rgba(180,220,240,0.35)",t.lineWidth=2,t.strokeRect(6,6,n-12,i-12)})}function V_(s,e,t){return Nt(512,128,(n,i,r)=>{n.fillStyle="#15171a",n.fillRect(0,0,i,r),n.strokeStyle=t||"#6b7a84",n.lineWidth=5,n.strokeRect(4,4,i-8,r-8),n.fillStyle="#e8e6de",n.font=`900 50px ${ht}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,46),n.fillStyle=t||"#9fb0ba",n.font=`600 26px ${ht}`,n.fillText(e,i/2,98)})}function W_(){return Nt(512,256,(s,e,t)=>{s.clearRect(0,0,e,t),s.strokeStyle="rgba(228,226,214,0.72)",s.lineWidth=5,s.lineCap="round",s.lineJoin="round",s.font=`900 92px ${ht}`,s.fillStyle="rgba(228,226,214,0.72)",s.save(),s.translate(52,130),s.rotate(-.1),s.fillText("\u5E30\u308C",0,0),s.restore(),s.font=`900 52px ${ht}`,s.save(),s.translate(232,196),s.rotate(-.06),s.fillText("HELP ME",0,0),s.restore(),s.beginPath(),s.moveTo(390,66),s.lineTo(462,96),s.lineTo(394,122),s.stroke();for(let n=0;n<5;n++)s.beginPath(),s.moveTo(60+n*24,188),s.lineTo(70+n*24,232),s.stroke();s.beginPath(),s.moveTo(46,218),s.lineTo(190,198),s.stroke(),s.fillStyle="rgba(140,20,16,0.35)";for(let n=0;n<7;n++)s.fillRect(250+n*16,128+n*9,6,70-n*7)})}function X_(){return Nt(256,384,(s,e,t)=>{s.fillStyle="#d8b21c",s.fillRect(0,0,e,t),s.fillStyle="#17150d",s.fillRect(0,0,e,62),s.fillStyle="#d8b21c",s.font=`900 32px ${ht}`,s.textAlign="center",s.textBaseline="middle",s.fillText("CAUTION",e/2,32),s.strokeStyle="#17150d",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.arc(140,122,17,0,6.3),s.fillStyle="#17150d",s.fill(),s.beginPath(),s.moveTo(134,146),s.lineTo(112,208),s.lineTo(150,236),s.stroke(),s.beginPath(),s.moveTo(130,164),s.lineTo(182,168),s.moveTo(126,176),s.lineTo(78,196),s.stroke(),s.beginPath(),s.moveTo(112,210),s.lineTo(72,252),s.stroke(),s.fillStyle="#17150d",s.font=`900 44px ${ht}`,s.fillText("\u8DB3\u5143\u6CE8\u610F",e/2,302),s.font=`700 22px ${ht}`,s.fillText("WET FLOOR \xB7 \uBBF8\uB044\uB7FC \uC8FC\uC758",e/2,344)})}function Y_(){return Nt(512,384,(s,e,t)=>{s.fillStyle="#e9e7df",s.fillRect(0,0,e,t),s.fillStyle="#172230",s.fillRect(0,0,e,60),s.fillStyle="#ffffff",s.font=`800 26px ${ht}`,s.textAlign="left",s.textBaseline="middle",s.fillText("\u6642\u523B\u8868  TIMETABLE \xB7 \uC544\uC624\uBC14\uC5ED",18,31),s.fillStyle="#1f9a5c",s.fillRect(0,60,e,6);let n=["17","18","19","20","21","22","23","00"];for(let i=0;i<n.length;i++){let r=92+i*32;s.fillStyle=i===7?"#a02a22":"#333a42",s.font="700 20px monospace",s.textAlign="left",s.fillText(n[i],20,r),s.fillStyle=i===7?"#a02a22":"#3c444c",s.font="600 17px monospace",s.fillText(i===7?"17":["06 19 31 44 52","04 18 29 41 55","03 17 28 39 51","05 20 34 47 58","06 21 36 49 57","02 16 30 45 54","01 15 28 43 56"][i],70,r),s.fillStyle="rgba(60,70,80,0.25)",s.fillRect(16,r+17,e-32,1)}s.fillStyle="#a02a22",s.font=`800 19px ${ht}`,s.textAlign="left",s.fillText("\u203B 00:17 \uCD5C\uC885 \uC5F4\uCC28 \u2014 \uC774\uD6C4 \uC6B4\uD589 \uC5C6\uC74C",18,t-22)})}var Ea={name:"WetFloorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uTileUv:{value:new xe(25,28/2.4)}},vertexShader:`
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
    }`},Ta={name:"DirtyMirrorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`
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
    }`};function fd(s,e,t){let n={colliders:[],lamps:[],vending:[],exits:[],waypoints:[],graph:[],phoneBooths:[],gatedLights:[],restroom:{minX:-29.9,maxX:-21.2,minZ:30.2,maxZ:43},mirror:null,wetFloor:null,tunnel:null,trainDoor:null,doorCollider:null,stationSignMat:null,proxy:null,monitorMats:[],exitPortalMats:[]},i=(m,d,x,_,T,A,M)=>{let S={minX:m,maxX:d,minY:x,maxY:_,minZ:T,maxZ:A,enabled:!0,tag:M||""};return n.colliders.push(S),S},r=(m,d={})=>new pe({map:e.tex[m].diff,normalMap:e.tex[m].nor,roughnessMap:e.tex[m].rough,color:d.color!==void 0?d.color:16777215,roughness:d.roughness!==void 0?d.roughness:1,metalness:d.metalness!==void 0?d.metalness:.04,normalScale:new xe(d.normalScale||1,d.normalScale||1),side:d.side!==void 0?d.side:wn}),o={floorConcourse:r("concourse_floor",{color:12171442,roughness:.9}),floorPlatform:r("platform_wall",{color:10263446,roughness:.62,metalness:.18,normalScale:1.2}),wallWhite:r("wall_white_tiles",{color:13223614,roughness:.72}),wallWainscot:r("restroom_tiles",{color:5133660,roughness:.55,metalness:.1}),restroomTile:r("restroom_tiles",{color:10133668,roughness:.6}),tactile:r("tactile_tiles",{color:15909430,roughness:.8}),ceiling:r("ceiling",{color:9407880,roughness:1}),ceilingDark:r("ceiling",{color:4869198,roughness:1}),concrete:r("concrete_wall",{color:9079172,roughness:1}),concreteDark:r("concrete_wall",{color:4145216,roughness:1}),metal:r("metal_plate",{color:10660013,roughness:.5,metalness:.78}),metalDark:r("metal_plate",{color:3356733,roughness:.5,metalness:.72}),metalGreen:r("metal_plate",{color:2917472,roughness:.5,metalness:.55}),rust:r("rust_metal",{color:9337446,roughness:.95,metalness:.3}),rustDark:r("rust_metal",{color:5523002,roughness:.95,metalness:.3}),shutter:r("shutter",{color:9212566,roughness:.55,metalness:.55}),shutterRust:r("shutter",{color:8019016,roughness:.8,metalness:.35}),seat:r("seat_fabric",{color:3115618,roughness:.92,metalness:0}),seatRed:r("seat_fabric",{color:9058874,roughness:.92,metalness:0}),trainBody:r("metal_plate",{color:13094354,roughness:.36,metalness:.68}),trainFloor:new pe({color:2303787,roughness:.45,metalness:.25}),trainCeil:new pe({color:13356496,roughness:.7,metalness:.05}),trainPanel:new pe({color:10133155,roughness:.55,metalness:.15}),dark:new pe({color:395016,roughness:1}),glass:new pe({color:11064028,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:Ft,depthWrite:!1}),trainGlass:new pe({color:793126,roughness:.15,metalness:.5,emissive:660768,emissiveIntensity:.6}),white:new pe({color:14474712,roughness:.45,metalness:.05}),yellowLine:new pe({color:14199068,roughness:.8}),ceramic:new pe({color:15000802,roughness:.2,metalness:.02}),redPaint:new pe({color:10691102,roughness:.55,metalness:.2}),frame:new pe({color:1579807,roughness:.5,metalness:.55}),greenPaint:new pe({color:2055750,roughness:.55,metalness:.3}),puddle:new pe({color:329482,roughness:.05,metalness:.9,transparent:!0,opacity:.55})},a=(m,d,x,_,T,A=0,M=0,S=0,B=s)=>{let E=new z(m,d);return E.position.set(x,_,T),E.rotation.set(A,M,S),B.add(E),E},l=m=>new ct({map:m,toneMapped:!1,side:Ft});a(mt(64,8,2,2),o.floorPlatform,0,0,4,-Math.PI/2),a(mt(64,.7,.7,.7),o.tactile,0,.013,.85,-Math.PI/2),a(mt(64,.14,.14,.14),o.yellowLine,0,.016,.3,-Math.PI/2);for(let[m,d,x,_,T]of[[-12.5,3.3,2.6,1.4,.3],[6.5,5.2,3.2,1.6,-.2],[18.5,2.9,2.2,1.2,.1],[-24,5.4,2,1.1,-.4]])a(new Pi(1,20),o.puddle,m,.018,d,-Math.PI/2,0,T).scale.set(x/2,_/2,1);a(mt(64,8,2.4,2.4),o.ceiling,0,5,4,Math.PI/2),Mn(s,(()=>{let m=[];for(let d=-30;d<=30;d+=6)m.push({geo:new $(.28,.34,8),x:d,y:4.8,z:4});return m})(),o.concreteDark);for(let[m,d,x,_]of[[7.25,4.84,.075,o.rust],[6.85,4.86,.05,o.metalDark],[6.5,4.84,.11,o.rustDark],[2.2,4.86,.05,o.metalDark]])a(new We(x,x,63,10),_,0,d,m,0,0,Math.PI/2);Mn(s,(()=>{let m=[];for(let d=-28;d<=28;d+=4)m.push({geo:new $(.06,.24,.24),x:d,y:4.9,z:7.25}),m.push({geo:new $(.06,.3,.3),x:d,y:4.9,z:6.5});return m})(),o.metalDark);let c=[[-32,-27.5],[-20,20],[27.5,32]];for(let[m,d]of c){let x=d-m,_=(m+d)/2;a(mt(x,5,2.2,2.2),o.wallWhite,_,2.5,7.94,0,Math.PI),a(mt(x,1.05,1.6,1.05),o.wallWainscot,_,.53,7.92,0,Math.PI),a(new $(x,.06,.05),o.metalDark,_,1.07,7.91),i(m,d,0,5,7.76,8.2)}a(mt(8,5,2.4,2.4),o.concrete,-31.94,2.5,4,0,Math.PI/2),a(mt(8,5,2.4,2.4),o.concrete,31.94,2.5,4,0,-Math.PI/2),i(-32.4,-31.9,0,5,0,8),i(31.9,32.4,0,5,0,8),i(-32,-14.5,0,5,-.6,-.05,"edge"),i(14.5,32,0,5,-.6,-.05,"edge"),a(mt(64,4.6,2.4,2.4),o.concreteDark,0,-1.15,-2.25,-Math.PI/2),a(mt(64,4.6,2.4,2.4),o.dark,0,5,-2.25,Math.PI/2),a(mt(64,6.2,2.8,2.8),o.concreteDark,0,1.9,-4.5,0,0);for(let m of[-1.05,-2.35])a(new $(64,.14,.1),o.metalDark,0,-.86,m);for(let m=0;m<32;m++)a(new $(3.2,.1,.24),o.concreteDark,-31+m*2,-1.06,-1.7);t?Z_(s,o,e,n,t,a,i,mt,Rn,l):$_(s,o,e,n,a,i,mt,Rn,l),ad(s,o,n,a,i,mt,Rn,-23.75),ad(s,o,n,a,i,mt,Rn,23.75),a(mt(60,28,2.4,2.4),o.floorConcourse,0,4.985,30,-Math.PI/2),q_(s,e,n);let u=a(mt(60,28,2.4,2.4),new pe({map:e.tex.concourse_floor.diff,normalMap:e.tex.concourse_floor.nor,roughnessMap:e.tex.concourse_floor.rough,color:9607328,roughness:.42,metalness:.3,transparent:!0,opacity:.6,depthWrite:!1}),0,5.012,30,-Math.PI/2);u.renderOrder=1,a(mt(60,28,2.4,2.4),o.ceilingDark,0,10.2,30,Math.PI/2),a(mt(7.6,8,2.4,2.4),o.ceilingDark,-23.75,10.2,12,Math.PI/2),a(mt(7.6,8,2.4,2.4),o.ceilingDark,23.75,10.2,12,Math.PI/2),Mn(s,[...[-24,-12,0,12,24].map(m=>({geo:new $(.35,.4,28),x:m,y:10,z:30})),...[20,29,38].map(m=>({geo:new $(60,.32,.35),x:0,y:10.02,z:m}))],o.concreteDark);for(let[m,d]of[[-30,-27.5],[-20,20],[27.5,30]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,_,7.6,16.06),a(mt(x,1.25,1.6,1.25),o.wallWainscot,_,5.62,16.04),a(new $(x,.07,.06),o.metalDark,_,6.26,16.02),i(m,d,5,10.2,15.8,16.25)}for(let[m,d]of[[-30,-15],[-11,-2],[2,11],[15,30]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,_,7.6,43.94,0,Math.PI),a(mt(x,1.25,1.6,1.25),o.wallWainscot,_,5.62,43.92,0,Math.PI),a(new $(x,.07,.06),o.metalDark,_,6.26,43.9),i(m,d,5,10.2,43.75,44.2)}for(let[m,d]of[[16,22],[26,44]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,-29.94,7.6,_,0,Math.PI/2),a(mt(x,1.25,1.6,1.25),o.wallWainscot,-29.92,5.62,_,0,Math.PI/2),a(new $(.06,.07,x),o.metalDark,-29.9,6.26,_),i(-30.2,-29.75,5,10.2,m,d)}for(let[m,d]of[[16,32],[36,44]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,29.94,7.6,_,0,-Math.PI/2),a(mt(x,1.25,1.6,1.25),o.wallWainscot,29.92,5.62,_,0,-Math.PI/2),a(new $(.06,.07,x),o.metalDark,29.9,6.26,_),i(29.75,30.2,5,10.2,m,d)}let h=(m,d,x,_)=>a(new We(x,x,59.4,10),_,0,d,m,0,0,Math.PI/2);h(16.55,9.8,.085,o.rust),h(16.95,9.86,.055,o.metalDark),h(17.35,9.84,.05,o.metal),h(17.75,9.82,.12,o.rustDark),h(43.4,9.8,.09,o.rustDark),h(42.95,9.86,.055,o.metal),h(42.55,9.84,.045,o.redPaint);let f=(m,d,x,_)=>a(new We(x,x,27.4,10),_,m,d,30,Math.PI/2,0,0);f(-28.9,9.84,.07,o.rust),f(28.9,9.84,.07,o.rust),f(-6.1,9.88,.05,o.metalDark),f(6.1,9.88,.05,o.metalDark);{let m=[];for(let d=-27;d<=27;d+=4.5)m.push({geo:new $(.07,.3,.7),x:d,y:9.9,z:17.15}),m.push({geo:new $(.07,.3,.55),x:d,y:9.9,z:42.95}),m.push({geo:new We(.14,.14,.07,10),x:d+1.7,y:9.82,z:17.75,rz:Math.PI/2}),m.push({geo:new $(.04,.34,.04),x:Math.max(-28,Math.min(28,Math.round(d/7)*7)),y:9.86,z:29.2});Mn(s,m,o.metalDark)}a(new $(59,.06,.36),o.metalDark,0,9.72,29.2);let p=new pe({map:ih(),roughness:.7,metalness:.15});for(let m of[-18,-11.5,11.5,18])for(let d of[24,35])a(Rn(.9,5.2,.9,1.7),o.wallWhite,m,7.6,d),a(new $(.94,.72,.94),p,m,5.52,d),a(Rn(1.04,1,1.04,1.6),o.wallWainscot,m,6.38,d),a(Rn(1.08,.26,1.08,1),o.metalDark,m,5.13,d),a(Rn(1.08,.24,1.08,1),o.metalDark,m,10.02,d),a(Rn(.94,.22,.94,1),o.metalDark,m,8.2,d),i(m-.5,m+.5,5,10.2,d-.5,d+.5);K_(s,o,e,n,a,i,mt,Rn,l,W_);let g=[{id:1,axis:"x",dir:-1,c:24,guard:{x:-32.6,z:24,yaw:Math.PI/2}},{id:2,axis:"z",dir:1,c:-13,guard:{x:-13,z:46,yaw:Math.PI}},{id:3,axis:"z",dir:1,c:0,guard:{x:0,z:46,yaw:Math.PI}},{id:4,axis:"z",dir:1,c:13,guard:{x:13,z:46,yaw:Math.PI}},{id:5,axis:"x",dir:1,c:34,guard:{x:32.6,z:34,yaw:-Math.PI/2}}];for(let m of g)n.exits.push(j_(s,o,n,m,a,i,mt,Rn,l));let y=[{x:-11.2,y:0,z:7.58,ry:Math.PI,variant:"red"},{x:9.6,y:0,z:7.58,ry:Math.PI,variant:"blue"},{x:-15,y:5,z:16.4,ry:0,variant:"blue"},{x:14,y:5,z:16.4,ry:0,variant:"red"},{x:29.58,y:5,z:24,ry:-Math.PI/2,variant:"red"}];for(let m of y)n.vending.push(e1(s,o,e,m,a,i,Rn,cd,ud));return t1(s,o,n,a),n1(s,o,e,n,a,i,mt,Rn,l,{stationSignTex:H_,dirSignTex:F_,clockTex:k_,hazardTex:ih,routeMapTex:z_,ticketFrontTex:G_,shutterSignTex:V_,wetFloorSignTex:X_,timetableTex:Y_}),i1(s,n),s1(n),n}function q_(s,e,t){let n=new Pe(60,28),i={name:Ea.name,uniforms:Ks.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader},r=new tr(n,{clipBias:.004,textureWidth:Oi?256:384,textureHeight:Oi?144:216,color:16777215,shader:i,multisample:0});r.visible=!1,r.material.uniforms.color.value.set(14673646),r.rotation.x=-Math.PI/2,r.position.set(0,5,30),r.renderOrder=0,s.add(r),t.wetFloor=r,t.wetFloorTime=0}function Z_(s,e,t,n,i,r,o,a,l,c){let u=i.scene;u.position.set(-1.55,-1.74,-1.45),u.rotation.y=Math.PI/2,u.updateMatrixWorld(!0);let g=new pe({color:10466493,transparent:!0,opacity:.22,roughness:.08,metalness:.4,side:Ft,depthWrite:!1}),y=null,m=null,d=null;u.traverse(I=>{if(!I.isMesh)return;let L=I.material;if(!L)return;let N=L.name||"";if(N==="glass"||L.transmission!==void 0&&L.transmission>0){I.material=g,I.renderOrder=3;return}L.side=wn,N==="lamp"?(L.emissiveIntensity=1.8,y=L):N==="ceiling"?(L.emissiveIntensity=.95,m=L):N==="screen"?(L.emissiveIntensity=1.5,d=L):N==="beacon"||N==="red"?(L.emissiveIntensity=1.3,L.emissive.setHex(16734752)):N==="body"&&(L.color.setHex(11844804),L.metalness=.85,L.roughness=.9)}),s.add(u),u.updateMatrixWorld(!0);let x=u.getObjectByName("door_R2b"),_=u.getObjectByName("door_R2a"),T=new ze;T.position.set(-.475,0,0);let A=new ze;A.position.set(.475,0,0),s.add(T,A),s.updateMatrixWorld(!0),x&&T.attach(x),_&&A.attach(_),n.trainDoor={left:T,right:A,open:0,target:0,openAmount:0,setOpen(I){this.target=I}},n.doorCollider=o(-.66,.66,0,2.2,-.3,.1,"trainDoor");let M=hd(),S=new ct({map:M,toneMapped:!1,color:2106410,side:Ft});n.tunnel={mat:S,speed:0,tex:M,baseColor:new De(2106410),doorMats:[]},n.trainScrims=[new z(new Pe(26,3.3),S),new z(new Pe(26,3.3),S)],n.trainScrims[0].position.set(-1.5,1.75,-.015),n.trainScrims[0].rotation.y=Math.PI,n.trainScrims[1].position.set(-1.5,1.75,-2.92);for(let I of n.trainScrims)I.renderOrder=1,I.visible=!1,s.add(I);n.trainStraps=[];let B=new pe({color:14999762,roughness:.65,metalness:.05}),E=Wr([new We(.008,.008,.15,5).translate(0,-.075,0),new jn(.058,.012,5,12).translate(0,-.19,0)],!1);for(let I of[-1.05,-1.95]){let L=new z(new We(.02,.02,11.6,8),e.metal);L.rotation.z=Math.PI/2,L.position.set(-.8,2.06,I),s.add(L);for(let N=0;N<7;N++){let U=-4.6+N*1.45;if(Math.abs(U)<.6)continue;let k=new ze;k.position.set(U,2.05,I),k.add(new z(E,B)),s.add(k),n.trainStraps.push({pivot:k,phase:N*.9+I})}}let R=Nt(512,82,(I,L,N)=>{I.fillStyle="#05070a",I.fillRect(0,0,L,N),I.fillStyle="#ff9a2e",I.font=`900 36px ${ht}`,I.textAlign="center",I.textBaseline="middle",I.fillText("\u5404\u99C5\u505C\u8ECA  \u9752\u8449  \u7D42\u70B9",L/2,30),I.fillStyle="#59ff9c",I.font="700 17px monospace",I.fillText("AOBA  \u2190  LOCAL  00:17",L/2,65);for(let U=0;U<N;U+=4)I.fillStyle="rgba(0,0,0,0.35)",I.fillRect(0,U,L,1)}),H=new ct({map:R,toneMapped:!1}),Y=new Pe(.5607,.09);for(let I of[-8,-4,0,4]){let L=new z(Y,H);L.position.set(I,1.9813,-.2334),L.rotation.y=Math.PI,s.add(L)}let se=Nt(128,160,(I,L,N)=>{I.fillStyle="#e8c81e",I.fillRect(0,0,L,N),I.strokeStyle="#151515",I.lineWidth=8,I.strokeRect(4,4,L-8,N-8),I.fillStyle="#151515",I.font=`900 28px ${ht}`,I.textAlign="center",I.fillText("\u30C9\u30A2",L/2,44),I.fillText("\u6CE8\u610F",L/2,80),I.font=`800 18px ${ht}`,I.fillText("\uCD9C\uC785\uBB38 \uC8FC\uC758",L/2,120),I.font="700 14px monospace",I.fillText("CAUTION",L/2,144)}),P=new ct({map:se,toneMapped:!1});for(let[I,L]of[[T,.2],[A,-.2]]){let N=new z(new Pe(.17,.22),P);N.position.set(L,1.42,-.101),N.rotation.y=Math.PI,I.add(N)}y&&n.lamps.push({mat:y,light:null,baseIntensity:0,baseEmissive:1.8,group:"train",name:"trainLamp"}),m&&n.lamps.push({mat:m,light:null,baseIntensity:0,baseEmissive:.95,group:"train",name:"trainCeil"}),o(-11.6,-.66,0,3.4,-.3,.06,"train"),o(.66,8.5,0,3.4,-.3,.06,"train"),o(-11.6,8.5,0,3.4,-2.95,-2.62,"train"),o(-11.7,-10.35,0,3.4,-2.95,.06,"trainEnd"),o(7.15,8.6,0,3.4,-2.95,.06,"trainEnd"),o(-11.4,-.95,0,.75,-.78,-.32,"bench"),o(.95,8.2,0,.75,-.78,-.32,"bench"),o(-11.4,8.2,0,.75,-2.62,-2.16,"bench"),o(-14.5,-11.3,0,5,-.6,-.05,"edge"),o(8.25,14.5,0,5,-.6,-.05,"edge")}function $_(s,e,t,n,i,r,o,a,l){i(o(29,3.4,2.2,2.2),e.trainBody,0,1.7,.03),i(new $(29,.22,.03),e.metalGreen,0,1.05,.06),i(new $(29,.1,.03),new pe({color:14198048,roughness:.5}),0,1.25,.06),i(new $(29,.16,.035),e.dark,0,.45,.06);for(let M=-2;M<=2;M++)for(let S of[-2.4,2.4]){if(M===0)continue;let B=M*7+S,E=e.trainGlass.clone();E.side=Ft,i(new Pe(2.6,.95),E,B,1.95,.045)}for(let M of[-14,-7,7,14])i(new Pe(1.9,2.05),new pe({color:13094096,roughness:.4,metalness:.5}),M,1.08,.046),i(new Pe(.7,.9),e.trainGlass.clone(),M-.45,1.55,.052),i(new Pe(.7,.9),e.trainGlass.clone(),M+.45,1.55,.052),i(new $(.04,2.05,.02),e.metalDark,M,1.08,.056);i(new $(2.05,.16,.1),e.metalDark,0,2.12,.04),i(new $(.12,2.1,.1),e.metalDark,-1,1.05,.04),i(new $(.12,2.1,.1),e.metalDark,1,1.05,.04),i(new $(29,.3,2.5),e.trainBody,0,3.55,-1.5),i(new $(29,.7,2.2),e.metalDark,0,-.35,-1.6),i(new $(.2,3.4,3),e.trainBody,-29/2,1.7,-1.5),i(new $(.2,3.4,3),e.trainBody,29/2,1.7,-1.5);let h=hd(),f=new ct({map:h,toneMapped:!1,color:2106410});n.tunnel={mat:f,speed:0,tex:h,baseColor:new De(2106410)};let p=new pe({color:13225682,roughness:.36,metalness:.55}),g=M=>{let S=new ze,B=new z(new $(.95,2.05,.07),p);B.position.set(0,1.025,0),S.add(B);let E=new ct({map:h,toneMapped:!1,color:2106410});n.tunnel.doorMats=n.tunnel.doorMats||[],n.tunnel.doorMats.push(E);let R=new z(new Pe(.62,.95),E);R.position.set(0,1.5,.04),S.add(R);let H=R.clone();H.position.z=-.04,H.rotation.y=Math.PI,S.add(H);let Y=new z(new $(.68,1.01,.02),e.metalDark);Y.position.set(0,1.5,.035),S.add(Y);let se=new z(new $(.06,2,.012),e.yellowLine);return se.position.set(-M*.43,1.04,.042),S.add(se),S.position.set(M*.475,0,0),s.add(S),S},y=g(-1),m=g(1);n.trainDoor={left:y,right:m,open:0,target:0,openAmount:0,setOpen(M){this.target=M}},n.doorCollider=r(-1,1,0,2.2,-.25,.08,"trainDoor");let d=3.8;i(o(d*2,2.95,1.5,1.5),e.trainFloor,0,.02,-1.5,-Math.PI/2),i(o(d*2,2.95,2,2),e.trainCeil,0,2.42,-1.5,Math.PI/2),i(new $(2.2,.1,.7),e.metalDark,0,2.36,-1.15);for(let M=0;M<6;M++)i(new $(.26,.02,.04),e.metal,-1+M*.4,2.305,-1.15);i(o(d*2-.1,2.42,2,2),e.trainPanel,0,1.21,-2.94),i(o(2.95,2.42,2,2),e.trainPanel,-3.75,1.21,-1.5,0,Math.PI/2),i(o(2.95,2.42,2,2),e.trainPanel,3.75,1.21,-1.5,0,-Math.PI/2);for(let M of[-2.25,2.25])i(new Pe(2.3,1),f,M,1.72,-2.9),i(new $(2.42,.07,.05),e.metalDark,M,1.19,-2.88),i(new $(2.42,.07,.05),e.metalDark,M,2.25,-2.88),i(new $(.07,1.06,.05),e.metalDark,M-1.19,1.72,-2.88),i(new $(.07,1.06,.05),e.metalDark,M+1.19,1.72,-2.88);i(o(d-.95,2.42,2,2),e.trainPanel,-(.95+d)/2,1.21,-.06,0,Math.PI),i(o(d-.95,2.42,2,2),e.trainPanel,(.95+d)/2,1.21,-.06,0,Math.PI),i(o(1.9,.37,1,1),e.trainPanel,0,2.235,-.06,0,Math.PI);for(let M of[-2.42,2.42])i(new Pe(1.85,1.05),f,M,1.66,-.075,0,Math.PI),i(new $(1.97,.075,.05),e.metalDark,M,1.1,-.082),i(new $(1.97,.075,.05),e.metalDark,M,2.22,-.082),i(new $(.075,1.12,.05),e.metalDark,M-.95,1.66,-.082),i(new $(.075,1.12,.05),e.metalDark,M+.95,1.66,-.082),i(new We(.022,.022,1.8,8),e.metal,M,1.02,-.12,0,0,Math.PI/2);i(new $(.1,2.1,.12),e.metalDark,-.98,1.05,-.05),i(new $(.1,2.1,.12),e.metalDark,.98,1.05,-.05),i(new $(2.06,.1,.12),e.metalDark,0,2.1,-.05);let x=new pe({map:t.single.poster_train,roughness:.5,emissive:1381653});i(new Pe(1.9,.44),x,-2.25,.86,-2.91),i(new Pe(1.9,.44),x,2.25,.86,-2.91),i(new Pe(1.6,.22),l(Nt(512,72,(M,S,B)=>{M.fillStyle="#e9e7df",M.fillRect(0,0,S,B),M.strokeStyle="#1f9a5c",M.lineWidth=8,M.beginPath(),M.moveTo(16,B/2),M.lineTo(S-16,B/2),M.stroke();for(let E=0;E<9;E++){let R=24+E*(S-48)/8;M.fillStyle=E===7?"#c83030":"#f4f4f0",M.beginPath(),M.arc(R,B/2,E===7?10:7,0,6.3),M.fill(),M.strokeStyle="#1a1a1a",M.lineWidth=2,M.stroke(),M.fillStyle="#222",M.font=`600 12px ${ht}`,M.textAlign="center",M.fillText(["\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uCD94\uC624","\uBBF8\uB098\uBBF8","\uC544\uC624\uBC14","\uC885\uC810"][E],R,E%2?14:B-5)}})),0,2.34,-.068,0,Math.PI);let _=(M,S,B,E,R)=>{i(a(M,.12,S,1),e.seat,B,.46,E),i(a(M,.55,.08,1),e.seat,B,.78,R),i(a(M,.4,S*.85,1),e.metalDark,B,.2,E)};_(6.6,.55,0,-2.55,-2.8),_(2.5,.55,-2.45,-.48,-.2),_(2.5,.55,2.45,-.48,-.2),i(new Pe(.34,.2),l(Nt(128,76,(M,S,B)=>{M.fillStyle="#e7e5dd",M.fillRect(0,0,S,B),M.fillStyle="#1f6fc8",M.font=`900 22px ${ht}`,M.textAlign="center",M.textBaseline="middle",M.fillText("\u512A\u5148\u5E2D",S/2,26),M.fillStyle="#333",M.font="600 14px sans-serif",M.fillText("PRIORITY SEAT",S/2,56)})),1.2,1.22,-2.8);for(let M of[-1.25,1.25,-3.2,3.2])i(new We(.028,.028,2.4,8),e.metal,M,1.21,-.72);i(new We(.025,.025,7.2,8),e.metal,0,2.22,-1.55,0,0,Math.PI/2);let T=new pe({color:14473416,roughness:.7});for(let M=0;M<10;M++){let S=-3.3+M*.73;i(new jn(.07,.013,6,12),T,S,2.04,-1.55),i(new We(.008,.008,.12,5),T,S,2.13,-1.55)}let A=new pe({color:16777215,emissive:16182488,emissiveIntensity:1.9,roughness:.4});i(new $(1.7,.04,.2),A,-1.7,2.39,-1.5),i(new $(1.7,.04,.2),A,1.7,2.39,-1.5),n.lamps.push({mat:A,light:null,baseIntensity:0,baseEmissive:1.9,group:"train",name:"trainStrip"}),r(-29/2,-1,0,3.4,-.25,.1,"train"),r(1,29/2,0,3.4,-.25,.1,"train"),r(-29/2-.2,-29/2+.1,0,3.4,-3.2,.1,"train"),r(29/2-.1,29/2+.2,0,3.4,-3.2,.1,"train"),r(-4.15,-3.7,0,2.6,-3,0,"trainInner"),r(3.7,4.15,0,2.6,-3,0,"trainInner"),r(-3.4,3.4,0,.6,-2.9,-2.25,"bench"),r(-3.7,-1.2,0,.6,-.8,-.2,"bench"),r(1.2,3.7,0,.6,-.8,-.2,"bench")}function ad(s,e,t,n,i,r,o,a){let f=.16666666666666666,p=8/30,g=[],y=[];for(let x=0;x<30;x++){let _=(x+1)*f,T=8+(x+.5)*p;g.push({geo:o(7.5,_,p+.01,1.4),x:a,y:_/2,z:T}),y.push({geo:new $(7.5-.1,.03,.07),x:a,y:_+.016,z:T-p/2+.035})}Mn(s,g,e.concrete),Mn(s,y,e.yellowLine);let m=10.2;n(r(8,m,2.4,2.4),e.wallWhite,a-7.5/2,m/2,12,0,Math.PI/2),n(r(8,m,2.4,2.4),e.wallWhite,a+7.5/2,m/2,12,0,-Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a-7.5/2+.02,.65,12,0,Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a+7.5/2-.02,.65,12,0,-Math.PI/2),i(a-7.5/2-.35,a-7.5/2,0,m,8,16),i(a+7.5/2,a+7.5/2+.35,0,m,8,16);for(let x of[-1,1]){let _=n(new We(.032,.032,9.6,8),e.metal,a+x*3.61,4.4,12);_.rotation.x=Math.atan2(5,8)*-1;for(let T=0;T<5;T++){let A=T/4,M=8+A*8,S=A*5+.95;n(new $(.05,.9,.05),e.metalDark,a+x*(7.5/2-.1),S-.4,M)}}let d=new pe({color:16777215,emissive:16772552,emissiveIntensity:1.15,roughness:.5});for(let x of[10,14])for(let _ of[-1,1])n(new $(.1,.06,.9),d,a+_*(7.5/2-.06),(x-8)/8*5+1.5,x);t.lamps.push({mat:d,light:null,baseIntensity:0,baseEmissive:1.15,group:"stair",name:"stairStrip"})}function K_(s,e,t,n,i,r,o,a,l,c){i(o(8.8,12.9,1.4,1.4),e.restroomTile,-25.5,5+.02,36.55,-Math.PI/2);for(let[S,B,E,R]of[[-24.5,36.8,2.4,1.5],[-27,33.2,1.6,1],[-24,39.6,1.8,1.2]])i(new Pi(1,18),e.puddle,S,5+.028,B,-Math.PI/2).scale.set(E/2,R/2,1);let d=e.wallWhite;i(a(.22,3,4,1.9),d,-21.1,5+3/2,32),i(a(.22,3,6,1.9),d,-21.1,5+3/2,40),i(a(.22,.7,3,1.9),d,-21.1,8-.35,35.5),i(a(8.9,3,.22,1.9),d,-25.55,5+3/2,30.1),i(o(4,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,32,0,Math.PI/2),i(o(6,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,40,0,Math.PI/2),i(o(8.9,1.1,1.4,1.1),e.wallWainscot,-25.55,5+.55,30.24),i(o(8.9,3,2,2),e.restroomTile,-25.55,5+1.5,42.9,0,Math.PI),i(o(8.9,3,2,2),e.restroomTile,-29.9,5+1.5,36.55,0,Math.PI/2),i(o(13,3,2,2),e.restroomTile,-25.5,5+1.5,30.24,0,0),i(o(8.9,13,2,2),e.ceiling,-25.5,8,36.55,Math.PI/2),r(-21.3,-20.9,5,8,30,34,"restroom"),r(-21.3,-20.9,5,8,37,43,"restroom"),r(-21.3,-20.9,8-.7,8,34,37,"restroom"),r(-30,-21,5,8,29.99,30.22,"restroom"),i(new $(.14,2.3,.12),e.frame,-21.1,5+1.15,34),i(new $(.14,2.3,.12),e.frame,-21.1,5+1.15,37),i(new $(.14,.12,3.1),e.frame,-21.1,5+2.3,35.5),i(new Pe(2.4,.66),l(Nt(512,140,(S,B,E)=>{S.fillStyle="#0e1a2c",S.fillRect(0,0,B,E),S.fillStyle="#4aa3ff",S.fillRect(0,0,150,E),S.fillStyle="#ff7c8a",S.fillRect(B-150,0,150,E),S.fillStyle="#fff",S.font=`900 54px ${ht}`,S.textAlign="center",S.textBaseline="middle",S.fillText("WC",75,74),S.fillText("WC",B-75,74),S.font=`900 46px ${ht}`,S.fillText("\uD654\uC7A5\uC2E4 \u304A\u624B\u6D17\u3044",B/2,48),S.font=`600 28px ${ht}`,S.fillText("RESTROOM",B/2,98)})),-20.96,5+2.75,35.5,0,Math.PI/2),i(a(.75,.82,6.2,1.2),e.metal,-29.5,5+.41,36.5),i(a(.85,.07,6.4,1.2),e.ceramic,-29.5,5+.85,36.5),r(-29.95,-29.05,5,5+.95,33.3,39.7,"sink");for(let S of[34.4,36.5,38.6])i(new $(.46,.14,.52),e.ceramic,-29.45,5+.94,S),i(new $(.36,.05,.4),e.dark,-29.45,5+1.01,S),i(new We(.025,.025,.26,8),e.metal,-29.78,5+1.1,S),i(new $(.2,.035,.035),e.metal,-29.68,5+1.22,S);i(new $(.1,.22,.14),e.white,-29.78,5+1.42,35.45),i(new $(.18,.32,.26),new pe({color:12567236,roughness:.4,metalness:.5}),-29.7,5+1.55,37.55),i(new $(.16,.2,.36),new pe({color:13159116,roughness:.4,metalness:.5}),-29.72,5+1.45,33.1);let x=5,_=1.32,T={name:Ta.name,uniforms:Ks.clone(Ta.uniforms),vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader},A=new tr(new Pe(x,_),{clipBias:.003,textureWidth:Oi?256:384,textureHeight:Oi?160:240,color:16777215,shader:T,multisample:0});A.visible=!1,A.material.uniforms.color.value.set(13949396),A.position.set(-29.83,5+1.64,36.5),A.rotation.y=Math.PI/2,s.add(A),n.mirror=A,i(new $(.08,_+.18,x+.18),e.frame,-29.88,5+1.64,36.5),i(new $(.06,.12,x+.3),e.metal,-29.82,5+1.64+_/2+.09,36.5);let M=new pe({color:16777215,emissive:14349055,emissiveIntensity:1,roughness:.5});i(new $(.07,.055,x),M,-29.75,5+2.54,36.5),n.lamps.push({mat:M,light:null,baseIntensity:0,baseEmissive:1,group:"restroom",name:"mirrorBar",flickerProne:!0}),i(new Pe(2.4,1.2),new ct({map:c(),transparent:!0,depthWrite:!1,toneMapped:!1}),-25.2,5+1.75,30.26);for(let S of[-28.6,-26.6,-24.6,-22.6])i(a(.08,2,1.5,1.2),e.shutter,S,6,42.2);i(a(6.4,2,.08,1.2),e.shutter,-25.6,6,41.45);for(let S of[-27.6,-25.6,-23.6])i(a(1,1.9,.05,1),e.shutterRust,S,5+.98,41.4,0,S===-25.6?.45:.04,0);r(-28.9,-22.3,5,7,41.4,43,"stall"),i(new We(.16,.13,.34,12),e.yellowLine,-22.2,5+.17,30.8),i(new We(.02,.02,1.3,6),e.rust,-22.1,6,30.85,0,0,.14)}function j_(s,e,t,n,i,r,o,a,l){let f=n.axis==="z"?n.c:n.dir<0?-30:30,p=n.axis==="z"?44:n.c,g=n.dir,y=8,m=(P,I,L)=>n.axis==="z"?[n.c+P,L,44+g*I]:[(n.dir<0?-30:30)+g*I,L,n.c+P];if(n.axis==="z"){i(o(4.4,y,1.6,1.6),e.concrete,n.c,5+.01,44+g*y/2,-Math.PI/2),i(o(4.4,y,1.6,1.6),e.concreteDark,n.c,8.4,44+g*y/2,Math.PI/2);for(let P of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.concrete,n.c+P,5+3.4/2,44+g*y/2,0,P<0?Math.PI/2:-Math.PI/2),i(o(y,1,1.4,1),e.wallWainscot,n.c+P*.985,5+.5,44+g*y/2,0,P<0?Math.PI/2:-Math.PI/2),r(n.c+P-.25,n.c+P+.25,5,8.4+2,Math.min(44,44+g*y),Math.max(44,44+g*y),"exitWall")}else{i(o(y,4.4,1.6,1.6),e.concrete,(n.dir<0?-30:30)+g*y/2,5+.01,n.c,-Math.PI/2),i(o(y,4.4,1.6,1.6),e.concreteDark,(n.dir<0?-30:30)+g*y/2,8.4,n.c,Math.PI/2);let P=n.dir<0?-30:30;for(let I of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.concrete,P+g*y/2,5+3.4/2,n.c+I,0,I<0?0:Math.PI),i(o(y,1,1.4,1),e.wallWainscot,P+g*y/2,5+.5,n.c+I*.985,0,I<0?0:Math.PI),r(Math.min(P,P+g*y),Math.max(P,P+g*y),5,8.4+2,n.c+I-.25,n.c+I+.25,"exitWall")}if(n.axis==="z")i(o(4,10.2-8.4,2,2),e.wallWhite,n.c,(8.4+10.2)/2,43.9,0,Math.PI);else{let P=n.dir<0?-29.9:29.9;i(o(4,10.2-8.4,2,2),e.concrete,P,(8.4+10.2)/2,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let d=22,x=5/d,_=7/d;for(let P=0;P<d;P++){let I=1+(P+.5)*_,L=5+(P+1)*x,[N,,U]=m(0,I,0);i(a(4.1,.2,_+.02,1.4),e.concrete,N,L-.1,U,0,n.axis==="x"?Math.PI/2:0);let[k,,O]=m(0,I,0);i(new $(n.axis==="z"?4:.07,.03,n.axis==="z"?.07:4),e.yellowLine,k,L+.002,O,0,0,0)}for(let P of[-2,2])if(n.axis==="z"){let I=i(new We(.03,.03,8.6,8),e.metal,m(P,4,7.85)[0],7.85,m(P,4,0)[2]);I.rotation.x=Math.PI/2-Math.atan2(5,7)*g}else{let I=i(new We(.03,.03,8.6,8),e.metal,m(P,4,7.85)[0],7.85,m(P,4,0)[2]);I.rotation.z=Math.PI/2+Math.atan2(5,7)*g}let T=new ct({color:13623538,toneMapped:!1,side:Ft});t.exitPortalMats.push(T);{let[P,,I]=m(0,4.35,0);i(new Pe(3.95,1.78),T,P,5+2.54,I,0,n.axis==="z"?Math.PI:n.dir<0?Math.PI/2:-Math.PI/2)}n.axis==="z"?r(n.c-2.2,n.c+2.2,5,8.4+2,44+g*5.2,44+g*5.6,"exitStop"):r((n.dir<0?-30:30)+g*5.2,(n.dir<0?-30:30)+g*5.6,5,8.4+2,n.c-2.2,n.c+2.2,"exitStop");let A=e.metalDark;if(n.axis==="z"){for(let P of[-1.85,1.85])i(new $(.35,3.4,.4),A,n.c+P,5+3.4/2,44);i(new $(4.05,.3,.4),A,n.c,8.4-.15,44)}else{let P=n.dir<0?-30:30;for(let I of[-1.85,1.85])i(new $(.4,3.4,.35),A,P,5+3.4/2,n.c+I);i(new $(.4,.3,4.05),A,P,8.4-.15,n.c)}{let[P,,I]=m(0,.55,0);i(new Pe(3.6,.34),new pe({map:ih(),roughness:.8}),P,5+.03,I,-Math.PI/2,n.axis==="z"?0:Math.PI/2,0)}let M=od(n.id,"green"),S=od(n.id,"red"),B=new ct({map:M,toneMapped:!1}),E=3.4,R=1.06,H=8.4+.66;if(n.axis==="z")i(new $(E+.12,R+.12,.12),e.frame,n.c,H,43.86),i(new Pe(E,R),B,n.c,H,43.78,0,Math.PI),i(new $(1.9,.34,.06),e.frame,n.c,8.4+.02,43.74);else{let P=n.dir<0?-29.86:29.86;i(new $(.12,R+.12,E+.12),e.frame,P,H,n.c),i(new Pe(E,R),B,n.dir<0?P+.08:P-.08,H,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let Y=new pe({color:16777215,emissive:13172696,emissiveIntensity:1.7,roughness:.5});{let[P,,I]=m(0,1.7,0);i(new $(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),Y,P,8.4-.06,I);let[L,,N]=m(0,3.1,0);i(new $(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),Y,L,8.4-.06,N)}let se;return n.axis==="z"?se={minX:n.c-1.75,maxX:n.c+1.75,minZ:Math.min(44.55,44+g*1.3),maxZ:Math.max(44.55,44+g*1.3)}:se={minX:Math.min((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.4),maxX:Math.max((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.3),minZ:n.c-1.75,maxZ:n.c+1.75},{id:n.id,axis:n.axis,dir:n.dir,c:n.c,cx:n.axis==="z"?n.c:n.dir<0?-30:30,cz:n.axis==="z"?44:n.c,guard:n.guard,trigger:se,signMat:B,texGreen:M,texRed:S,lampMat:Y,portalMat:T,lampBaseEmissive:1.7,hasMonster:!1,blocked:!1,discovered:!1}}var ba=null;function J_(){return ba||(ba=sh.map((s,e)=>{let t=ud(e);return new pe({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.5,roughness:.32,metalness:.35,color:16777215})}),ba)}function Q_(s,e){let t=s.single[e?"vending_red":"vending_blue"]&&s.single[e?"vending_red":"vending_blue"].image,n=document.createElement("canvas");n.width=600,n.height=420;let i=n.getContext("2d");try{if(t&&t.width)i.drawImage(t,0,t.height*.762,t.width,t.height*.238,0,0,600,420);else throw new Error("no image")}catch{i.fillStyle=e?"#a91f1a":"#1c3f9e",i.fillRect(0,0,600,420)}i.fillStyle=e?"#8f1a16":"#17337f",i.fillRect(0,358,600,62),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(0,358,600,4);let r=new Dn(n);return r.colorSpace=lt,r.anisotropy=4,r.generateMipmaps=!1,r.minFilter=At,r}function e1(s,e,t,n,i,r,o,a,l){let c=new ze;c.position.set(n.x,n.y,n.z),c.rotation.y=n.ry,s.add(c);let u=n.variant==="red",h=u?11542554:1851294,f=new pe({map:t.tex.metal_plate.diff,normalMap:t.tex.metal_plate.nor,roughnessMap:t.tex.metal_plate.rough,color:h,metalness:.5,roughness:.42}),p=new z(o(1.02,1.86,.66,1),f);p.position.set(0,.93,0),c.add(p);let g=new z(new $(1.06,.06,.7),e.metalDark);g.position.set(0,.03,0),c.add(g);for(let Q of[-.5,.5]){let ue=new z(new $(.03,1.8,.05),new pe({color:15000798,roughness:.4,metalness:.4}));ue.position.set(Q,.95,.325),c.add(ue)}let y=.86,m=1.79,d=0,x=.9,_=new pe({color:1316378,roughness:.6,metalness:.3}),T=x,A=m-y,M=new ct({color:9675956,toneMapped:!1}),S=new z(new Pe(T-.03,A-.04),M);S.position.set(0,(y+m)/2,.337),c.add(S);for(let Q of[-1,1]){let ue=new z(new $(.02,A,.08),_);ue.position.set(Q*(T/2),(y+m)/2,.374),c.add(ue)}let B=new z(new $(T,.02,.08),_);B.position.set(0,m,.374),c.add(B);let E=new z(new $(T,.02,.08),_);E.position.set(0,y,.374),c.add(E);let R=J_(),H=A/3,Y=new We(.04,.04,.125,12),se=[],P=[],I=[],L=new Map;for(let Q=0;Q<3;Q++){let ue=y+.045+Q*H;P.push({geo:new $(T-.02,.016,.075),x:0,y:ue,z:.373});for(let re=0;re<6;re++){let fe=-.375+re*.15,Ce=(Q*3+re*5+(u?0:3))%R.length;L.has(Ce)||L.set(Ce,[]),L.get(Ce).push({geo:Y.clone(),x:fe+(Q%2?.02:0),y:ue+.07,z:.377,ry:re*.7+Q*1.3})}I.push({geo:new $(T-.02,.02,.012),x:0,y:ue-.005,z:.414})}Mn(c,P,new pe({color:8291724,roughness:.4,metalness:.55})),Mn(c,I,new ct({color:14411502,toneMapped:!1}));for(let[Q,ue]of L)se.push(Mn(c,ue,R[Q]));Y.dispose();let N=new pe({color:13625074,transparent:!0,opacity:.1,roughness:.04,metalness:.4,depthWrite:!1}),U=new z(new Pe(T,A),N);U.position.set(0,(y+m)/2,.424),c.add(U);let k=new z(new Pe(.18,A*1.1),new ct({color:16777215,transparent:!0,opacity:.07,depthWrite:!1}));k.position.set(-.2,(y+m)/2,.426),k.rotation.z=-.38,c.add(k);let O=e.frame,W=[[T+.06,.035,.09,0,m+.015,.395],[T+.06,.035,.09,0,y-.015,.395],[.035,A+.06,.09,-(T/2+.015),(y+m)/2,.395],[.035,A+.06,.09,T/2+.015,(y+m)/2,.395]];Mn(c,W.map(([Q,ue,re,fe,Ce,Ne])=>({geo:new $(Q,ue,re),x:fe,y:Ce,z:Ne})),O);let te=new pe({color:16777215,emissive:u?16768208:13624575,emissiveIntensity:2,roughness:.4}),G=new z(new $(.94,.045,.07),te);G.position.set(0,1.845,.36),c.add(G);let J=new Ci({map:a(u?"rgba(255,190,150,0.5)":"rgba(150,200,255,0.5)"),blending:di,transparent:!0,depthWrite:!1,opacity:.42}),de=new is(J);de.scale.set(2.4,2.7,1),de.position.set(0,1.1,.62),c.add(de);let Se=new z(new $(.94,.34,.02),new pe({color:1842980,roughness:.45,metalness:.5}));Se.position.set(0,.64,.339),c.add(Se);{let Q=[],ue=[];for(let re=0;re<2;re++)for(let fe=0;fe<8;fe++)((fe+re)%3!==0?Q:ue).push({geo:new $(.052,.036,.012),x:-.36+fe*.072,y:.72-re*.07,z:.352});Mn(c,Q,new ct({color:14674158,toneMapped:!1})),Mn(c,ue,new ct({color:5264988,toneMapped:!1}))}let Te=new z(new $(.14,.14,.02),new pe({color:10133670,roughness:.3,metalness:.8}));Te.position.set(.31,.62,.352),c.add(Te);let Le=new z(new $(.014,.06,.012),e.dark);Le.position.set(.31,.63,.363),c.add(Le);let ke=new z(new $(.2,.05,.015),new pe({color:3817284,roughness:.4,metalness:.5}));ke.position.set(.31,.51,.352),c.add(ke);let Ie=new z(new Pe(.13,.05),new ct({map:Nt(128,48,(Q,ue,re)=>{Q.fillStyle="#120c04",Q.fillRect(0,0,ue,re),Q.fillStyle="#ffb648",Q.font="700 26px monospace",Q.textAlign="center",Q.textBaseline="middle",Q.fillText("\xA5130",ue/2,re/2+1)}),toneMapped:!1}));Ie.position.set(-.31,.55,.353),c.add(Ie);let Ke=Q_(t,u),q=new pe({map:Ke,emissiveMap:Ke,emissive:16777215,emissiveIntensity:.16,roughness:.5,metalness:.15}),Lt=new z(new Pe(1,.44),q);Lt.position.set(0,.25,.336),c.add(Lt);let Ue=new z(new $(.74,.2,.06),e.dark);Ue.position.set(0,.3,.36),c.add(Ue),Mn(c,[{geo:new $(.76,.025,.16),x:0,y:.2,z:.415},{geo:new $(.03,.2,.16),x:-.375,y:.3,z:.415},{geo:new $(.03,.2,.16),x:.375,y:.3,z:.415},{geo:new $(.78,.025,.17),x:0,y:.41,z:.41}],e.metalDark);let He=new ze;He.position.set(0,.405,.485),c.add(He);let Re=new z(new Pe(.7,.17),new pe({color:1184792,roughness:.5,metalness:.3,side:Ft,transparent:!0,opacity:.92}));Re.rotation.x=-Math.PI/2,Re.position.z=-.08,He.add(Re);let he=R[u?0:4],ne=new z(new We(.036,.036,.12,12),he);ne.position.set(0,.78,.4),ne.visible=!1,c.add(ne);let w=Math.abs(Math.sin(n.ry))>.5,b=w?.4:.56,V=w?.56:.4;r(n.x-b,n.x+b,n.y,n.y+1.9,n.z-V,n.z+V,"vending");let ie=Math.sin(n.ry),ee=Math.cos(n.ry);return{x:n.x,z:n.z,y:n.y,ry:n.ry,frontX:n.x+ie*.74,frontZ:n.z+ee*.74,frontDirX:ie,frontDirZ:ee,group:c,frontMat:q,glowMat:J,glow:de,can:ne,topMat:te,lightPanelMat:M,flap:He,showcaseCans:se,cooldownUntil:0,canTimer:0,dispenseAnim:0,variant:n.variant}}function t1(s,e,t,n){t.hemi=new aa(8360877,790034,.3),s.add(t.hemi),t.ambient=new ca(3818576,.3),s.add(t.ambient);let i=(f,p=2)=>new pe({color:16777215,emissive:f,emissiveIntensity:p,roughness:.4,metalness:.1}),r=e.metalDark,o=(f,p,g,y=1.9,m="concourse",d=null,x=0,_=16773590,T=!1)=>{let A=new ze;A.position.set(f,p,g),A.rotation.y=x,s.add(A);let M=new z(new $(y+.15,.09,.36),r);M.position.y=.03,A.add(M);let S=i(_,T?.08:2),B=new z(new $(y,.05,.28),S);B.position.y=-.035,A.add(B);for(let R of[-y/2+.15,y/2-.15]){let H=new z(new We(.012,.012,.28,5),r);H.position.set(R,.16,0),A.add(H)}let E=null;return d&&!T&&(E=new Qn(d.color||16771268,d.intensity,d.distance||22,2),E.position.set(f,p-.35,g),s.add(E),t.gatedLights.push({light:E,zone:m})),t.lamps.push({mat:S,light:E,baseIntensity:d?d.intensity:0,baseEmissive:T?.08:2,group:m,name:`${m}@${f},${g}`,flicker:0,flickerProne:d?!!d.prone:!1}),{mat:S,light:E}};for(let f of[-26,-15.5,-5.2,5.2,15.5,26])o(f,4.82,4,2.2,"platform",f===-15.5?{intensity:17,distance:18,color:16771528,prone:!0}:f===5.2?{intensity:19,distance:19,color:16770754}:null);let a=new Set(["-24,21","24,21","0,21","-12,39","12,39"]),l=new Set(["-24,21","0,21","12,30","24,39"]);for(let f of[21,30,39])for(let p of[-24,-12,0,12,24]){let g=`${p},${f}`,y=a.has(g),m=p===-12&&f===21||p===12&&f===21||p===-12&&f===39||p===12&&f===39,d=y?{intensity:34,distance:28,color:16771270,prone:l.has(g)}:null;o(p,10.02,f,2.4,"concourse",d,0,16773590,m)}o(-25.5,7.84,36.5,1.6,"restroom",{intensity:12.5,distance:11,color:13822207,prone:!0},Math.PI/2,14676735);for(let f of[-23.75,23.75])o(f,10.02,10.6,1.8,"stair",f<0?{intensity:11,distance:13,color:16772559,prone:!0}:null,0);let c=new pe({color:14673646,emissive:13623538,emissiveIntensity:1.25,roughness:.5}),u=[[-19.2,9.2,16.13,0],[19.2,9.2,16.13,0],[-24,9.3,43.87,Math.PI],[7,9.4,43.87,Math.PI],[24,9.3,43.87,Math.PI],[-29.87,9.2,20.5,Math.PI/2],[29.87,9.2,28,-Math.PI/2],[-19.2,4.4,7.87,Math.PI],[19.2,4.4,7.87,Math.PI],[-14.5,4.4,7.87,Math.PI],[14.5,4.4,7.87,Math.PI]];for(let[f,p,g,y]of u){let m=n(new $(.5,.16,.14),e.metalDark,f,p,g,0,y);n(new $(.36,.07,.05),c,f+Math.sin(y)*.07,p-.02,g+Math.cos(y)*.07,0,y)}t.lamps.push({mat:c,light:null,baseIntensity:0,baseEmissive:1.25,group:"emergency",name:"emergencyLamps"}),t.emergencyLights=[];for(let[f,p,g,y,m]of[[0,8.4,27,5,24]]){let d=new Qn(12571882,y,m,2);d.position.set(f,p,g),s.add(d),t.emergencyLights.push({light:d,base:y}),t.gatedLights.push({light:d,zone:"emergency"})}let h=new Qn(16773592,5.5,6.5,2);h.position.set(0,2.1,-1.45),s.add(h),t.trainLight=h,t.gatedLights.push({light:h,zone:"train"})}function n1(s,e,t,n,i,r,o,a,l,c){let u=l(c.stationSignTex());n.stationSignMat=u;let h=(L,N,U,k,O,W,te,G=.39)=>{if(i(new $(N+.08,U+.08,.06),e.frame,k,O,W),i(new Pe(N,U),L,k,O,W+.033),i(new Pe(N,U),L,k,O,W-.033,0,Math.PI),te>0){let J=O+U/2+.02;for(let de of[-1,1])i(new We(.018,.018,te,6),e.metalDark,k+de*N*G,J+te/2,W)}};for(let L of[-7.5,7.5])h(u,4.4,.95,L,3.95,4.2,.57);i(new Pe(4.2,.9),u,0,4.15,7.915,0,Math.PI),i(new Pe(4.2,.9),u,12,8.5,16.085),i(new Pe(4.2,.9),u,-7,8.5,16.085);let f=l(c.dirSignTex("\u2190 1\uBC88 \uCD9C\uAD6C \xB7 2\uBC88 \uCD9C\uAD6C \u2193","\u51FA\u53E3 1 / \u51FA\u53E3 2  |  \uC548\uC804\uAD6C\uC5ED\uC740 \uC911\uC559"));h(f,4.6,.68,-9,9.2,30,.66);let p=l(c.dirSignTex("3\uBC88 \uCD9C\uAD6C \u2193 \xB7 4\uBC88 \uCD9C\uAD6C \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5  |  \uD654\uC7A5\uC2E4 \u2192"));h(p,4.6,.68,9,9.2,30,.66);let g=l(c.dirSignTex("\uB300\uD569\uC2E4 CONCOURSE \u2191  \u51FA\u53E3 1~5","\u5168\u51FA\u53E3\u306F\u4E0A\u306E\u968E"));h(g,3.6,.55,-23.75,4.3,7.82,.44),h(g,3.6,.55,23.75,4.3,7.82,.44);let y=l(c.dirSignTex("\u2190 1 \xB7 2\uBC88 \uCD9C\uAD6C      \uB300\uD569\uC2E4 CONCOURSE \u2191      3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 1 / \u51FA\u53E3 2                    STAIRS                   \u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5"));i(new $(4.86,.72,.05),e.frame,0,3,7.915),i(new Pe(4.8,.66),y,0,3,7.886,0,Math.PI);let m=L=>Nt(512,160,(N,U,k)=>{N.clearRect(0,0,U,k),N.fillStyle="rgba(216,178,32,0.92)",N.strokeStyle="rgba(216,178,32,0.92)",N.lineWidth=14,N.lineCap="square",N.font=`900 64px ${ht}`,N.textAlign="center",N.textBaseline="middle",L<0?(N.beginPath(),N.moveTo(150,80),N.lineTo(48,80),N.moveTo(86,40),N.lineTo(44,80),N.lineTo(86,120),N.stroke(),N.fillText("1 \xB7 2\uBC88 \uCD9C\uAD6C",330,82)):(N.beginPath(),N.moveTo(U-150,80),N.lineTo(U-48,80),N.moveTo(U-86,40),N.lineTo(U-44,80),N.lineTo(U-86,120),N.stroke(),N.fillText("3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C",U-330,82))}),d=i(new Pe(2.4,.75),new ct({map:m(-1),transparent:!0,depthWrite:!1,opacity:.85}),-4.2,.03,2.1,-Math.PI/2,0,0),x=i(new Pe(2.4,.75),new ct({map:m(1),transparent:!0,depthWrite:!1,opacity:.85}),4.2,.03,2.1,-Math.PI/2,0,0);d.renderOrder=2,x.renderOrder=2;let _=(L,N,U,k,O,W,te=0,G=.26)=>{let J=t.single[L],de=new pe({map:J,emissiveMap:J,emissive:16777215,emissiveIntensity:G,roughness:.45});i(new $(N+.14,U+.14,.07),e.frame,k,O,W,0,te);let Se=Math.sin(te)*.048,Te=Math.cos(te)*.048;i(new Pe(N,U),de,k+Se,O,W+Te,0,te)};_("poster_platform",1.7,1,-15.5,1.72,7.9,Math.PI,.3),_("poster_lasttrain",1.5,1.05,15.5,1.72,7.9,Math.PI,.3),_("poster_train",1.6,1.15,3,1.8,7.9,Math.PI,.24),_("poster_platform",1.5,.95,-12.6,1.7,7.9,Math.PI,.3),_("poster_train",1.6,1.15,12.6,1.75,7.9,Math.PI,.3),_("poster_train",1.9,1.4,29.9,7.35,19.1,-Math.PI/2,.28),_("poster_platform",1.9,1.1,29.9,7.3,40.8,-Math.PI/2,.28);let T=(L,N,U,k,O,W,te)=>{let G=new ze;G.position.set(L,5,N),G.rotation.y=U,s.add(G);let J=new z(a(k,O,.08,1.6),W);J.position.set(0,O/2,0),G.add(J);let de=new z(new $(k+.2,.34,.24),e.metalDark);de.position.set(0,O+.17,.08),G.add(de);for(let Te of[-k/2-.05,k/2+.05]){let Le=new z(new $(.12,O+.2,.14),e.metalDark);Le.position.set(Te,(O+.2)/2,.07),G.add(Le)}if(te){let Te=new z(new Pe(Math.min(k,2.8),Math.min(k,2.8)*.25),l(te));Te.position.set(0,O+.62,.106),G.add(Te);let Le=new z(new $(Math.min(k,2.8)+.1,Math.min(k,2.8)*.25+.1,.05),e.frame);Le.position.set(0,O+.62,.075),G.add(Le)}let Se=new z(new $(k,.14,.1),e.dark);Se.position.set(0,.07,.02),G.add(Se)};T(-23.2,43.84,Math.PI,4.6,2.9,e.shutterRust,c.shutterSignTex("\u58F2\u5E97 KIOSK","\u55B6\u696D\u7D42\u4E86 \xB7 CLOSED","#8a6a52")),T(-6.4,43.84,Math.PI,3.6,2.9,e.shutter,c.shutterSignTex("\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC","COIN LOCKERS \xB7 \u5229\u7528\u505C\u6B62","#6b8a9a")),T(6.4,43.84,Math.PI,3.6,2.9,e.shutterRust,c.shutterSignTex("\u30E9\u30FC\u30E1\u30F3 \u9752\u8449","CLOSED \xB7 \u6DF1\u591C\u55B6\u696D\u4E2D\u6B62","#a07050")),T(21.5,43.84,Math.PI,4.6,2.9,e.shutter,c.shutterSignTex("\u4E0D\u52D5\u7523 \u99C5\u524D\u6848\u5185","CLOSED \xB7 00:00 \u9589\u5E97","#6b7a84")),T(-18.2,16.12,0,2.6,2.9,e.shutterRust,c.shutterSignTex("\u5B9A\u671F\u5238\u3046\u308A\u3070","TICKETS \xB7 \u55B6\u696D\u7D42\u4E86","#8a6a52")),T(17.3,16.1,0,2.4,2.9,e.shutter,c.shutterSignTex("\u5FD8\u308C\u7269\u9810\u304B\u308A\u6240","LOST & FOUND \xB7 CLOSED","#6b8a9a"));{let L=new ze;L.position.set(10.6,5,16.1),s.add(L);let N=new z(new $(1.1,2.2,.08),new pe({color:5067864,roughness:.5,metalness:.45}));N.position.set(0,1.1,0),L.add(N);let U=new z(new $(1.26,2.32,.05),e.frame);U.position.set(0,1.14,-.03),L.add(U);let k=new z(new We(.035,.035,.1,8),e.metal);k.position.set(.4,1.05,.07),k.rotation.x=Math.PI/2,L.add(k);let O=new z(new Pe(.7,.24),l(c.shutterSignTex("\uAD00\uACC4\uC790 \uC678 \uCD9C\uC785\uAE08\uC9C0","STAFF ONLY","#9aa6ae")));O.position.set(0,1.75,.05),L.add(O)}for(let L=0;L<3;L++){let N=5.35+L*1.12,U=16.42,k=new ze;k.position.set(N,5,U),s.add(k);let O=new z(new $(1,1.78,.6),new pe({color:3949385,roughness:.45,metalness:.5}));O.position.set(0,.89,0),k.add(O);let W=new z(new Pe(.92,1.68),new pe({map:c.ticketFrontTex(L),emissiveMap:c.ticketFrontTex(L),emissive:16777215,emissiveIntensity:.55,roughness:.4}));W.position.set(0,.9,.306),k.add(W);let te=new z(new $(.9,.05,.06),new pe({color:16777215,emissive:14216447,emissiveIntensity:1.8}));te.position.set(0,1.82,.3),k.add(te),r(N-.52,N+.52,5,6.8,16.1,16.74,"ticket")}{let L=new ze;L.position.set(-11.9,7.3,16.1),s.add(L);let N=new z(new $(3.4,1.75,.08),e.frame);N.position.set(0,0,0),L.add(N);let U=new z(new Pe(3.24,1.6),new pe({map:c.routeMapTex(),emissiveMap:c.routeMapTex(),emissive:16777215,emissiveIntensity:.45,roughness:.5}));U.position.set(0,0,.05),L.add(U);let k=new z(new $(2.4,.05,.1),new pe({color:16777215,emissive:16773848,emissiveIntensity:1.4}));k.position.set(0,.905,.06),L.add(k)}{let L=new ze;L.position.set(-17.9,2.25,7.9),L.rotation.y=Math.PI,s.add(L);let N=new z(new $(2.8,1.45,.08),e.frame);L.add(N);let U=new z(new Pe(2.66,1.32),new pe({map:c.routeMapTex(),emissive:16777215,emissiveIntensity:.35,roughness:.5}));U.material.emissiveMap=U.material.map,U.position.set(0,0,.05),L.add(U)}let A=[{x:-2,z:17.35,yaw:0},{x:28.1,z:18.6,yaw:0},{x:9.4,z:42.45,yaw:Math.PI}],M=new pe({color:12574936,transparent:!0,opacity:.16,roughness:.08,metalness:.2,side:Ft,depthWrite:!1}),S={};A.forEach((L,N)=>{let{x:U,z:k,yaw:O}=L,W=new ze;W.position.set(U,5,k),W.rotation.y=O,s.add(W);let te=new $(.07,2.3,.07),G=Mn(W,[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]].map(([re,fe])=>({geo:te.clone(),x:re,y:1.15,z:fe})),e.metalDark),J=new z(new $(.96,.05,.96),new pe({color:3883078,roughness:.7,metalness:.4}));J.position.y=.03,W.add(J);let de=new z(new $(1.06,.14,1.06),e.greenPaint);de.position.set(0,2.36,0),W.add(de);let Se=new z(new $(1.14,.06,1.14),e.metalDark);Se.position.set(0,2.46,0),W.add(Se);let Te=new z(new Pe(.86,1.9),M);Te.rotation.y=Math.PI/2,Te.position.set(-.44,1.25,0),W.add(Te);let Le=Te.clone();Le.position.x=.44,W.add(Le);let ke=new z(new $(.86,2,.05),e.greenPaint);ke.position.set(0,1.2,-.45),W.add(ke);let Ie=new z(new Pe(.82,1.5),M);Ie.position.set(0,1.62,.45),W.add(Ie);let Ke=new z(new $(.92,.07,.06),e.metalDark);Ke.position.set(0,.86,.45),W.add(Ke);let q=new z(new $(.05,.86,.05),e.metal);q.position.set(-.44,.44,.45),W.add(q);let Lt=q.clone();Lt.position.x=.44,W.add(Lt);let Ue=new pe({color:10133668,roughness:.4,metalness:.6}),He=new z(new $(.36,.5,.16),Ue);He.position.set(0,1.35,-.34),W.add(He);let Re=new z(new $(.08,.26,.08),e.frame);Re.position.set(-.24,1.4,-.28),W.add(Re);let he=new z(new We(.012,.012,.32,5),e.frame);he.position.set(-.24,1.2,-.3),he.rotation.z=.15,W.add(he);let ne=new z(new Pe(.1,.14),new pe({color:7304312,roughness:.55,metalness:.3}));ne.position.set(.02,1.28,-.255),W.add(ne);let w=new z(new $(.8,.04,.2),e.metalDark);w.position.set(0,.98,-.32),W.add(w);let b=new z(new $(.7,.035,.1),new pe({color:16777215,emissive:14674404,emissiveIntensity:1.5,roughness:.5}));b.position.set(0,2.24,.05),W.add(b);let V=S.t||(S.t=l(c.shutterSignTex("\u516C\u8846\u96FB\u8A71","PUBLIC TELEPHONE \xB7 2004","#7aa89a"))),ie=new z(new Pe(.9,.2),V);ie.position.set(0,2.05,.47),W.add(ie);let ee=r(U-.52,U+.52,5,7.5,k-.52,k+.52,"payphone"),Q=Math.sin(O),ue=Math.cos(O);n.phoneBooths.push({id:N,x:U,z:k,yaw:O,frontX:U+Q*.95,frontZ:k+ue*.95,standX:U+Q*.86,standZ:k+ue*.86,insideX:U-Q*.1,insideZ:k-ue*.1,insideYaw:O+Math.PI,collider:ee})});let B=(L,N,U=0,k=e.seat)=>{let O=new ze;O.position.set(L,0,N),O.rotation.y=U,s.add(O);let W=new z(a(2.6,.1,.46,1),k);W.position.y=.46,O.add(W);let te=new z(a(2.6,.5,.08,1),k);te.position.set(0,.8,-.22),O.add(te);for(let G of[-1.05,1.05]){let J=new z(new $(.08,.44,.4),e.metalDark);J.position.set(G,.22,0),O.add(J)}};B(-4.2,7.5),B(4.2,7.5),r(-5.6,-2.8,0,.9,7.15,7.85,"bench"),r(2.8,5.6,0,.9,7.15,7.85,"bench");let E=(L,N,U,k,O)=>{let W=new ze;W.position.set(L,N,U),W.rotation.y=k,s.add(W);let te=new z(a(2.6,.1,.46,1),O);te.position.y=.46,W.add(te);let G=new z(a(2.6,.5,.08,1),O);G.position.set(0,.8,.22),W.add(G);for(let J of[-1.05,1.05]){let de=new z(new $(.08,.44,.4),e.metalDark);de.position.set(J,.22,0),W.add(de)}};E(-8.4,5,16.55,0,e.seat),r(-9.75,-7.05,5,5.9,16.3,16.85,"bench"),E(8.4,5,16.55,0,e.seatRed),r(7.05,9.75,5,5.9,16.3,16.85,"bench"),E(-6.4,5,43.1,Math.PI,e.seat),r(-7.75,-5.05,5,5.9,42.8,43.4,"bench"),E(6.4,5,43.1,Math.PI,e.seatRed),r(5.05,7.75,5,5.9,42.8,43.4,"bench");for(let[L,N,U]of[[-9.3,0,7.5],[7.8,0,7.5],[-17.6,5,16.5],[12.6,5,16.5],[-20.3,5,43.2],[20.3,5,43.2]])i(new We(.24,.2,.78,12),e.metal,L,N+.39,U),i(new We(.26,.26,.06,12),e.metalDark,L,N+.8,U),i(new We(.19,.19,.02,12),e.dark,L,N+.84,U),r(L-.28,L+.28,N,N+.85,U-.28,U+.28,"bin");let R=new pe({map:c.wetFloorSignTex(),roughness:.6,emissive:16777215,emissiveIntensity:.12}),H=(L,N,U,k)=>{let O=new ze;O.position.set(L,N,U),O.rotation.y=k,s.add(O);let W=new z(new Pe(.44,.66),R);W.position.set(0,.34,.1),W.rotation.x=-.2,O.add(W);let te=new z(new Pe(.44,.66),R);te.position.set(0,.34,-.1),te.rotation.x=.2,te.rotation.y=Math.PI,O.add(te);for(let G of[-1,1]){let J=new z(new Pe(.2,.66),new pe({color:13215258,roughness:.6,side:Ft}));J.rotation.y=Math.PI/2,J.position.set(G*.21,.34,0),O.add(J)}};H(-20.2,5,35.5,Math.PI/2),H(-19.6,5,36.9,Math.PI/2),H(1.4,0,4.6,.4);let Y=new pe({color:9071688,roughness:.95}),se=new pe({color:7099448,roughness:.95}),P=(L,N,U,k,O,W,te,G)=>{i(new $(k,O,W),G,L,N+O/2,U,0,te,0),r(L-Math.max(k,W)/2,L+Math.max(k,W)/2,N,N+O,U-Math.max(k,W)/2,U+Math.max(k,W)/2,"boxes")};P(-29,5,27.2,.8,.7,.7,.2,Y),P(-28.6,5.7,27.3,.6,.5,.55,-.15,se),P(28.9,0,2,.9,.8,.7,.1,Y),P(29,5,30.3,.7,.6,.7,.3,se),P(-20.4,5,31,.6,.55,.6,.5,Y);{i(new $(.7,.5,.9),e.yellowLine,-20.2,5.55,38.2,0,.1,0),i(new $(.72,.06,.92),new pe({color:2763823,roughness:.6}),-20.2,5.82,38.2,0,.1,0);for(let[U,k]of[[-.28,-.36],[.28,-.36],[-.28,.36],[.28,.36]])i(new We(.04,.04,.05,8),e.dark,-20.2+U,5.05,38.2+k),i(new We(.015,.015,.9,6),e.metal,-20.2+U,5.5,38.2+k);i(new We(.02,.02,1.4,6),e.rust,-20.2+.1,6.45,38.2-.2,0,0,.2),r(-20.2-.45,-20.2+.45,5,6.2,38.2-.55,38.2+.55,"cart")}let I=new ct({map:c.clockTex(),transparent:!0,toneMapped:!1});for(let[L,N,U,k]of[[9.35,33.5,.82,9.86],[4.05,6,.74,4.85]]){let O=i(new Pi(.42,32),I,0,L,N+.012),W=i(new Pi(.42,32),I,0,L,N-.012,0,Math.PI);i(new We(.012,.012,U,6),e.metalDark,0,k,N)}for(let[L,N,U,k]of[[-19.4,.45,7.83,Math.PI],[19.3,5.45,16.17,0],[-20.92,5.45,40.5,Math.PI/2],[29.82,5.45,21.2,-Math.PI/2]])i(new $(.7,.9,.22),e.redPaint,L,N,U,0,k),i(new Pe(.5,.66),l(Nt(128,160,(O,W,te)=>{O.fillStyle="#b32420",O.fillRect(0,0,W,te),O.strokeStyle="#f2f2ec",O.lineWidth=4,O.strokeRect(6,6,W-12,te-12),O.fillStyle="#f2f2ec",O.font=`900 26px ${ht}`,O.textAlign="center",O.fillText("\u6D88\u706B\u5668",W/2,62),O.font=`700 20px ${ht}`,O.fillText("FIRE",W/2,100)})),L+Math.sin(k)*.115,N,U+Math.cos(k)*.115,0,k);for(let[L,N,U]of[[-12,4.6,2.2],[12,4.6,6.5],[-10,9.9,26],[10,9.9,38],[0,9.9,20],[-27,9.9,34]])i(new pt(.14,10,8),e.dark,L,N,U),i(new We(.06,.06,.1,8),e.metalDark,L,N+.12,U);i(new We(.2,.18,.55,12),e.metal,-9.9,.3,7.55),r(-10.15,-9.65,0,.9,7.3,7.8,"bin")}function i1(s,e){let t=new ze,n=new pe({color:3818317,roughness:.8,emissive:1975598,emissiveIntensity:1}),i=new pe({color:2435891,roughness:.86,emissive:1185307,emissiveIntensity:.85}),r=new pe({color:14074540,roughness:.6,emissive:4865844,emissiveIntensity:.75}),o=new pe({color:1709844,roughness:.75,emissive:789e3,emissiveIntensity:.6}),a=new ct({color:16774098,toneMapped:!1}),l=new ct({color:5929620,transparent:!0,opacity:.35,side:Qt,blending:di,depthWrite:!1});for(let H of[-.11,.11]){let Y=new z(new vn(.085,.62,4,8),i);Y.position.set(H,.42,0),t.add(Y);let se=new z(new $(.14,.09,.28),o);se.position.set(H,.05,.04),t.add(se)}let c=new z(new vn(.21,.42,4,10),n);c.scale.set(1.08,1,.72),c.position.y=1.1,t.add(c);let u=new z(new vn(.225,.44,4,10),l);u.scale.set(1.1,1,.75),u.position.y=1.1,t.add(u);let h=new z(new We(.13,.17,.1,10),new pe({color:2896440,roughness:.8}));h.position.y=1.44,t.add(h);let f=new ze;f.position.set(-.27,1.36,0);let p=new z(new vn(.062,.46,4,8),n);p.position.y=-.28,f.add(p);let g=new z(new pt(.05,8,6),r);g.position.y=-.56,f.add(g),t.add(f);let y=new ze;y.position.set(.27,1.36,0);let m=new z(new vn(.062,.46,4,8),n);m.position.set(0,-.24,.06),m.rotation.x=.9,y.add(m);let d=new z(new vn(.05,.34,4,8),n);d.position.set(-.02,-.26,.34),d.rotation.x=1.5,y.add(d);let x=new z(new pt(.05,8,6),r);x.position.set(-.03,-.26,.54),y.add(x);let _=new z(new We(.028,.034,.22,10),o);_.rotation.x=Math.PI/2,_.position.set(-.03,-.24,.68),y.add(_);let T=new z(new Pi(.036,12),a);T.position.set(-.03,-.24,.795),y.add(T);let A=new Ci({map:cd("rgba(255,238,200,0.95)"),blending:di,transparent:!0,depthWrite:!1,opacity:.85}),M=new is(A);M.scale.set(.55,.55,1),M.position.set(-.03,-.24,.82),y.add(M),t.add(y);let S=new ze;S.position.y=1.6;let B=new z(new pt(.115,14,12),r);B.scale.set(.92,1.08,.96),S.add(B);let E=new z(new pt(.122,14,10,0,Math.PI*2,0,Math.PI*.58),o);E.position.y=.012,E.rotation.x=-.16,S.add(E);let R=new z(new pt(.127,14,10),l);R.scale.set(.94,1.1,.98),S.add(R),t.add(S),t.traverse(H=>{H.layers.set(1)}),t.position.set(0,0,-1.5),s.add(t),e.proxy={group:t,armL:f,armR:y,head:S,torso:c,torchGlow:M}}function s1(s){let e=[[-25,4],[-15,4],[-5,4],[5,4],[15,4],[25,4],[-23.7,6.5],[-23.7,10.5],[-23.7,14.5],[-23.7,18.2],[23.7,6.5],[23.7,10.5],[23.7,14.5],[23.7,18.2],[-15,19.5],[-8,19.5],[8,19.5],[15,19.5],[-15,26],[-8,26],[0,26.6],[8,26],[15,26],[25,26],[-17,31],[-8,31],[0,31],[8,31],[15,31],[25,31],[-17,37],[-8,37],[0,37.5],[8,37],[15,37],[25,37],[-15,41.3],[-8,41.3],[0,42.2],[8,41.3],[15,41.3],[-23,24.5],[27.2,34],[-13,41.9],[0,43],[13,41.9]],t=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[8,9],[5,10],[10,11],[11,12],[12,13],[9,14],[13,17],[14,15],[15,16],[16,17],[18,19],[19,20],[20,21],[21,22],[22,23],[24,25],[25,26],[26,27],[27,28],[28,29],[30,31],[31,32],[32,33],[33,34],[34,35],[36,37],[37,38],[38,39],[39,40],[14,18],[15,19],[16,21],[17,22],[18,24],[19,25],[20,26],[21,27],[22,28],[23,29],[24,30],[25,31],[26,32],[27,33],[28,34],[29,35],[30,36],[31,37],[32,38],[33,39],[34,40],[41,18],[42,29],[42,35],[43,36],[43,37],[44,38],[45,40],[45,39]];s.waypoints=e.map(([n,i])=>({x:n,z:i})),s.graph=e.map(()=>[]);for(let[n,i]of t)s.graph[n].push(i),s.graph[i].push(n)}function ei(s,e,t){return t<8?t<-.1&&(e<-14.6||e>14.6)?-1.15:0:t<16?e>=-27.6&&e<=-19.9||e>=19.9&&e<=27.6?Math.max(0,Math.min(5,(t-8)/8*5)):0:5}function Sa(s,e,t,n,i,r,o){let a=e.x+t;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||a+i>c.minX&&a-i<c.maxX&&e.z+i>c.minZ&&e.z-i<c.maxZ&&(t>0?a=c.minX-i:t<0&&(a=c.maxX+i)));e.x=a;let l=e.z+n;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||e.x+i>c.minX&&e.x-i<c.maxX&&l+i>c.minZ&&l-i<c.maxZ&&(n>0?l=c.minZ-i:n<0&&(l=c.maxZ+i)));e.z=l}function rh(s,e,t,n,i,r,o){let a=i-e,l=r-t,c=o-n,u=Math.hypot(a,c),h=Math.max(2,Math.ceil(u/.8));for(let f=1;f<h;f++){let p=f/h,g=e+a*p,y=t+l*p,m=n+c*p;for(let d of s.colliders)if(d.enabled&&!(d.tag==="edge"||d.tag==="vending"||d.tag==="bench"||d.tag==="bin"||d.tag==="counter"||d.tag==="ticket"||d.tag==="boxes"||d.tag==="cart")&&g>d.minX&&g<d.maxX&&y>d.minY&&y<d.maxY&&m>d.minZ&&m<d.maxZ)return!1}return!0}var nr=2.25,dd=2;function pd(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,s),n.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Dn(e);return i.colorSpace=lt,i}function md(s){let e=s==="guardian",t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle=e?"#382327":"#a6aa9c",n.fillRect(0,0,128,128);let i=e?1337:4242,r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<300;a++){let l=r()*128,c=r()*128,u=2+r()*11,h=.05+r()*.15;n.fillStyle=e?r()<.5?`rgba(14,8,9,${h})`:r()<.55?`rgba(96,22,24,${h})`:`rgba(120,104,98,${h*.7})`:r()<.48?`rgba(74,82,72,${h})`:r()<.5?`rgba(205,200,180,${h})`:`rgba(120,84,84,${h*.8})`,n.beginPath(),n.arc(l,c,u,0,7),n.fill()}for(let a=0;a<30;a++){n.strokeStyle=e?`rgba(128,20,22,${.2+r()*.25})`:`rgba(66,84,76,${.16+r()*.2})`,n.lineWidth=.6+r()*1.4,n.beginPath();let l=r()*128,c=r()*128;n.moveTo(l,c);for(let u=0;u<5;u++)l+=(r()-.5)*30,c+=(r()-.5)*30,n.lineTo(l,c);n.stroke()}let o=new Dn(t);return o.wrapS=o.wrapT=yn,o.colorSpace=lt,o}function gd(s){let e=s==="guardian",t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),i=64,r=64,o=e?777:991,a=()=>(o=o*16807%2147483647,o/2147483647);if(e){let c=n.createRadialGradient(i,r,4,i,r,64);c.addColorStop(0,"#ffe7ac"),c.addColorStop(.42,"#e2a24c"),c.addColorStop(.78,"#9c3418"),c.addColorStop(1,"#330807"),n.fillStyle=c,n.fillRect(0,0,128,128),n.strokeStyle="rgba(150,8,8,0.8)",n.lineWidth=1.7;for(let u=0;u<26;u++){let h=a()*6.283,f=i+Math.cos(h)*60,p=r+Math.sin(h)*60;n.beginPath(),n.moveTo(f,p);for(let g=0;g<4;g++){let y=h+Math.PI+(a()-.5)*.8;f+=Math.cos(y)*(9+a()*8),p+=Math.sin(y)*(9+a()*8),n.lineTo(f,p)}n.stroke()}n.fillStyle="#150000",n.beginPath(),n.arc(i,r,8,0,7),n.fill(),n.fillStyle="rgba(255,255,255,0.55)",n.beginPath(),n.arc(i-3,r-3,2,0,7),n.fill()}else{let c=n.createRadialGradient(i,r,2,i,r,64);c.addColorStop(0,"#ffffff"),c.addColorStop(.5,"#e6f3e5"),c.addColorStop(.82,"#9db1a2"),c.addColorStop(1,"#46554e"),n.fillStyle=c,n.fillRect(0,0,128,128),n.strokeStyle="rgba(56,78,70,0.55)",n.lineWidth=1.2;for(let u=0;u<20;u++){let h=a()*6.283;n.beginPath(),n.moveTo(i+Math.cos(h)*60,r+Math.sin(h)*60),n.lineTo(i+Math.cos(h)*25,r+Math.sin(h)*25),n.stroke()}n.fillStyle="#040807",n.beginPath(),n.arc(i+2,r,7,0,7),n.fill()}let l=new Dn(t);return l.colorSpace=lt,l}var oh=null,ah=null,lh=null,qr={},Zr={};function Aa(s){let e=[],t=new qe,n=new pn,i=new Ri,r=new D,o=new D;for(let l of s){let c=l.geo;i.set(l.rx||0,l.ry||0,l.rz||0),n.setFromEuler(i),r.set(l.x||0,l.y||0,l.z||0),o.set(l.sx||1,l.sy||1,l.sz||1),t.compose(r,n,o),c.applyMatrix4(t),e.push(c)}let a=Wr(e,!1);for(let l of e)l.dispose();return a}function wa({count:s,halfSpan:e,z0:t,arcDrop:n,gumY:i,dir:r,lenMin:o,lenMax:a,radMin:l,radMax:c,seed:u=1,tiltOut:h=.3}){let f=[],p=(u*7919+104729)%2147483647,g=()=>(p=p*16807%2147483647,p/2147483647);for(let y=0;y<s;y++){let d=((s===1?.5:y/(s-1))*2-1)*e+(g()-.5)*(e/s)*.7,x=d/e,_=t-n*x*x,T=o+g()*(a-o),A=l+g()*(c-l);f.push({geo:new sn(A,T,4),x:d,y:i+r*T*.42,z:_,rx:(r<0?Math.PI:0)+(g()-.5)*.3,rz:(g()-.5)*.3+x*h,ry:g()*1.6})}return Aa(f)}function r1(s){let e=s==="guardian";oh||(oh=pd("rgba(255,70,45,0.95)")),ah||(ah=pd("rgba(215,255,232,0.92)")),lh||(lh=new ct({color:1582644,transparent:!0,opacity:.3,side:Qt,blending:di,depthWrite:!1})),qr.guardian||(qr.guardian=md("guardian")),qr.roamer||(qr.roamer=md("roamer")),Zr.guardian||(Zr.guardian=gd("guardian")),Zr.roamer||(Zr.roamer=gd("roamer"));let t=new pe({map:qr[s],color:e?11576998:9146500,roughness:e?.5:.68,metalness:e?.2:.04,emissive:e?1180164:461321,emissiveIntensity:.5}),n=new pe({color:e?11774101:11709854,roughness:.56,metalness:.03,emissive:1052171,emissiveIntensity:.35}),i=new pe({color:12103320,roughness:.46,metalness:.05,emissive:1446671,emissiveIntensity:.38}),r=new pe({color:14208950,roughness:.36,metalness:.02,emissive:2104342,emissiveIntensity:.55}),o=new pe({color:197637,roughness:.55}),a=new pe({color:3802891,roughness:.45,emissive:3278090,emissiveIntensity:.9}),l=new pe({color:5902872,roughness:.5,emissive:2753543,emissiveIntensity:.5}),c=new pe({color:8133154,roughness:.32,metalness:.05,emissive:3802636,emissiveIntensity:.55}),u=new ct({map:Zr[s],toneMapped:!1}),h=(he,ne,w,b,V)=>{let ie=new z(ne,lh);return ie.position.copy(w),b&&ie.rotation.set(b[0],b[1],b[2]),V&&ie.scale.set(V[0],V[1],V[2]),ie.layers.set(0),he.add(ie),ie},f=new ze,p=he=>{let ne=new ze;ne.position.set(he*.125,1.02,0);let w=e?1.14:.86,b=.5,V=.48,ie=new z(new We(.074*w,.054*w,b,8),t);ie.position.y=-b/2,ne.add(ie);let ee=new ze;ee.position.y=-b;let Q=new z(new pt(.062*w,8,6),t);if(ee.add(Q),e){let Ne=new z(new sn(.026,.14,5),i);Ne.position.set(0,0,.075),Ne.rotation.x=Math.PI/2,ee.add(Ne)}let ue=new z(new We(.048*w,.034*w,V,8),t);ue.position.y=-V/2,ee.add(ue);let re=new ze;re.position.y=-V;let fe=new z(new $(.095,.045,.25),o);fe.position.set(0,-.02,.07),re.add(fe);for(let Ne=-1;Ne<=1;Ne++){let oe=new z(new sn(Ne===0?.019:.016,Ne===0?.09:.07,5),i);oe.position.set(Ne*.03,-.025,.2+(Ne===0?.015:0)),oe.rotation.x=Math.PI/2,re.add(oe)}let Ce=new z(new sn(.016,.08,5),i);return Ce.position.set(0,.005,-.075),Ce.rotation.x=-Math.PI/2,re.add(Ce),ee.add(re),ne.add(ee),f.add(ne),{hip:ne,knee:ee,ankle:re}},g=p(-1),y=p(1),m=new ze;m.position.y=1.02,f.add(m);let d=new z(new pt(.17,10,8),t);d.scale.set(1.15,.72,.78),d.position.y=.02,m.add(d);let x=new ze;x.position.y=.08,m.add(x);let _=new z(new We(e?.115:.095,e?.135:.115,.3,10),t);_.position.y=.14,_.scale.z=.7,x.add(_);let T=new vn(e?.205:.185,.3,5,12),A=new z(T,t);A.scale.set(e?1.24:1.08,1,.72),A.position.y=.44,x.add(A),h(x,new vn(e?.23:.208,.32,5,12),new D(0,.44,0),null,[e?1.24:1.08,1,.74]);let M=new z(new vn(.075,e?.5:.42,4,8),t);M.rotation.z=Math.PI/2,M.position.set(0,.64,.01),M.scale.z=.85,x.add(M);{let he=[];if(e){for(let b=0;b<4;b++)he.push({geo:new jn(.215-b*.01,.014,5,14,Math.PI*.62),x:0,y:.55-b*.095,z:.005,rx:Math.PI/2,ry:Math.PI*.72,rz:0,sy:.72});x.add(new z(Aa(he),i));let ne=new z(new pt(1,10,8),a);ne.scale.set(.045,.16,.14),ne.position.set(-.165,.43,.02),x.add(ne);let w=new z(new jn(.135,.014,5,12),n);w.scale.set(.32,1,.85),w.rotation.y=Math.PI/2,w.position.set(-.185,.43,.02),x.add(w)}else{for(let w=0;w<4;w++)he.push({geo:new jn(.19-w*.011,.011,5,16,Math.PI*2),x:0,y:.56-w*.095,z:.02,rx:Math.PI/2,ry:0,rz:0,sx:1.08,sy:.74});x.add(new z(Aa(he),i));let ne=new z(new pt(1,8,6),a);ne.scale.set(.055,.09,.02),ne.position.set(.105,.4,.14),ne.rotation.y=.5,x.add(ne)}}{let he=[],ne=e?7:6;for(let w=0;w<ne;w++){let b=e?.25-w*.02:.13-w*.007,V=e?.038-w*.002:.02;he.push({geo:new sn(V,b,5),x:e?w%2?.014:-.014:.004*Math.sin(w*2.1),y:.66-w*.095,z:-.15-(e?.02+.008*Math.sin(w*1.7):.004*w),rx:-1.32-w*.05,rz:e?w%2?.2:-.16:.06})}x.add(new z(Aa(he),e?i:n))}if(e){let he=new z(new pt(.085,8,6),n);he.scale.set(1,.8,.9),he.position.set(-.34,.72,-.03),x.add(he);for(let ne=0;ne<2;ne++){let w=new z(new sn(.024,.17-ne*.04,5),i);w.position.set(-.38-ne*.035,.76+ne*.02,-.03),w.rotation.z=.75+ne*.3,x.add(w)}}else for(let he of[-1,1]){let ne=new z(new sn(.032,.17,4),n);ne.position.set(he*.16,.66,-.115),ne.rotation.set(-2.2,0,he*-.35),ne.scale.z=.5,x.add(ne)}let S=new z(new vn(.028,e?.4:.34,4,8),n);S.rotation.z=Math.PI/2,S.position.set(0,.615,.117),S.scale.z=.55,x.add(S);let B=new ze;B.position.set(0,.665,.02),x.add(B);let E=new z(new pt(e?.082:.068,10,8),t);B.add(E);let R=new z(new We(e?.05:.04,e?.066:.054,.22,10),t);R.position.y=.1,R.rotation.x=.16,B.add(R),h(B,new We(e?.064:.052,e?.08:.066,.22,8),new D(0,.1,0),[.16,0,0]);for(let he of[-1,1]){let ne=new z(new We(.008,.01,.2,5),n);ne.position.set(he*.024,.1,.042),ne.rotation.x=.22,ne.rotation.z=he*.14,B.add(ne)}let H=new ze;H.position.set(0,.2,.03),B.add(H);let Y=new z(new pt(.145,16,14),t);Y.scale.set(.84,1.18,.98),Y.position.set(0,.095,-.015),H.add(Y),h(H,new pt(.16,14,12),new D(0,.095,-.015),null,[.86,1.18,.98]);let se=new z(new $(e?.2:.185,.036,.07),t);se.position.set(0,.16,.102),se.rotation.set(.22,0,e?.06:.14),H.add(se);for(let he of[-1,1]){let ne=new z(new pt(.062,8,6),n);ne.position.set(he*.08,.032,.085),ne.scale.set(.72,.86,.46),H.add(ne)}let P=new ze;H.add(P);let I=(he,ne,w,b,V,ie,ee,Q,ue,re)=>{let fe=new z(new pt(1,12,10),re||a);return fe.scale.set(he,ne,w),fe.position.set(b,V,ie),fe.rotation.set(ee||0,Q||0,ue||0),P.add(fe),fe};I(e?.13:.118,.064,.046,0,-.006,.088),I(.078,.038,.036,-.112,.008,.062,0,-.5,.42),I(.072,.034,.034,.11,0,.064,0,.5,-.32),I(.09,.021,.026,-.158,.062,.004,0,-.72,.98),I(.052,.016,.022,.152,.028,.012,0,.8,-.22);{let he=new z(new $(.1,.011,.014),n);he.position.set(-.148,.084,0),he.rotation.set(0,-.72,.98),H.add(he);let ne=new z(new $(.1,.011,.014),n);ne.position.set(-.164,.046,.016),ne.rotation.set(0,-.72,.9),H.add(ne);let w=new z(new $(.06,.01,.014),n);w.position.set(.146,.046,.01),w.rotation.set(0,.8,-.34),H.add(w)}I(.1,.022,.03,0,.034,.11,0,0,0,l),H.add(new z(wa({count:e?15:17,halfSpan:e?.122:.112,z0:.158,arcDrop:.075,gumY:.012,dir:-1,lenMin:e?.046:.034,lenMax:e?.078:.058,radMin:.008,radMax:.012,seed:11,tiltOut:.35}),r)),H.add(new z(wa({count:e?11:13,halfSpan:.098,z0:.14,arcDrop:.05,gumY:.006,dir:-1,lenMin:.026,lenMax:.044,radMin:.006,radMax:.009,seed:23,tiltOut:.25}),r));let L=e?-.062:.06,N=new z(new jn(.045,.011,5,14),n);N.position.set(L,.108,.122),N.rotation.y=0,N.scale.set(1,1.12,.8),H.add(N);let U=new z(new pt(.04,16,12),u),k=new D(1,1.1,.82);U.scale.copy(k),U.position.set(L,.108,.106),H.add(U);let O=new z(new pt(1,10,8),o);if(e){O.scale.set(.043,.052,.024),O.position.set(.062,.105,.108),O.rotation.z=.18,H.add(O);let he=new z(new pt(.011,8,6),u);he.position.set(.06,.103,.13),H.add(he)}else{O.scale.set(.026,.06,.022),O.position.set(-.06,.104,.108),O.rotation.z=-.12,H.add(O);let he=new z(new pt(.009,8,6),u);he.position.set(-.06,.104,.13),H.add(he);for(let ne=0;ne<3;ne++){let w=new z(new $(.05,.006,.008),n);w.position.set(-.06,.076+ne*.028,.122),w.rotation.z=.18-ne*.2,H.add(w)}}let W=[U],te=new Ci({map:e?oh:ah,blending:di,transparent:!0,depthWrite:!1,opacity:.55}),G=new is(te);G.scale.set(e?.5:.42,e?.25:.2,1),G.position.set(L,.108,.17),H.add(G);let J=new ze;J.position.set(0,.012,.008),H.add(J);let de=J.position.y,Se=J.position.z;for(let he of[-1,1]){let ne=new z(new pt(.024,8,6),t);ne.position.set(he*.1,.012,.012),H.add(ne)}let Te=new z(new pt(1,12,10),e?n:t);Te.scale.set(e?.12:.108,.042,.086),Te.position.set(0,-.064,.05),J.add(Te);let Le=new z(new pt(1,10,8),a);Le.scale.set(.094,.026,.068),Le.position.set(0,-.046,.056),J.add(Le);let ke=new z(new sn(.042,.095,6),t);ke.rotation.x=Math.PI/2,ke.position.set(0,-.068,.132),ke.scale.set(.9,1,.62),J.add(ke),J.add(new z(wa({count:e?14:16,halfSpan:e?.112:.104,z0:.152,arcDrop:.06,gumY:-.032,dir:1,lenMin:e?.04:.028,lenMax:e?.066:.048,radMin:.0075,radMax:.0115,seed:37,tiltOut:.3}),r)),J.add(new z(wa({count:e?10:12,halfSpan:.09,z0:.134,arcDrop:.045,gumY:-.04,dir:1,lenMin:.022,lenMax:.04,radMin:.0055,radMax:.0085,seed:41,tiltOut:.22}),r));let Ie=new ze;Ie.position.set(0,-.036,.05),J.add(Ie);let Ke=[];{let he=Ie,ne=0,w=[[.036,.014,.09],[.031,.012,.085],[.025,.01,.075],[.017,.008,.06]];for(let[b,V,ie]of w){let ee=new ze;ee.position.z=ne,he.add(ee);let Q=new z(new pt(1,8,6),c);Q.scale.set(b,V,ie*.62),Q.position.z=ie*.5,ee.add(Q),Ke.push(ee),he=ee,ne=ie*.86}}if(e){let he=(ne,w,b,V,ie,ee,Q,ue)=>{let re=new z(new sn(ne,w,6),ue);return re.position.set(b,V,ie),re.rotation.set(Q,0,ee),H.add(re),re};he(.048,.17,-.105,.235,-.01,.5,-.1,o),he(.036,.17,-.175,.315,-.02,.95,-.15,i),he(.024,.16,-.2,.42,-.03,1.5,-.2,i),he(.044,.09,.1,.225,-.01,-.5,-.1,o),he(.02,.05,.125,.262,-.016,-.8,-.12,n)}else{for(let he=0;he<6;he++){let ne=new z(new sn(.014,.24+he%2*.1,4),o);ne.position.set(-.075+he*.03,.02-he%2*.02,-.115),ne.rotation.x=.7+he%2*.12,H.add(ne)}for(let he of[-1,1]){let ne=new z(new sn(.018,.09,5),n);ne.position.set(he*.085,.225,0),ne.rotation.z=he*-.35,H.add(ne)}}let q=(he,ne)=>{let w=new ze;w.position.set(he*(e?.36:.325),.615,.02),x.add(w);let b=new z(new pt(e?.1:.075,10,8),t);w.add(b);let V=(e?.46:.5)*ne,ie=new z(new We(e?.06:.04,e?.046:.031,V,8),t);ie.position.y=-V/2,w.add(ie);let ee=new ze;ee.position.y=-V,w.add(ee);let Q=new z(new pt(e?.058:.04,8,6),t);if(ee.add(Q),e){let Xe=new z(new sn(.024,.17,5),i);Xe.position.set(0,0,-.095),Xe.rotation.x=-2.3,ee.add(Xe)}let ue=(e?.52:.58)*ne,re=new z(new We(e?.05:.032,e?.034:.024,ue,8),t);re.position.y=-ue/2,ee.add(re);let fe=new ze;fe.position.y=-ue,ee.add(fe);let Ce=new z(new pt(e?.04:.028,8,6),t);fe.add(Ce);let Ne=new z(new $(e?.086:.064,.095,.038),t);Ne.position.y=-.05,fe.add(Ne);let oe=[],ft=4;for(let Xe=0;Xe<ft;Xe++){let ut=Xe-(ft-1)/2,gt=new ze;gt.position.set(ut*.026,-.095,.006),gt.rotation.z=ut*.14,fe.add(gt);let je=e?.14:.16,me=new z(new We(.013,.01,je,5),t);me.position.y=-je/2,gt.add(me);let F=new ze;F.position.y=-je,gt.add(F);let Me=e?.13:.15,Ee=new z(new We(.011,.007,Me,5),t);Ee.position.y=-Me/2,F.add(Ee);let Ve=e?.17:.14,Fe=new z(new sn(.014,Ve,5),i);Fe.position.y=-Me-Ve/2+.012,Fe.rotation.x=Math.PI,F.add(Fe),gt.userData.knuckle=F,oe.push(gt)}let $e=new ze;$e.position.set(-he*.05,-.032,.015),$e.rotation.z=-he*.95,fe.add($e);let Ge=e?.14:.13,Oe=new z(new We(.013,.009,Ge,5),t);Oe.position.y=-Ge/2,$e.add(Oe);let Ae=new z(new sn(.013,Ge*.85,5),i);return Ae.position.y=-Ge-Ge*.35,Ae.rotation.x=Math.PI,$e.add(Ae),{shoulder:w,elbow:ee,wrist:fe,fingers:oe,thumb:$e,side:he}},Lt=q(-1,e?1.12:1.04),Ue=q(1,1),He=e?1.18:1;return f.scale.setScalar(He),{group:f,hips:m,torso:x,neckG:B,head:H,jaw:J,jawBaseY:de,jawBaseZ:Se,eyeMat:u,eyeGlow:G,glowMat:te,eyes:W,bigEye:U,bigEyeBase:k,legL:g,legR:y,armL:Lt,armR:Ue,tongueRoot:Ie,tSegs:Ke,scale:He,headAim:e?{fwd:.54,y:2.28}:{fwd:.44,y:1.95}}}var ir=class{constructor(e,t,n={}){if(this.world=t,this.kind=n.kind||"roamer",this.guardian=this.kind==="guardian",this.exit=n.exit||null,this.rig=r1(this.kind),this.mesh=this.rig.group,this.eyeMat=this.rig.eyeMat,this.eyeGlow=this.rig.eyeGlow,this.glowMat=this.rig.glowMat,e.add(this.mesh),this.time=Math.random()*100,this.search=null,this.seed=Math.random()*6.283,this.phase=Math.random()*6,this.jawCur=.08,this.armReach=0,this.scareT=0,this.twitchT=0,this.nextTwitch=1.2+Math.random()*3.5,this.dark=0,this.eyeTarget=1,this.eyeBase=this.guardian?1:.8,this.guardian)this.x=this.exit.guard.x,this.z=this.exit.guard.z,this.y=5,this.homeX=this.x,this.homeZ=this.z,this.homeYaw=this.exit.guard.yaw,this.yaw=this.homeYaw,this.state="guard",this.alerted=!1,this.lungeCd=0,this.lungeT=0,this.attackCd=0,this.exhausted=!1,this.radius=.45,this.speed=0,this.aggro=0;else{let i=n.start||t.waypoints[n.startNode||0];this.node=n.startNode||0,this.x=i.x+(Math.random()-.5)*.6,this.z=i.z+(Math.random()-.5)*.6,this.y=ei(t,this.x,this.z),this.yaw=Math.random()*Math.PI*2,this.targetNode=t.graph[this.node][Math.floor(Math.random()*t.graph[this.node].length)]||this.node,this.prevNode=this.node,this.state="wander",this.radius=.4,this.speed=0,this.growlT=2+Math.random()*6,this.footT=0,this.detectT=0,this.lostT=0,this.stuckT=0,this.lastX=this.x,this.lastZ=this.z,this.attackCd=0,this.lungeAnim=0,this.returnNode=null}this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}_face(e,t,n,i=8){if(Math.abs(e)+Math.abs(t)<1e-4)return;let o=Math.atan2(e,t)-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,n*i)}_moveToward(e,t,n,i){let r=e-this.x,o=t-this.z,a=Math.hypot(r,o);if(a<.001)return this.speed=0,a;let l=r/a,c=o/a,u=Math.min(a,n*i),h={x:this.x,z:this.z};Sa(this.world,h,l*u,c*u,this.radius,1.8,this.y),h.z<nr&&(this.y<.35&&this.z>=nr?h.z=nr:h.z=Math.max(h.z,nr));let f=Math.hypot(h.x-this.x,h.z-this.z);return this.x=h.x,this.z=h.z,this.y=ei(this.world,this.x,this.z),this._face(r,o,i,this.state==="chase"?10:5),this.speed=i>0?f/i:0,a}scare(){this.scareT=1,this.jawCur=.85,this._applyPose(.016)}beginSearch(e){this.search={booth:e,phase:"approach",t:0,soundT:.6},this.state="search",this.speed=2.4,this.attackCd=0,this.lostT=0}endSearch(e){this.search&&(this.search.phase="leave",this.search.t=0,this.search.success=!!e,this.speed=0,e&&(this.state="return",this.returnNode=null,this.lostT=0,this.growlT=1.5))}_updateSearch(e,t){let n=this.search;if(!n)return;let i=n.booth;if(n.t+=e,n.soundT-=e,n.phase==="approach")this._moveToward(i.standX,i.standZ,2.6,e)<.24&&(n.phase="inspect",n.t=0,this.speed=0,this._face(i.x-this.x,i.z-this.z,e,14),t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="inspect")this.speed=0,this._face(i.x-this.x,i.z-this.z,e,7),n.soundT<=0&&(n.soundT=1.8+Math.random()*1.6,t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="leave")if(this.speed=0,n.success){let o=Math.atan2(i.x-this.x,i.z-this.z)+Math.PI+Math.sin(n.t*1.4)*.5-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,e*2.2),n.t>1.3&&(this.search=null,this.state="return",this.returnNode=null,this.lostT=0)}else n.t>.45&&(this.search=null)}_applyPose(e){let t=this.rig,n=this.guardian,i=this.state==="chase"||this.state==="lunge"||this.state==="retreat",r=this.scareT>0,o=this.phase;this.time+=e;let a=this.time,l=this.seed||0,c=Math.sin(o),u=Math.cos(o),h=Math.min(1.4,this.speed/1.5),f=this.search,p=!!(f&&f.phase==="inspect"),g=!!(f&&f.phase==="leave"),y=i?n?.8:.88:n?.42:.52,m=n?.3:.62;t.legL.hip.rotation.x=c*y*h-(i?.22:.02),t.legR.hip.rotation.x=-c*y*(1-m*.55)*h-(i?.16:.07),t.legL.hip.rotation.z=-.05,t.legR.hip.rotation.z=.08,t.legL.knee.rotation.x=Math.max(0,-c)*.95*h+.08+(i?.22:0),t.legR.knee.rotation.x=Math.max(0,c)*(i?.85:.45)*h+.2+(i?.22:0),t.legL.ankle.rotation.x=-Math.max(0,c)*.32*h-(i?.05:0),t.legR.ankle.rotation.x=.26-Math.max(0,-c)*.08*h;let d=Math.abs(u)*(i?.085:.045)*h,x=Math.sin(a*1.4+l)*(n?.014:.01);t.hips.position.y=1.02+d+x-(i?n?.04:.07:n?0:.02),t.hips.rotation.z=c*(n?.05:.12)*h+(n?0:.055)+Math.sin(a*.7+l)*.025,t.hips.rotation.y=-c*.1*h,t.hips.rotation.x=i?.1:.02;let _=(n?.22:.2)+Math.sin(a*.9+l)*.04+h*.1*(n?1:.8);i&&(_+=n?.34:.44),r&&(_=.34),p&&(_=.34+Math.sin(a*1.2)*.04),t.torso.rotation.x=_,t.torso.rotation.z=(n?0:.12)+c*(n?.08:.14)*h+Math.sin(a*.6+l)*.04,t.torso.rotation.y=c*(i?.2:.12)*h,p&&(t.torso.rotation.z=Math.sin(a*.7+l)*.07,t.torso.rotation.y=Math.sin(a*.9)*.1),this.nextTwitch-=e,this.nextTwitch<=0&&(this.nextTwitch=1+Math.random()*4,this.twitchT=.14+Math.random()*.24),this.twitchT>0&&(this.twitchT-=e);let T=this.twitchT>0,A,M,S,B,E,R;if(p)A=.42+Math.sin(a*1.1)*.06,S=Math.sin(a*.9+l)*.34+(T?Math.cos(a*55)*.16:0),M=Math.sin(a*1.4+l)*.22,B=-.28+Math.sin(a*.8)*.08,R=-.3+Math.sin(a*1.6+l)*.3+(T?Math.sin(a*70)*.22:0),E=Math.sin(a*2.1+l)*.3;else if(g)A=.14,S=f&&f.success?.4:.1,M=Math.sin(a*2.4)*.5,B=0,R=f&&f.success?.35:.2,E=Math.sin(a*3.1)*.5;else if(r)A=-.12+Math.sin(a*62)*.03,S=(n?.05:-.16)+Math.sin(a*62)*.04,M=Math.sin(a*51)*.08,B=-.26+Math.sin(a*73)*.04,R=(n?.05:-.12)+Math.cos(a*67)*.07,E=Math.sin(a*88)*.1;else if(i)A=.6+Math.sin(a*9)*.06,S=(n?.12:-.22)+Math.sin(o)*.12,M=Math.sin(o*.5)*.14,B=-.58+Math.sin(a*21)*.07,R=(n?.1:-.24)+Math.sin(a*13)*.16+(T?Math.sin(a*80)*.2:0),E=Math.sin(a*17)*.12;else{let O=n?.14:.46;A=(n?.12:.3)+Math.sin(a*.8+l)*.12+(T?Math.sin(a*70)*.1:0),S=-(O+Math.sin(a*.47+l)*(n?.08:.16))+(T?Math.cos(a*60)*.18:0),M=Math.sin(a*.6+l)*(n?.25:.35),B=(n?-.06:.2)+Math.sin(a*1.1)*.06,R=(n?.05:-.5)+Math.sin(a*.43+l)*.14+(T?Math.cos(a*75)*.3:0),E=Math.sin(a*.63+l)*(n?.22:.3)+(this.alerted&&n?.22:0)}t.neckG.rotation.set(A,M,S),t.head.rotation.set(B,E,R);let H=r?1:i?.95:this.alerted&&n?.45:0;this.armReach+=(H-this.armReach)*Math.min(1,e*7);let Y=this.armReach;if(p){let O=Math.sin(a*2.6+l)*.07;t.armL.shoulder.rotation.x=-1.08+O,t.armR.shoulder.rotation.x=-1.02-O,t.armL.shoulder.rotation.z=-(.36+Math.sin(a*1.7)*.08),t.armR.shoulder.rotation.z=.36-Math.sin(a*1.7)*.08,t.armL.elbow.rotation.x=-.82+Math.sin(a*1.9)*.12,t.armR.elbow.rotation.x=-.78+Math.cos(a*2.1)*.12,t.armL.elbow.rotation.z=-.16,t.armR.elbow.rotation.z=.16,t.armL.wrist.rotation.x=-.3+Math.sin(a*5.2)*.2,t.armR.wrist.rotation.x=-.3+Math.cos(a*4.7)*.2,t.armL.wrist.rotation.z=Math.sin(a*2.3)*.18,t.armR.wrist.rotation.z=Math.cos(a*2.1)*.18}else if(r){let O=Math.sin(a*55)*.07;t.armL.shoulder.rotation.x=-1.55+O,t.armR.shoulder.rotation.x=-1.45-O,t.armL.shoulder.rotation.z=-.72,t.armR.shoulder.rotation.z=.78,t.armL.elbow.rotation.x=-.5,t.armR.elbow.rotation.x=-.42,t.armL.elbow.rotation.z=-.2,t.armR.elbow.rotation.z=.22,t.armL.wrist.rotation.x=-.5,t.armR.wrist.rotation.x=-.55,t.armL.wrist.rotation.z=0,t.armR.wrist.rotation.z=0}else if(i){let O=Math.sin(o);t.armL.shoulder.rotation.x=-1.25+O*.62,t.armR.shoulder.rotation.x=-1.25-O*.62,t.armL.shoulder.rotation.z=-(.34+Math.abs(O)*.2),t.armR.shoulder.rotation.z=.34+Math.abs(O)*.2,t.armL.elbow.rotation.x=-.55-(1-O)*.2,t.armR.elbow.rotation.x=-.55-(1+O)*.2,t.armL.elbow.rotation.z=-.18,t.armR.elbow.rotation.z=.18,t.armL.wrist.rotation.x=-.45+Math.sin(a*17)*.12,t.armR.wrist.rotation.x=-.45+Math.cos(a*15)*.12,t.armL.wrist.rotation.z=0,t.armR.wrist.rotation.z=0}else{let O=Math.sin(o-.7)*.42*h,W=Math.sin(a*1.25+l)*.05,te=(n?-.16:-.08)+W+O*(Y>.3?.25:1),G=-1.2-Math.sin(o*2)*.1;t.armL.shoulder.rotation.x=te*(1-Y)+G*Y,t.armR.shoulder.rotation.x=(te+Math.sin(a*.9)*.04)*(1-Y)+(G-.08)*Y;let J=(n?.2:.1)+Y*.3+Math.sin(a*.8+l)*.04;t.armL.shoulder.rotation.z=-(J+.04),t.armR.shoulder.rotation.z=J,t.armL.elbow.rotation.x=-.12-Y*.55+Math.sin(o*.5)*.05,t.armR.elbow.rotation.x=-.18-Y*.5+Math.sin(o*.5+1.2)*.05,t.armL.elbow.rotation.z=-.06,t.armR.elbow.rotation.z=.06,t.armL.wrist.rotation.x=-.15-Y*.3+Math.sin(a*1.7)*.1,t.armR.wrist.rotation.x=-.19-Y*.3+Math.cos(a*1.5)*.1,t.armL.wrist.rotation.z=Math.sin(a*1.1)*.1,t.armR.wrist.rotation.z=Math.cos(a*1.3)*.1}let se=p?-.34+Math.sin(a*4.2)*.26:r?-.72+Math.sin(a*47)*.08:i?-.42+Math.sin(a*19)*.22:n&&this.alerted?-.5+Math.sin(a*3.4)*.18:-.14+Math.sin(a*2.1)*.15,P=p?.16:r?.22:i?.12:.02;for(let[O,W]of[[t.armL,-1],[t.armR,1]]){for(let te=0;te<O.fingers.length;te++){let G=O.fingers[te];G.rotation.x=se+Math.sin(a*3.1+te*1.7)*.09,G.rotation.z=(te-(O.fingers.length-1)/2)*P+W*.04,G.userData.knuckle.rotation.x=se*.95-.08}O.thumb.rotation.x=se*.7}let I=.1+Math.sin(a*1.1)*.03;p&&(I=.32+Math.sin(a*2.6)*.1),g&&(I=.16),this.alerted&&n&&!i&&(I=.3+Math.sin(a*3.4)*.08),i&&(I=.62+Math.sin(a*11)*.16),this.state==="lunge"&&(I=.85+Math.sin(a*24)*.1),r&&(I=1.14+Math.sin(a*38)*.07),this.jawCur+=(I-this.jawCur)*Math.min(1,e*12),t.jaw.rotation.x=this.jawCur,t.jaw.position.y=t.jawBaseY-this.jawCur*.035,t.jaw.position.z=t.jawBaseZ+this.jawCur*.02;let L=Math.max(0,Math.min(.75,(this.jawCur-.2)*.9));t.tongueRoot.rotation.x=.75-L*.95+Math.sin(a*5.3)*.12,t.tongueRoot.rotation.y=Math.sin(a*3.1)*.25;for(let O=0;O<t.tSegs.length;O++)t.tSegs[O].rotation.x=(O===0?.1:-.16)+Math.sin(a*(4.2+O*.9)+O)*.14+L*.08;let N=(this.alerted?1:0)*(n?1:0)+(i?1:0)+(r?1:0)+(p?1:0),U=this.dark||0,k=n?.5:.42;if(this.glowMat){this.glowMat.opacity=Math.min(1,k+N*.32+U*.32+Math.sin(a*5)*.05);let O=1+U*.7+N*.35+(r?.3:0);this.eyeGlow.scale.set((n?.5:.42)*O,(n?.25:.2)*O*(1+(r?.35:0)),1)}if(this.eyeMat)if(n){let O=this.alerted||i||r?1:.55;this.eyeMat.color.setRGB(1,.72+.28*O,.66+.34*O)}else this.eyeMat.color.setRGB(.86+U*.1+N*.04,1,.9);if(t.bigEye){let O=1+(r?.18:0)+(i?.06:0)+Math.sin(a*7)*.02;t.bigEye.scale.set(t.bigEyeBase.x*O,t.bigEyeBase.y*O,t.bigEyeBase.z*O)}}_animate(e){let t=this.speed>.15,n=this.state==="chase"||this.state==="lunge";this.phase+=e*(t?(n?10.5:6.2)*Math.min(1.4,.55+this.speed*.24):1.35),this._applyPose(e)}update(e,t){let n=t.player,i=t.cb,r=n.x,o=n.y,a=n.z,l=a<dd&&o<1;this.dark=t.dark||0;let c=Math.hypot(r-this.x,a-this.z);if(this.lungeAnim=Math.max(0,this.lungeAnim-e),this.attackCd>0&&(this.attackCd-=e),this.frozen){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.scareT>0){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.search){this._updateSearch(e,t),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.guardian){let y=c<25&&rh(this.world,this.x,7.1,this.z,r,o+1.5,a);if(this.lungeCd>0&&(this.lungeCd-=e),this.state==="guard")if(c<9.6&&y)this.alerted||(this.alerted=!0,this.eyeTarget=3,i.onBlocked(this.exit),i.onGrowl(this,!0)),this._face(r-this.x,a-this.z,e,4),c<6.4&&this.lungeCd<=0?(this.state="lunge",this.lungeT=1.25,this.lungeCd=2.6,this.lungeAnim=1,i.onGrowl(this,!1)):c>14&&(this.alerted=!1),this.speed=0;else{let m=this.homeX-this.x,d=this.homeZ-this.z;Math.hypot(m,d)>.15?this._moveToward(this.homeX,this.homeZ,2.6,e):(this.speed=0,this._face(Math.sin(this.homeYaw),Math.cos(this.homeYaw),e,3)),this.alerted&&c>14&&(this.alerted=!1)}else if(this.state==="lunge"){this.lungeT-=e;let m=this._moveToward(r,a,5.4,e);if(m<1.55&&this.attackCd<=0&&!l){let d=(r-this.x)/(m||1),x=(a-this.z)/(m||1);i.onAttack(38,d,x,"guardian",this),this.attackCd=1.5,this.lungeT=.2}(this.lungeT<=0||m<1)&&(this.state="retreat")}else this.state==="retreat"&&this._moveToward(this.homeX,this.homeZ,3.4,e)<.4&&(this.state="guard",this.eyeTarget=this.alerted?3:1);this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}let u=this.y+1.65;this.detectT-=e,this.growlT-=e,this.footT-=e,this.detectT<=0&&(this.detectT=.18,this._los=!l&&c<26?rh(this.world,this.x,u,this.z,r,o+1.4,a):!1,this._distP=c);let h=this._distP!==void 0?this._distP:c,f=10.5+(n.sprinting?3.2:0)+(n.exhausted?1.5:0),p=!l&&h<f&&this._los;if(this.state==="wander"||this.state==="return"?(p||!l&&h<2.4)&&(this.state="chase",this.lostT=0,i.onGrowl(this,!1)):this.state==="chase"&&(p?this.lostT=0:this.lostT+=e,(h>24||this.lostT>4.5)&&(this.state="return",this.returnNode=null,this.lostT=0)),this.state==="wander"||this.state==="return"){let g,y=d=>{let x=this.world.waypoints[d];return!!x&&x.z<8&&Math.abs(x.x)<12},m=d=>{let x=(this.world.graph[d]||[0]).filter(A=>!y(A));x.length||(x=[d]);let _=x.filter(A=>A!==this.prevNode),T=_.length?_:x;return T[Math.floor(Math.random()*T.length)]};if(this.state==="return"&&this.returnNode===null){let d=0,x=1e9;for(let _=0;_<this.world.waypoints.length;_++){let T=this.world.waypoints[_];if(T.z<16&&this.y>2.5)continue;let A=(T.x-this.x)**2+(T.z-this.z)**2;A<x&&!y(_)&&(x=A,d=_)}this.returnNode=d,this.targetNode=d}this.state==="wander"?((this.targetNode===void 0||this.targetNode===null||y(this.targetNode))&&(this.targetNode=m(this.node)),g=this.world.waypoints[this.targetNode],this._moveToward(g.x,g.z,1.55,e)<.65&&(this.prevNode=this.node,this.node=this.targetNode,this.targetNode=m(this.node))):(g=this.world.waypoints[this.returnNode],this._moveToward(g.x,g.z,2.4,e)<.8&&(this.node=this.returnNode,this.targetNode=m(this.node),this.returnNode=null,this.state="wander"))}else if(this.state==="chase"){let g=this._moveToward(r,a<nr?nr:a,3.85,e);if(c<1.55&&this.attackCd<=0&&!l&&a>=dd){let y=(r-this.x)/(c||1),m=(a-this.z)/(c||1);i.onAttack(26,y,m,"roamer",this),this.attackCd=1.6,this.lungeAnim=.6,this.speed=0}}if(this.stuckT+=e,this.stuckT>1.2){if(Math.hypot(this.x-this.lastX,this.z-this.lastZ)<.25)if(this.state==="wander"){let y=this.world.graph[this.node]||[0];this.targetNode=y[Math.floor(Math.random()*y.length)]}else this.state==="return"&&this.returnNode!==null&&(this.returnNode=null);this.lastX=this.x,this.lastZ=this.z,this.stuckT=0}this.growlT<=0&&c<20&&(this.growlT=5+Math.random()*6,i.onGrowl(this,!1)),this.footT<=0&&this.speed>.4&&(this.footT=this.state==="chase"?.32:.52,c<16&&i.onFootstep(this)),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}};var it=(s,e,t)=>Math.max(e,Math.min(t,s));var Ct=(s,e,t,n)=>s+(e-s)*Math.min(1,n*t),Pt=(s,e)=>s+Math.random()*(e-s),le=s=>document.getElementById(s),o1=s=>1-Math.pow(1-it(s,0,1),3);function Td(s){s=Math.max(0,Math.floor(s));let e=Math.floor(s/60),t=s%60;return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}var a1=3.35,l1=6.7,ph=1.5,c1=20,h1=6.3,Kr=1.65,u1=.36,f1=1.8,cr=100,d1=19,p1=27,hr=100,_h=60,bd=10,Ca=74,m1=84,g1=.46,Sd=Oi?1.5:2,y1=Oi?{minShort:540,maxLong:1080,taps:3}:{minShort:720,maxLong:1560,taps:6},ls=Ca;function wd(s){if(s>=1)return Ca;let e=it((1-s)/(1-g1),0,1);return Ca+(m1-Ca)*e}var Bt={BRAKE:1.6,STOP:6.6,CHIME:6.9,DOOR:7.7,UNLOCK:8.2,TIMEOUT:99999};function vh(s){if(s<Bt.BRAKE)return 27;if(s>=Bt.STOP)return 0;let e=it((s-Bt.BRAKE)/(Bt.STOP-Bt.BRAKE),0,1);return 27*(1-e*e*(3-2*e))}var Fi=le("gl");Fi.addEventListener("webglcontextlost",s=>{s.preventDefault()});Fi.addEventListener("webglcontextrestored",()=>{try{tn.traverse(s=>{let e=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let t of e)for(let n of["map","emissiveMap"]){let i=t[n];i&&i.image&&typeof i.image.getContext=="function"&&(i.needsUpdate=!0)}})}catch{}});var Dt=new Nr({canvas:Fi,antialias:!1,powerPreference:"high-performance",stencil:!1});Dt.setPixelRatio(Math.min(window.devicePixelRatio||1,Sd));Dt.outputColorSpace=lt;Dt.toneMapping=$n;Dt.autoClear=!0;var tn=new Xs;tn.background=new De(131844);tn.fog=new Zo(263690,.017);var at=new Ht(wd(window.innerWidth/Math.max(1,window.innerHeight)),window.innerWidth/Math.max(1,window.innerHeight),.05,110);at.rotation.order="YXZ";tn.add(at);var cs=new $s(16771528,30,28,Math.PI/5.6,.62,1.45);cs.position.set(.22,-.16,.05);cs.target.position.set(0,-.1,-6);at.add(cs);at.add(cs.target);var Ua=new Qn(16770764,.55,4.5,2);Ua.position.set(0,0,.1);at.add(Ua);var ni=new Ma(Dt,y1),yd=new _a(Dt),ye=new va;function ur(){let s=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),t=s/e;at.aspect=t,ls=wd(t),at.fov=ls,at.updateProjectionMatrix();let n=Math.min(window.devicePixelRatio||1,Sd);Dt.getPixelRatio()!==n&&Dt.setPixelRatio(n),ni.setSize(s,e),ni.resetHistory()}window.addEventListener("resize",ur);window.addEventListener("orientationchange",()=>{ur(),setTimeout(ur,180)});window.addEventListener("pageshow",()=>ur());ur();var ge="loading",Hn=!1,we=0,$t=0,mh=performance.now()/1e3,ae=null,xt=[],gh=new Set,Mh={},Fn=!1,Ad=!1,sr=[],kt={startTime:0,blockedFound:0,vendUses:0,escapeTime:0,escapeExit:0,escapeHp:100,escapeMaxHp:100},Xn={active:!1,monster:null,t:0},Cn={active:!1,exit:null,fromX:0,fromY:0,fromZ:0,yaw:0,dirX:0,dirZ:0},v={x:0,y:0,z:-1.05,vx:0,vz:0,vy:0,yaw:Math.PI,pitch:0,onGround:!0,hp:hr,maxHp:hr,stamina:cr,maxStamina:cr,exhausted:!1,buffUntil:0,sprinting:!1,bob:0,bobAmt:0,dmgFlash:0,shake:0,lastDamageT:-100,footT:0,yawVel:0,pitchVel:0,prevYaw:Math.PI,prevPitch:0,exhaustFx:0,speedCur:0,rollZ:0,fallV:0,deadT:0,winT:0,introT:0,introSway:1,deadYaw:0,deadPitch:0},ce={mode:"on",nextOutage:24,flickerSeq:[],flickerIdx:0,flickerTimer:0,flickerOn:!0,offT:0,restoreT:0,restoreDur:2.6,factor:{platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},lampRestoreDelay:new Map,blackoutSmoothed:0,restoreTick:0},nt={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:0,power:0,exposure:1},Hi=0,Mt=0,Pa=0,as=0,rr=0,La=0,yi={need:4,period:1.05,winStart:.7,winEnd:1.08},_e={active:!1,booth:null,baseYaw:0,search:null,mini:null,safeUntil:0,cooldownUntil:0,uiMode:"idle"},or=null,en={},ti={x:0,y:0},Na=!1,yh=null,jr=!1,xd=.0022;function Ha(){for(let s in en)en[s]=!1;if(ti.x=0,ti.y=0,Na=!1,yh)try{yh()}catch{}}window.addEventListener("keydown",s=>{if(s.code==="Space"&&s.preventDefault(),s.code==="Space"&&_e.mini&&_e.mini.active){wh();return}en[s.code]=!0,s.code==="KeyE"&&Ah()});window.addEventListener("pointerdown",s=>{_e.mini&&_e.mini.active&&(s.preventDefault(),wh())},!0);window.addEventListener("keyup",s=>{en[s.code]=!1});function _d(){if(ye.unlock(),Fn){hs(!1);return}hs(!1),(ge==="playing"||ge==="intro")&&Fa()}function Rd(){Ha(),ae&&(ye.resume(),!Fn&&(ge==="playing"||ge==="intro")&&!jr&&hs(!0))}window.addEventListener("blur",()=>{Ha()});window.addEventListener("pagehide",()=>{Ha()});document.addEventListener("visibilitychange",()=>{document.hidden?Ha():Rd()});window.addEventListener("focus",()=>{Rd()});document.addEventListener("pointerlockchange",()=>{jr=document.pointerLockElement===Fi,!Fn&&ge==="playing"&&hs(!jr)});document.addEventListener("pointerlockerror",()=>{});Fi.addEventListener("click",()=>{document.hidden||(ye.resume(),!Fn&&(ge==="playing"||ge==="intro")&&!jr&&!Hn&&Fa())});Fi.addEventListener("touchstart",()=>{document.hidden||ye.resume()},{passive:!0});document.addEventListener("mousemove",s=>{jr&&(ge!=="playing"&&ge!=="intro"||(v.yaw-=s.movementX*xd,v.pitch-=s.movementY*xd,v.pitch=it(v.pitch,-1.45,1.45)))});function Fa(){if(!Fn&&!window.__SE_NOLOCK__)try{let s=Fi.requestPointerLock&&Fi.requestPointerLock();s&&s.catch&&s.catch(()=>{})}catch{}}function En(s,e){sr.push({t:we+s,fn:e})}var x1=0;function ar(s,e=3.2,t=""){let n=le("toast-wrap");if(!n)return;let i=document.createElement("div");for(i.className="toast "+t,i.textContent=s,n.appendChild(i),x1++;n.children.length>4;)n.removeChild(n.firstChild);sr.push({t:we+e,fn:()=>{i.classList.add("out"),setTimeout(()=>i.remove(),500)}})}function Cd(s,e){let t=le(s);t&&(t.innerHTML=e.map(([n,i])=>`<div class="row"><span>${n}</span><b>${i}</b></div>`).join(""))}function ka(){gh=new Set;for(let e of ae.exits)e.hasMonster=!1,e.blocked=!1,e.discovered=!1,e.signMat.map=e.texGreen,e.signMat.needsUpdate=!0,e.lampMat.emissive.setHex(13172696),e.lampMat.emissiveIntensity=e.lampBaseEmissive;let s=[1,2,3,4,5];for(let e=s.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}for(let e=0;e<3;e++){gh.add(s[e]);let t=Mh[s[e]];t.hasMonster=!0}}function za(){for(let e of xt)tn.remove(e.mesh);xt=[];for(let e of ae.exits){if(!e.hasMonster)continue;let t=new ir(tn,ae,{kind:"guardian",exit:e});t.exitIndex=e.id,e.guardian=t,xt.push(t)}let s=[0,5,20,25,29];for(let e of s){let t=new ir(tn,ae,{kind:"roamer",startNode:e});xt.push(t)}}function Eh(){le("death").classList.remove("on"),le("win").classList.remove("on"),le("pause").classList.remove("on"),le("title").classList.remove("on");let s=le("exit-tracker");if(s){s.innerHTML="";for(let t=1;t<=5;t++){let n=document.createElement("span");n.className="exit-chip",n.id="exit-chip-"+t,n.textContent=t,s.appendChild(n)}}let e=le("letterbox");e&&e.classList.remove("on")}function Th(s){ye.stopTrainRumble(),ye.stopWind(),ye.stopClockTick(!0),ye.stopFlickerBed(!0),ye.stopVoices(null,.08),v.hp=hr,v.maxHp=hr,v.stamina=cr,v.maxStamina=cr,v.exhausted=!1,v.buffUntil=0,v.sprinting=!1,v.vx=v.vz=v.vy=0,v.onGround=!0,v.dmgFlash=0,v.shake=0,v.lastDamageT=-100,v.exhaustFx=0,v.deadT=0,v.winT=0,v.introT=0,v.introSway=1,v.pitch=0,v.rollZ=0,s||(v.x=0,v.y=0,v.z=-1.05,v.yaw=Math.PI),at.fov=ls,at.updateProjectionMatrix(),sr=[],ce.mode="on",ce.nextOutage=we+24,ce.flickerSeq=[],ce.flickerIdx=0,ce.flickerTimer=0,ce.flickerOn=!0,ce.offT=0,ce.restoreT=0,ce.factor={platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},ce.blackoutSmoothed=0,Hi=0,Mt=0,Pa=0,as=0,rr=0,La=0,nt.chase=0,nt.heart=0,Xn={active:!1,monster:null,t:0},Cn.active=!1,kt.startTime=0,kt.blockedFound=0,kt.vendUses=0;for(let i of ae.vending)i.cooldownUntil=0,i.can.visible=!1,i.dispenseAnim=0,i.flap&&(i.flap.rotation.x=0);if(bh=null,ae.doorCollider.enabled=!0,ae.trainDoor.open=0,ae.trainDoor.target=0,ae.trainDoor.openAmount=0,ae.trainDoor.left.position.x=-.475,ae.trainDoor.right.position.x=.475,ae.tunnel){ae.tunnel.tex.offset.x=0,ae.tunnel.mat.color.setScalar(.18);for(let i of ae.tunnel.doorMats||[])i.color.setScalar(.18)}ae.mirror&&(ae.mirror.visible=!0),le("toast-wrap").innerHTML="",M1();let e=le("letterbox");e&&e.classList.remove("on"),le("buff-bar").classList.remove("on"),le("vend-bar").classList.remove("on"),le("prompt").classList.remove("on"),_e.active&&_1(),_e.search=null,_e.mini=null,_e.safeUntil=0,_e.cooldownUntil=0,_e.uiMode="idle";let t=le("hide-ui");t&&(t.classList.remove("on"),t.classList.remove("rhythm-on")),document.body.classList.remove("hiding");let n=le("stamina-box");n&&(n.classList.add("is-full"),n.classList.remove("exhausted"))}function _1(){_e.active=!1,_e.booth=null,_e.mini=null,_e.search=null,document.body.classList.remove("hiding");let s=le("hide-ui");s&&(s.classList.remove("on"),s.classList.remove("rhythm-on"));let e=le("btn-use");e&&(e.textContent="\uC0AC\uC6A9",e.classList.remove("ready"))}function v1(){ge="title",le("loading").classList.remove("on"),le("title").classList.add("on"),le("hud").classList.remove("on"),le("touch-ui").classList.remove("on"),ae.mirror&&(ae.mirror.visible=!0),ni.resetHistory()}function Pd(){ye.unlock(),ye.uiBeep(660,.1),Eh(),Th(!1),ka(),za(),ge="intro",v.introT=0,as=1,le("title").classList.remove("on"),le("hud").classList.add("on"),Fn&&le("touch-ui").classList.add("on"),Fa();let s=le("letterbox");s&&s.classList.add("on"),ye.play("train_arrive",{volume:.55}),(window.__SE_DBG__||{}).noAudio||ye.startTrainRumble(),ae.trainLight&&(ae.trainLight.intensity=3.4),Ra("2004.08.17  00:17 \u2014 \uC544\uC624\uBC14\uD589 \uB9C9\uCC28","\uC5B4\uB450\uC6B4 \uD130\uB110\uC744 \uB2EC\uB9AC\uACE0 \uC788\uB2E4. \uAC1D\uCC28\uAC00 \uB35C\uCEF9\uAC70\uB9B0\uB2E4...",2.7),En(2.9,()=>Ra("\xAB\uB2E4\uC74C \uC5ED\uC740 \uC544\uC624\uBC14\uC5ED. \uC544\uC624\uBC14\uC5ED \uC885\uCC29\uC5ED\uC785\uB2C8\uB2E4.\xBB","\uC18D\uB3C4\uAC00 \uC904\uC5B4\uB4E4\uBA70 \uBC14\uAE65 \uBD88\uBE5B\uC774 \uB290\uB824\uC9C4\uB2E4...",3.5)),En(Bt.BRAKE,()=>ye.play("brake",{volume:.68})),En(Bt.STOP,()=>{ye.stopTrainRumble(),ye.stopVoices("brake",.4),ye.stopVoices("train_arrive",.8),Ra("\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5 \u2014 00:17 AM","\uCD5C\uC885 \uC5F4\uCC28\uAC00 \uB9C9 \uB3C4\uCC29\uD588\uB2E4. \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uC788\uB2E4...",2)}),En(Bt.DOOR,()=>{ae.trainDoor.setOpen(1),ae.doorCollider.enabled=!1,ye.play("train_door",{volume:.95}),Mt=.22,s&&s.classList.remove("on"),Ra("\uBB38\uC774 \uC5F4\uB838\uB2E4 \u2014 \uC2B9\uAC15\uC7A5\uC73C\uB85C \uB0B4\uB824\uAC00\uB77C","\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C",4.2)})}var xh=0;function Ra(s,e,t){let n=le("intro-main"),i=le("intro-sub"),r=le("intro-text");if(!n)return;n.textContent=s,i.textContent=e||"",r.classList.add("on"),ye.startClockTick({volume:.55});let o=++xh;En(t||3,()=>{o===xh&&(r.classList.contains("on")&&r.classList.remove("on"),ye.stopClockTick())})}function M1(){let s=le("intro-text");s&&s.classList.remove("on"),xh++,ye.stopClockTick()}function E1(){if(ye.unlock(),Eh(),Th(!1),ka(),za(),ge="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,ae.doorCollider.enabled=!1,ae.trainDoor.open=1,ae.trainDoor.target=1,ae.trainDoor.openAmount=1,ae.trainDoor.left.position.x=-.475-.95,ae.trainDoor.right.position.x=.475+.95,as=0,ae.tunnel){ae.tunnel.mat.color.setScalar(.18);for(let s of ae.tunnel.doorMats||[])s.color.setScalar(.18)}le("title").classList.remove("on"),le("hud").classList.add("on"),Fn&&le("touch-ui").classList.add("on")}function Ia(){if(ye.unlock(),Eh(),Th(!1),ka(),za(),ge="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,ae.doorCollider.enabled=!1,ae.trainDoor.open=1,ae.trainDoor.target=1,ae.trainDoor.openAmount=1,ae.trainDoor.left.position.x=-.475-.95,ae.trainDoor.right.position.x=.475+.95,ae.tunnel){ae.tunnel.mat.color.setScalar(.18);for(let s of ae.tunnel.doorMats||[])s.color.setScalar(.18)}as=.8,kt.startTime=we,le("hud").classList.add("on"),Fn&&le("touch-ui").classList.add("on"),Fa(),Od("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),ar("\uB2E4\uC2DC \uB3C4\uC804 \u2014 \uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544\uB77C",4)}function hs(s){if(ge!=="playing"&&ge!=="intro"){Hn=!1;return}Hn=s,le("pause").classList.toggle("on",s)}function Ld(s,e){if(ge!=="playing"&&ge!=="intro")return;ge="dead",v.deadT=0,le("hud").classList.remove("on"),Mt=.6,v.dmgFlash=1,ye.play("jumpscare",{volume:1}),ye.play("power_down",{volume:.55});try{document.exitPointerLock&&document.exitPointerLock()}catch{}let t=we-(kt.startTime||we);if(Cd("stats-death",[["\uC0DD\uC874 \uC2DC\uAC04",Td(t)],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${kt.blockedFound}\uACF3`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${kt.vendUses}\uD68C`]]),Xn={active:!1,monster:null,t:0},e&&e.mesh){let n=v.x-e.x,i=v.z-e.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r,l=1.22*(e.guardian?1.16:1);e.x=v.x-o*l,e.z=v.z-a*l,e.y=v.y,e.yaw=Math.atan2(o,a),e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.yaw;let c=e.rig&&e.rig.headAim||{fwd:e.guardian?.56:.42,y:e.guardian?2.2:1.86},u=c.fwd,h=e.y+c.y,f=e.x+o*u,p=e.z+a*u,g=f-v.x,y=p-v.z,m=Math.hypot(g,y)||.3;v.deadYaw=Math.atan2(-g,-y),v.deadPitch=Math.atan2(h-(v.y+Kr),m),e.scare(),Xn={active:!0,monster:e,t:0}}else v.deadYaw=v.yaw,v.deadPitch=v.pitch;le("death").classList.remove("on")}function T1(s){v.deadT+=s;let e=Xn;if(e.active&&e.monster){e.t+=s;let o=e.monster,a=it(e.t/.5,0,1),l=v.x-o.x,c=v.z-o.z,u=Math.hypot(l,c)||1,h=l/u,f=c/u;if(e.t<1.05){o.x+=h*s*.35,o.z+=f*s*.35,o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(h,f);let p=o.rig&&o.rig.headAim||{fwd:o.guardian?.56:.42,y:o.guardian?2.2:1.86},g=p.fwd,y=o.y+p.y,m=o.x+h*g,d=o.z+f*g,x=m-v.x,_=d-v.z,T=Math.hypot(x,_)||.3;v.deadYaw=Math.atan2(-x,-_),v.deadPitch=Math.atan2(y-(v.y+Kr),T),o.yaw=Math.atan2(-x,-_),o.update(s,{player:{x:v.x,y:v.y,z:v.z},cb:{}}),o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(h,f),Mt=Math.max(Mt,.55+.35*Math.sin(e.t*31)),v.dmgFlash=Math.max(v.dmgFlash,e.t<.14?1:.25+.2*Math.sin(e.t*27))}else o.mesh.visible=!1}let t=v.y+Kr-Math.min(1.25,Math.max(0,v.deadT-1)*1.9),n=0,i=0,r=0;if(Xn.active&&Xn.t<1.1){let o=1-Math.max(0,Xn.t-.7)/.4;n=(Math.random()-.5)*.16*o,i=(Math.random()-.5)*.14*o,r=(Math.random()-.5)*.12*o;let a=it(Xn.t*7,0,1);at.fov=ls-16*a}else at.fov=ls;at.updateProjectionMatrix(),at.position.set(v.x+n,t+i,v.z),at.rotation.set(v.deadPitch,v.deadYaw+(Xn.active&&Xn.t<1.1?(Math.random()-.5)*.08:0),r),v.deadT>1.55&&!le("death").classList.contains("on")&&le("death").classList.add("on")}function Id(s){if(ge!=="playing")return;ge="win",v.winT=0,le("hud").classList.remove("on"),Mt=.25;try{document.exitPointerLock&&document.exitPointerLock()}catch{}let e=Mh[s];kt.escapeTime=we-(kt.startTime||we),kt.escapeExit=s,kt.escapeHp=Math.ceil(v.hp),kt.escapeMaxHp=Math.round(v.maxHp);let t=e.cx+(e.axis==="x"?e.dir*1:0),n=e.cz+(e.axis==="z"?e.dir*1:0);Cn={active:!0,exit:e,fromX:t,fromY:5,fromZ:n,yaw:v.yaw,dirX:e.axis==="x"?e.dir:0,dirZ:e.axis==="z"?e.dir:0},ye.play("chime",{volume:.85}),ye.play("metal_creak",{volume:.22,rate:1.45}),ye.startWind(),v.yaw=Math.atan2(-Cn.dirX,-Cn.dirZ),Cn.yaw=v.yaw,v.pitch=.1,Cd("stats-win",[["\uD0C8\uCD9C \uC2DC\uAC04",Td(kt.escapeTime)],["\uD0C8\uCD9C\uD55C \uCD9C\uAD6C",`${s}\uBC88 \uCD9C\uAD6C`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${kt.vendUses}\uD68C`],["\uB0A8\uC740 \uCCB4\uB825",`${kt.escapeHp} / ${kt.escapeMaxHp}`],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${kt.blockedFound}\uACF3`]]),le("win").classList.remove("on")}function b1(s){v.winT+=s;let e=v.winT,t=Cn.exit;if(Cn.active&&t){let n=o1(it(e/2.1,0,1)),i=1.55*n,r=Math.min(5,i/7*5),o=Cn.fromX+Cn.dirX*i,a=Cn.fromZ+Cn.dirZ*i,l=Math.sin(e*13.5)*.035*(1-.5*n);at.position.set(o,5+Kr+r+l,a),at.rotation.set(.06+.3*n+Math.sin(e*2.2)*.025,Cn.yaw,Math.sin(e*7.5)*.018*(1-n)),at.fov=ls+9*n,at.updateProjectionMatrix(),e<2.1&&Math.floor((e-s)/.3)!==Math.floor(e/.3)&&ye.play("footsteps",{volume:.42,rate:Pt(.88,1.04)}),e>1.3&&Math.floor((e-s)*3.5)!==Math.floor(e*3.5)&&ye.play("chime",{volume:.14,rate:1.5})}e>2.35&&!le("win").classList.contains("on")&&le("win").classList.add("on")}function Dd(){if(ce.mode!=="on")return;ce.mode="flicker";let s=[],e=0,t=0;for(;e<1.5&&t++<30;){let n=Pt(.035,.13)+(s.length>4?.02:.05),i=Pt(.045,.16)+(s.length>8?.08:0);s.push({on:!0,d:n},{on:!1,d:i}),e+=n+i}ce.flickerSeq=s,ce.flickerIdx=0,ce.flickerTimer=s[0].d,ce.flickerOn=!0,ye.play("flicker_on",{volume:.6}),ye.startFlickerBed({volume:.78})}function vd(s){let e=ce.factor;if(ge==="playing"||ge==="intro"){if(ce.mode==="on")ge==="playing"&&we>ce.nextOutage&&Dd();else if(ce.mode==="flicker"){if(ce.flickerTimer-=s,ce.flickerTimer<=0)if(ce.flickerIdx++,ce.flickerIdx>=ce.flickerSeq.length)ce.mode="off",ce.offT=Pt(8.5,13.5),ce.flickerOn=!1,ye.stopFlickerBed(),ye.play("power_cut",{volume:1}),ye.play("power_down",{volume:.7}),Mt=.4,rr=Math.max(rr,.35);else{let i=ce.flickerSeq[ce.flickerIdx];ce.flickerOn=i.on,ce.flickerTimer=i.d,ye.setFlickerBed(i.on,i.on?Pt(.66,.84):Pt(.08,.2)),Mt=Math.max(Mt,.08)}}else if(ce.mode==="off"){if(ce.offT-=s,ce.offT<=0){ce.mode="restore",ce.restoreT=0,ce.restoreDur=2.7,ce.restoreTick=0,ce.lampRestoreDelay=new Map;for(let i of ae.lamps)ce.lampRestoreDelay.set(i,Pt(0,1.9));ye.play("flicker_on",{volume:.7}),ye.startFlickerBed({volume:.36})}}else if(ce.mode==="restore"){if(ce.restoreT+=s,ce.restoreTick-=s,ce.restoreTick<=0){ce.restoreTick=.16;let i=0;for(let r of ae.lamps){let o=ce.lampRestoreDelay.get(r)??.5;ce.restoreT>=o&&ce.restoreT<o+.18&&i++}i>0&&Math.random()<.8&&ye.play("switch_click",{volume:.22,rate:Pt(.9,1.1)})}ce.restoreT>ce.restoreDur&&(ce.mode="on",ce.nextOutage=we+Pt(20,36),ye.stopFlickerBed())}}if(ce.mode==="off")e.platform=e.concourse=e.restroom=e.stair=e.booth=0;else if(ce.mode==="flicker"){let i=ce.flickerOn?1:.012;e.platform=e.concourse=e.restroom=e.stair=e.booth=i}else ce.mode==="restore"?e.platform=e.concourse=e.restroom=e.stair=e.booth=0:e.platform=e.concourse=e.restroom=e.stair=e.booth=1;e.train=1,e.emergency=1;for(let i of ae.lamps){let r;if(i.group==="emergency")r=ce.mode==="flicker"?ce.flickerOn?1:.35:1;else if(i.group==="train")r=1;else if(ce.mode==="restore"){let o=ce.lampRestoreDelay.get(i)??.5;ce.restoreT<o?r=0:r=Math.sin(we*83+o*31)>.15||ce.restoreT>o+.55?1:.08}else ce.mode==="flicker"?(r=ce.flickerOn?1:.012,r>.5&&Math.random()<.05&&(r*=.35),ce.flickerOn&&Math.sin(we*47+i.name.length*2.3)<-.86&&(r=.25)):r=e[i.group]??1;i.localFlicker>0?(i.localFlicker-=s,Math.random()>.55&&(r*=.15)):ge==="playing"&&ce.mode==="on"&&i.flickerProne&&Math.random()<s*.32&&(i.localFlicker=Pt(.15,.5),ye.play3d("switch_click",{x:0,y:0,z:0},{volume:.16,range:18})),i.light&&(i.light.intensity=i.baseIntensity*r),i.mat.emissiveIntensity=Math.max(.03,i.baseEmissive*r)}for(let i of ae.exits)i.blocked?(i.lampMat.emissive.setHex(16726560),i.lampMat.emissiveIntensity=1.6+(ce.mode==="off"?-.4:0),i.portalMat&&i.portalMat.color.setHex(8003864)):(i.lampMat.emissiveIntensity=i.lampBaseEmissive*Math.max(.08,e.concourse),i.portalMat&&i.portalMat.color.setHex(13623538));let t=ce.mode==="off"?1:ce.mode==="flicker"?.55:ce.mode==="restore"?Math.max(0,.6-ce.restoreT*.35):0;ce.blackoutSmoothed=Ct(ce.blackoutSmoothed,t,8,s);let n=ce.blackoutSmoothed;for(let i of ae.emergencyLights||[]){let r=.3+n*1;ce.mode==="flicker"&&(r*=ce.flickerOn?1:.45),i.light.intensity=i.base*r}cs.intensity=(30+n*20)*(ge==="dead"?.45:ge==="intro"||ge==="title"?.55:1),Ua.intensity=.6+n*.3,cs.visible=!_e.active,Ua.visible=!0}function Da(s,e,t,n){if(!ae||!ae.gatedLights)return;let i=n==="playing"||n==="dead",r=n==="title"||n==="intro";for(let o of ae.gatedLights){let a=!0;switch(o.zone){case"platform":a=r||i&&t<14;break;case"concourse":a=i&&t>11;break;case"restroom":a=i&&s<-18&&t>27;break;case"stair":a=r||i&&t<17;break;case"emergency":a=ce.blackoutSmoothed>.15&&i;break;case"train":a=r;break;default:a=!0}o.light.visible=a}}function S1(){Da(v.x,v.y,v.z,ge)}function w1(s){if(ge!=="intro")return;let e=v.introT,t=vh(e),n=ae.tunnel,i=window.__SE_DBG__||{};if(i.noAudio||ye.setTrainSpeed(t/27),n&&!i.noScroll&&(n.tex.offset.x=(n.tex.offset.x+t*s*.052)%1),n&&!i.noColor){let r=e<Bt.STOP?.72+.28*Math.min(1,t/27):.17;n.bright=Ct(n.bright===void 0?r:n.bright,r,4,s),n.mat.color.setScalar(n.bright);for(let o of n.doorMats||[])o.color.setScalar(n.bright)}if(!i.noLamp)for(let r of ae.lamps){if(r.group!=="train")continue;let o=1;e<Bt.STOP?(o=.78+.22*Math.sin(we*31)*Math.sin(we*7.3),Math.random()<s*2.4&&(o=.18),e>Bt.BRAKE+.3&&e<Bt.STOP&&(o*=Math.random()>.45?1:.28)):e<Bt.DOOR+.8&&(o=.9+.1*Math.sin(we*9)),r.mat.emissiveIntensity=r.baseEmissive*Math.max(.1,o),ae.trainLight&&(ae.trainLight.intensity=(ge==="intro"?3.3:2.8)*(.6+.4*o))}}var lr=null,bh=null;function A1(s){let e=ce.mode==="off"||ce.mode==="flicker"&&!ce.flickerOn||ce.mode==="restore"&&ce.restoreT<1;for(let l of ae.vending){let c=we<v.buffUntil;if(l.showcaseLight&&(l.showcaseLight.intensity=(e?.9:2.3)+Math.sin(we*2.1+l.x)*.16+(c?.35*Math.sin(we*7):0)),l.lightPanelMat&&l.lightPanelMat.color.setScalar(e?.28:.66),l.topMat&&(l.topMat.emissiveIntensity=(e?.9:2)+(c?.4*Math.sin(we*9):0)),l.glowMat&&(l.glowMat.opacity=(e?.26:.4)+(c?.14*Math.sin(we*7):0)+Math.sin(we*2.3+l.x)*.04),l.frontMat&&(l.frontMat.emissiveIntensity=e?.05:.16),l.dispenseAnim>0){l.dispenseAnim=Math.max(0,l.dispenseAnim-s);let u=2.7-l.dispenseAnim;if(u>=.38)if(l.can.visible=!0,u<.8){let h=(u-.38)/.42;l.can.position.set(0,.8-.52*h*h,.4),l.can.rotation.set(h*.25,0,Math.sin(u*42)*.07)}else if(u<1.08){let h=(u-.8)/.28;l.can.position.set(0,.285+Math.sin(h*Math.PI)*.048,.425),l.can.rotation.set(.15*Math.sin(h*Math.PI)*(1-h),0,.2*(1-h))}else l.can.position.set(0,.285,.435),l.can.rotation.set(0,0,.16);if(l.flap){let h=it(1-Math.abs(u-.62)/.36,0,1);l.flap.rotation.x=h*1.15}l.dispenseAnim<=0&&(l.can.visible=!1,l.flap&&(l.flap.rotation.x=0))}else l.flap&&l.flap.rotation.x!==0&&(l.flap.rotation.x=0)}lr=null,or=null;let t=le("prompt"),n=le("btn-use");if(ge!=="playing"||!v.onGround){t.classList.remove("on"),n&&n.classList.remove("ready"),ch();return}if(_e.active){fr(),ch();return}let i=-Math.sin(v.yaw),r=-Math.cos(v.yaw),o=null,a=2.7;for(let l of ae.vending){if(Math.abs(v.y-l.y)>1.2)continue;let c=l.frontX-v.x,u=l.frontZ-v.z,h=Math.hypot(c,u);h<a&&(c/(h||1)*i+u/(h||1)*r>.2||h<1.15)&&(o=l,a=h)}if(lr=o,!o){let l=null,c=1.7;if(we>=_e.cooldownUntil)for(let u of ae.phoneBooths){if(Math.abs(v.y-5)>1.2)continue;let h=u.frontX-v.x,f=u.frontZ-v.z,p=Math.hypot(h,f);p<c&&(h/(p||1)*i+f/(p||1)*r>-.1||p<1)&&(l=u,c=p)}or=l}if(o){let l=o.cooldownUntil-we;t.classList.add("on"),l>0?(t.innerHTML=`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804 \uC911 \xB7 <b>${Math.ceil(l)}\uCD08</b><span class="cdwrap"><i style="width:${it(l/_h*100,0,100)}%"></i></span>`,t.classList.remove("ready")):(t.innerHTML=`<kbd>E</kbd> \uC790\uD310\uAE30\uC5D0\uC11C \uC74C\uB8CC \uBF51\uAE30 <span class="hint">${o.variant==="red"?"\u3064\u3081\u305F\u301C\u3044":"DRINK"} \xB7 \xA5130</span>`,t.classList.add("ready")),n&&n.classList.toggle("ready",l<=0)}else or?(t.innerHTML='<kbd>E</kbd> \uACF5\uC911\uC804\uD654 \uBD80\uC2A4\uC5D0 \uC228\uAE30 <span class="hint">HIDE \xB7 \u516C\u8846\u96FB\u8A71</span>',t.classList.add("on","ready"),n&&n.classList.add("ready")):(t.classList.remove("on"),n&&n.classList.remove("ready"));ch()}function fr(){let s=le("prompt"),e=le("btn-use");s&&(_e.mini&&_e.mini.active?(s.classList.remove("on"),e&&(e.textContent="\uC228 \uCC38\uAE30",e.classList.add("ready"))):_e.search?(s.innerHTML='\uC228\uC744 \uC8FD\uC5EC\uB77C\u2026 <span class="hint">\uADF8\uAC00 \uAC00\uAE4C\uC774 \uC628\uB2E4</span>',s.classList.add("on"),s.classList.remove("ready"),e&&(e.textContent="\uC0AC\uC6A9",e.classList.remove("ready"))):(s.innerHTML='<kbd>E</kbd> \uBD80\uC2A4\uC5D0\uC11C \uB098\uC624\uAE30 <span class="hint">LEAVE</span>',s.classList.add("on","ready"),e&&(e.textContent="\uB098\uC624\uAE30",e.classList.add("ready"))))}function R1(s){_e.active=!0,_e.booth=s,_e.baseYaw=s.insideYaw,_e.search=null,_e.mini=null,_e.uiMode="hidden",v.x=s.insideX,v.z=s.insideZ,v.y=5,v.yaw=_e.baseYaw,v.pitch=0,v.vx=v.vz=v.vy=0,v.onGround=!0,v.sprinting=!1;let e=null,t=99;for(let r of xt){if(r.guardian)continue;let o=Math.hypot(r.x-s.x,r.z-s.z),a=(r.state==="chase"||r.state==="search")&&o<22,l=o<8.5&&Math.abs((r.y||5)-5)<2.5;(a||l)&&o<t&&(t=o,e=r)}e?(_e.search={monster:e,started:!1},e.beginSearch(s),ye.play("monster_growl",{volume:.9,rate:.82})):_e.safeUntil=we+5,ye.play("booth_door",{volume:.85,rate:1}),Mt=Math.max(Mt,.16),document.body.classList.add("hiding");let n=le("hide-ui");n&&(n.classList.add("on"),n.classList.remove("rhythm-on"));let i=le("btn-use");i&&(i.textContent="\uB098\uC624\uAE30"),fr()}function C1(){if(!_e.active)return;let s=_e.booth;_e.active=!1,_e.booth=null,_e.mini=null,_e.search=null,_e.cooldownUntil=we+1.2;let e=Math.sin(s.yaw),t=Math.cos(s.yaw);v.x=s.frontX+e*.28,v.z=s.frontZ+t*.28,v.y=5,v.yaw=s.yaw+Math.PI,v.pitch=0,document.body.classList.remove("hiding");let n=le("hide-ui");n&&(n.classList.remove("on"),n.classList.remove("rhythm-on"));let i=le("btn-use");i&&(i.textContent="\uC0AC\uC6A9"),ye.play("booth_door",{volume:.75,rate:.92}),Mt=Math.max(Mt,.1)}function P1(){_e.mini={hits:0,phase:0,active:!0,resultT:0,result:""},_e.search.started=!0,ye.play("heart_thump",{volume:1,rate:.92});let s=le("hide-ui");s&&(s.classList.add("rhythm-on"),s.classList.remove("fail"));let e=le("btn-use");e&&(e.textContent="\uC228 \uCC38\uAE30",e.classList.add("ready")),fr(),Sh()}function Sh(){let s=_e.mini;if(!s)return;let e=le("rhythm-ring"),t=le("rhythm-target"),n=s.phase>=yi.winStart&&s.phase<yi.winEnd;if(e){let c=1.78-.78*Math.min(1,s.phase);e.style.transform=`translate(-50%,-50%) scale(${c.toFixed(3)})`,e.classList.toggle("hot",n)}t&&t.classList.toggle("hot",n);let i=document.querySelectorAll("#rhythm-dots i");for(let l=0;l<i.length;l++)i[l].classList.toggle("on",l<s.hits);let r=le("rhythm-fill");r&&(r.style.width=s.hits/yi.need*100+"%");let o=le("rhythm-core");o&&o.classList.toggle("beat",s.phase<.16||s.resultT>0);let a=le("rhythm");a&&a.classList.toggle("hitflash",s.resultT>.02&&s.result==="hit")}function wh(){let s=_e.mini;if(!(!s||!s.active))if(s.phase>=yi.winStart&&s.phase<yi.winEnd){if(s.hits++,s.phase=0,s.resultT=.22,s.result="hit",ye.play("heart_thump",{volume:.95,rate:1.08}),s.hits>=yi.need){L1();return}Sh()}else Ud()}function L1(){let s=_e.mini;if(!s||!s.active)return;s.active=!1,_e.mini=null;let e=_e.search;_e.search=null,e&&e.monster&&e.monster.endSearch(!0),_e.safeUntil=we+10,_e.cooldownUntil=we+7,ye.play("breath_heavy",{volume:.55,rate:.95});let t=le("hide-ui");t&&(t.classList.remove("rhythm-on"),t.classList.add("safe"));let n=le("btn-use");n&&(n.textContent="\uB098\uC624\uAE30",n.classList.remove("ready")),fr()}function Ud(){let s=_e.mini;if(!s||!s.active)return;s.active=!1,_e.mini=null;let e=_e.search,t=e&&e.monster;_e.search=null;let n=_e.booth;ye.play("breath_gasp",{volume:1,rate:1.05}),_e.active=!1,_e.booth=null,document.body.classList.remove("hiding");let i=le("hide-ui");i&&(i.classList.remove("on"),i.classList.remove("rhythm-on"),i.classList.add("fail"),setTimeout(()=>i.classList.remove("fail"),700));let r=le("btn-use");if(r&&(r.textContent="\uC0AC\uC6A9",r.classList.remove("ready")),t&&t.endSearch(!1),n){let c=Math.sin(n.yaw),u=Math.cos(n.yaw);v.x=n.frontX+c*.6,v.z=n.frontZ+u*.6,v.y=5,v.onGround=!0,v.yaw=n.yaw,v.vx=-c*3.5,v.vz=-u*3.5}Mt=1;let o=t?v.x-t.x:0,a=t?v.z-t.z:1,l=Math.hypot(o,a)||1;t&&(t.state="lunge",t.lungeT=1.3,t.lungeCd=2,t.alerted=!0),_e.cooldownUntil=we+2,Nd(60,o/l,a/l,"roamer",t),ge==="playing"&&t&&(t.state="chase",t.lostT=0)}function Md(s){let e=_e.search;if(!e)return;let t=e.monster;if(!t||!t.search){_e.search=null,fr();return}let n=t.search.phase;n==="inspect"&&!e.started&&!_e.mini&&P1(),n==="leave"&&(_e.search=null,_e.safeUntil=we+10,_e.cooldownUntil=we+7,fr())}function ch(){let s=le("vend-bar");if(!s)return;let e=lr||bh,t=e?e.cooldownUntil-we:0;t>0?(s.classList.add("on"),le("vend-fill").style.width=it(t/_h*100,0,100)+"%",le("vend-text").textContent=`${Math.ceil(t)}s`):s.classList.remove("on")}function Ah(){if(ge!=="playing"||Hn)return;if(_e.active){if(_e.mini&&_e.mini.active){wh();return}if(_e.search)return;C1();return}if(or&&!lr){R1(or);return}if(!lr)return;let s=lr;if(we<s.cooldownUntil){ye.uiBeep(180,.14,.18),ar(`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804\uAE4C\uC9C0 ${Math.ceil(s.cooldownUntil-we)}\uCD08 \uB0A8\uC74C`,1.4);return}s.cooldownUntil=we+_h,bh=s,kt.vendUses++;let e={x:s.frontX,y:s.y+1.2,z:s.frontZ};ye.play3d("vend_coin",e,{volume:.95,range:14}),ye.uiBeep(980,.07,.12),En(.32,()=>ye.play3d("vend_coins",e,{volume:.5,range:14,rate:1.2})),En(.58,()=>ye.play3d("switch_click",e,{volume:.5,range:10,rate:.8})),En(.72,()=>{ye.play3d("vending_drop",e,{volume:1,range:18}),Mt=Math.max(Mt,.1)}),En(1.02,()=>ye.play3d("thud_low",e,{volume:.78,range:12})),s.can.visible=!0,s.can.position.set(0,.8,.375),s.can.rotation.set(0,0,0),s.dispenseAnim=2.7,v.buffUntil=we+bd,v.maxHp=hr*ph,v.maxStamina=cr*ph,v.hp=Math.min(v.maxHp,v.hp+32),v.stamina=v.maxStamina,v.exhausted=!1,v.exhaustFx=0,ar("\uC5D0\uB108\uC9C0 \uB4DC\uB9C1\uD06C \uD68D\uB4DD \u2014 10\uCD08\uAC04 \uCCB4\uB825\xB7\uC2A4\uD504\uB9B0\uD2B8\xB7\uD68C\uBCF5 \xD71.5",3.2,"buff"),ye.uiBeep(1320,.16,.14),En(.12,()=>ye.uiBeep(1760,.2,.14))}function Nd(s,e,t,n,i){if(ge!=="playing"||Ad)return;v.hp-=s,v.lastDamageT=we,v.dmgFlash=1,v.shake=1,Mt=Math.max(Mt,.36),v.exhaustFx=Math.max(v.exhaustFx,.7);let r=n==="guardian"?9.5:6.2;v.vx=e*r,v.vz=t*r,v.onGround&&(v.vy=2.4,v.onGround=!1),ye.play(n==="guardian"?"gate_hit":"thud_low",{volume:1}),ye.play("thud_low",{volume:.85}),v.hp<=0&&(v.hp=0,Ld(n,i))}function I1(s,e,t,n,i){Nd(s,e,t,n,i)}function Bd(s){if(s.blocked)return;s.blocked=!0,s.discovered=!0,s.signMat.map=s.texRed,s.signMat.needsUpdate=!0,s.lampMat.emissive.setHex(16726560),s.lampMat.emissiveIntensity=1.8;let e=le("exit-chip-"+s.id);e&&(e.classList.add("blocked"),e.textContent=s.id+"\u2715"),kt.blockedFound++,Mt=Math.max(Mt,.3)}function D1(s,e){if(ge!=="playing")return;let t=Math.hypot(s.x-v.x,s.z-v.z);if(e)ye.play3d("monster_growl_long",{x:s.x,y:s.y+1.6,z:s.z},{volume:1,range:26});else{let n=["monster_growl","monster_growl2","monster_growl3"][Math.floor(Math.random()*3)];ye.play3d(n,{x:s.x,y:s.y+1.6,z:s.z},{volume:.85,range:22,rate:Pt(.85,1.1)})}t<9&&(Mt=Math.max(Mt,e?.3:.14))}function U1(s){ye.play3d("thud_low",{x:s.x,y:s.y,z:s.z},{volume:s.guardian?1:.8,range:15,rate:Pt(.75,1)})}function N1(s){ye.play3d("door_bang",{x:s.x,y:s.y+1,z:s.z},{volume:.8,range:18,rate:Pt(.8,1.1)}),v.shake=Math.max(v.shake,.25)}var hh=8,uh=4;function B1(s){if(ge==="playing"){if(hh-=s,hh<=0){hh=Pt(7,15);let e=["creak","knock","bang","dada"][Math.floor(Math.random()*4)],t=Math.random()*Math.PI*2,n=Pt(8,20),i=v.x+Math.cos(t)*n,r=v.z+Math.sin(t)*n,o=r<8?0:r<16?ei(ae,it(i,-27,-20),12):5,a={x:i,y:o+1.2,z:r};if(e==="creak"){let l=["metal_creak","metal_creak2","metal_scrape"][Math.floor(Math.random()*3)];ye.play3d(l,a,{volume:.95,range:28,rate:Pt(.8,1.15)})}else if(e==="knock"){for(let l=0;l<3;l++)En(l*.26,()=>ye.play3d("thud_knock",a,{volume:1,range:30,rate:Pt(.75,.95)}));En(.02,()=>ye.play3d("pipe_thud",a,{volume:.55,range:26,rate:Pt(.7,.9)}))}else if(e==="bang"){let l=["metal_bang","door_bang","bang_echo","gate_hit"][Math.floor(Math.random()*4)];for(let c=0;c<2;c++)En(c*.34,()=>ye.play3d(l,a,{volume:1,range:30,rate:Pt(.8,1.05)}))}else{let l=["flicker","flicker_on"][Math.floor(Math.random()*2)];ye.play3d(l,a,{volume:.9,range:24,rate:Pt(.9,1.3)}),En(.3,()=>ye.play3d("fluorescent_hum",a,{volume:.4,range:20}));for(let c of ae.lamps)c.group==="train"||c.group==="emergency"||Math.hypot(c.light?c.light.position.x-v.x:999,c.light?c.light.position.z-v.z:999)<12&&Math.random()<.6&&(c.localFlicker=Pt(.4,1.1))}}if(uh-=s,uh<=0){uh=Pt(2.5,5.5);let e=null,t=11;for(let n of xt){let i=Math.hypot(n.x-v.x,n.z-v.z);i<t&&(t=i,e=n)}e&&ye.play3d("monster_breath",{x:e.x,y:e.y+1.5,z:e.z},{volume:.8,range:13})}}}var fh=!1;function O1(){return ge==="playing"||ge==="intro"&&v.introT>Bt.UNLOCK}function H1(s){let e=O1()&&!Hn&&!_e.active,t=0,n=0;e&&(t=(en.KeyW||en.ArrowUp?1:0)-(en.KeyS||en.ArrowDown?1:0),n=(en.KeyD||en.ArrowRight?1:0)-(en.KeyA||en.ArrowLeft?1:0),Fn&&(t+=-ti.y,n+=ti.x));let i=Math.hypot(t,n);i>1&&(t/=i,n/=i);let r=e&&(en.ShiftLeft||en.ShiftRight||Na)&&i>.15,o=we<v.buffUntil,a=o?ph:1;v.maxStamina=cr*a,v.maxHp=hr*a,v.hp>v.maxHp&&(v.hp=v.maxHp),v.exhausted&&v.stamina>=v.maxStamina-.01&&(v.exhausted=!1,ar("\uC228\uC744 \uB3CC\uB838\uB2E4 \u2014 \uB2E4\uC2DC \uB2EC\uB9B4 \uC218 \uC788\uB2E4",1.6)),v.sprinting=r&&!v.exhausted&&v.stamina>0,v.sprinting?(v.stamina-=d1*s,v.stamina<=0&&(v.stamina=0,v.exhausted=!0,v.sprinting=!1,v.exhaustFx=1,Mt=Math.max(Mt,.55),ye.play("breath_panic",{volume:.9}),ar("\uD0C8\uC9C4 \u2014 \uC644\uC804\uD788 \uD68C\uBCF5\uB420 \uB54C\uAE4C\uC9C0 \uB2EC\uB9B4 \uC218 \uC5C6\uB2E4",2.6,"danger"))):v.stamina=Math.min(v.maxStamina,v.stamina+p1*a*s),v.stamina=it(v.stamina,0,v.maxStamina),v.hp<v.maxHp&&we-v.lastDamageT>8&&ge==="playing"&&(v.hp=Math.min(v.maxHp,v.hp+1.1*a*s));let l=v.sprinting?l1*a:a1*(o?1.15:1),c=-Math.sin(v.yaw),u=-Math.cos(v.yaw),h=Math.cos(v.yaw),f=-Math.sin(v.yaw),p=c*t+h*n,g=u*t+f*n,y=Math.hypot(p,g);y>1e-4?(p/=y,g/=y):(p=0,g=0);let m=v.onGround?13:3.5;v.vx=Ct(v.vx,p*l,m,s),v.vz=Ct(v.vz,g*l,m,s),y<.01&&v.onGround&&(v.vx=Ct(v.vx,0,6,s),v.vz=Ct(v.vz,0,6,s)),e&&v.onGround&&(en.Space||en.KeyJ)&&(v.vy=h1,v.onGround=!1,ye.play("jump",{volume:.5,rate:Pt(.95,1.08)}),en.Space=!1);let d=ei(ae,v.x,v.z);if(v.onGround){let U=ei(ae,v.x,v.z);Math.abs(U-v.y)<1.2&&(v.y=U)}else if(v.vy-=c1*s,v.y+=v.vy*s,v.y<=d){let U=Math.abs(v.vy);v.y=d,v.vy=0,v.onGround=!0,ye.play("land",{volume:it(U/9,.25,.8)}),U>5&&(ye.play("thud_low",{volume:.35}),v.shake=Math.max(v.shake,.2))}let x={x:v.x,z:v.z};Sa(ae,x,v.vx*s,v.vz*s,u1,f1,v.y),v.x=it(x.x,-37.5,37.5),v.z=it(x.z,-2.85,53.5),v.onGround&&(v.y=ei(ae,v.x,v.z));let _=Math.hypot(v.vx,v.vz);v.speedCur=_;let T=_>.6&&v.onGround;if(v.bobAmt=Ct(v.bobAmt,T?1:0,8,s),T){if(v.bob+=s*(v.sprinting?11.5:7.6)*it(_/3.3,.5,1.6),v.footT-=s,v.footT<=0){v.footT=v.sprinting?.305:.5,fh=!fh;let U=v.z<.05,k=(v.sprinting?.62:.4)*(U?.7:1);ye.play(fh?"footsteps":"footsteps_alt",{volume:k,rate:Pt(.86,1.15)*(v.sprinting?1.06:1)})}}else v.footT=0;if(_e.active){let U=_e.booth;v.x=U.insideX,v.z=U.insideZ,v.y=5,v.vx=0,v.vz=0,v.vy=0,v.onGround=!0,v.sprinting=!1;let k=Ed(v.yaw-_e.baseYaw);k=it(k,-.56,.56),v.yaw=_e.baseYaw+k,v.pitch=it(v.pitch,-.32,.36),_e.mini&&_e.mini.active&&(_e.mini.phase+=s/yi.period,_e.mini.resultT=Math.max(0,_e.mini.resultT-s),_e.mini.phase>=yi.winEnd?Ud():Sh())}ge==="intro"&&(v.introT+=s,v.introT<Bt.UNLOCK&&((window.__SE_DBG__||{}).noLock||(v.yaw=Ct(v.yaw,Math.PI,2.2,s),v.pitch=Ct(v.pitch,.02,2.2,s))),v.introT>Bt.UNLOCK&&(ge="playing",kt.startTime=we,Od("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),ar("\uCD9C\uAD6C 1~5 \xB7 \uAD34\uBB3C\uC774 \uB9C9\uC740 \uCD9C\uAD6C\uB294 \uBD09\uC1C4 \xB7 \uACF5\uC911\uC804\uD654 \uBD80\uC2A4(E)\uC5D0 \uC228\uAE30 \xB7 \uC790\uD310\uAE30(E) \uAC15\uD654",4.8)));let A=Ed(v.yaw-v.prevYaw),M=v.pitch-v.prevPitch;v.yawVel=Ct(v.yawVel,A/Math.max(s,.001),12,s),v.pitchVel=Ct(v.pitchVel,M/Math.max(s,.001),12,s),v.prevYaw=v.yaw,v.prevPitch=v.pitch;let S=Math.sin(v.bob*2)*.032*v.bobAmt,B=Math.cos(v.bob)*.022*v.bobAmt,E=v.x+h*B,R=v.z+f*B,H=v.y+Kr+S,Y=-n*.012-(v.sprinting?Math.sin(v.bob)*.004:0),se=0;if(ge==="intro"&&!(window.__SE_DBG__||{}).noRattle){let U=v.introT,k=vh(U)/27,O=U>=Bt.STOP?Math.max(0,1-(U-Bt.STOP)/1.3):0;E+=Math.sin(we*41)*.01*k+(Math.random()-.5)*.007*k+Math.sin(we*2.1)*.014*O,H+=Math.sin(we*33.5)*.015*k+Math.sin(we*2.8)*.02*O,Y+=Math.sin(we*19.3)*.011*k+Math.sin(we*3.3)*.006*O;let W=U-Bt.STOP;if(W>-.05&&W<1.2){let te=Math.max(0,W),G=Math.exp(-te*3.4)*Math.sin(te*8.5);E+=c*.07*G,R+=u*.07*G,H-=.01*Math.abs(G),Y+=.01*G,se=.026*G}}let P=ge==="playing"&&nt.chase||0,I=ge==="playing"?Math.min(1.25,nt.heart||0):0;if(P>.04){let U=Math.sin(we*37.3)*.6+Math.sin(we*23.1+1.3)*.4;E+=U*.009*P+(Math.random()-.5)*.0075*P,H+=(Math.sin(we*21.7)*.007+I*.03)*P,Y+=(Math.sin(we*13.9)*.007+Math.sin(we*31.1+.6)*.004*I)*P}let L=ge==="playing"||ge==="intro"?it((v.sprinting?.55:0)+(v.exhausted?1:Math.max(0,v.exhaustFx||0)*.5),0,1):0;if(L>.01){let U=we*(v.exhausted?8.4:11.2);H+=Math.sin(U)*.017*L,E+=Math.sin(U*.5+.7)*.008*L,Y+=Math.sin(U*.5)*.007*L}if(v.shake>0){v.shake=Math.max(0,v.shake-s*2.8);let U=v.shake*v.shake;E+=(Math.random()-.5)*.13*U,H+=(Math.random()-.5)*.11*U,Y+=(Math.random()-.5)*.055*U}at.position.set(E,H,R),at.rotation.set(v.pitch+se,v.yaw,Y);let N=ls+(v.sprinting?3.5:0)-(_e.active?3.5:0)-(ge==="playing"?(nt.chase||0)*(.8+1.6*Math.min(1,nt.heart||0)):0);if(Math.abs(at.fov-N)>.05&&(at.fov=Ct(at.fov,N,6,s),at.updateProjectionMatrix()),cs.target.position.set(Math.sin(v.bob)*.08,-.1+Math.sin(we*1.3)*.03,-6),ae.proxy){let U=ae.proxy;U.group.position.set(v.x,v.y,v.z),U.group.rotation.y=v.yaw+Math.PI,U.armL.rotation.x=Math.sin(v.bob)*.35*v.bobAmt,U.armR.rotation.x=-Math.sin(v.bob)*.12*v.bobAmt,U.head.rotation.x=v.pitch*.6,U.torso.rotation.x=v.sprinting?.12:.03+Math.sin(v.bob*2)*.02*v.bobAmt,U.group.visible=!_e.active}}function Ed(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function F1(s){let e=ae.trainDoor;if(e.open<e.target){e.open=Math.min(e.target,e.open+s/2.2);let t=e.open<.5?2*e.open*e.open:1-Math.pow(-2*e.open+2,2)/2;e.left.position.x=-.475-t*.95,e.right.position.x=.475+t*.95}}function k1(s){if(ge==="playing")for(let e of ae.exits){let t=e.trigger;if(v.x>t.minX&&v.x<t.maxX&&v.z>t.minZ&&v.z<t.maxZ&&v.y>4)if(e.hasMonster){let n=e.guardian;n&&n.lungeCd<=0&&n.attackCd<=.5&&(n.alerted=!0,Bd(e),n.state!=="lunge"&&(n.state="lunge",n.lungeT=1.2,n.lungeCd=2.4,n.lungeAnim=1))}else Id(e.id)}}function z1(s){if(ge!=="playing"&&!(ge==="intro"&&v.introT>Bt.UNLOCK)||Hn)return;let e={player:{x:v.x,y:v.y,z:v.z,sprinting:v.sprinting,exhausted:v.exhausted},dark:ce.blackoutSmoothed,cb:{onAttack:I1,onBlocked:Bd,onGrowl:D1,onFootstep:U1,onBang:N1}};for(let t of xt)t.update(s,e)}function G1(){let s=999;for(let e of xt){let t=Math.hypot(e.x-v.x,e.z-v.z);t<s&&(s=t)}return s}var $r=null,Ba=null,Oa=null;function V1(){$r=ye.makeLoop("ambience_station",{volume:.3}),Ba=ye.makeLoop("heartbeat",{volume:0}),Oa=ye.makeLoop("breath_panic",{volume:0}),$r.start(),Ba.start(),Oa.start()}function W1(s){let e=G1(),t=it(1-(e-1.8)/11.5,0,1);ge==="title"&&(t=0),xt.some(l=>!l.guardian&&(l.state==="chase"||l.state==="search"))&&(t=Math.max(t,.75)),Hi=Ct(Hi,t,3.5,s);let i=v.exhausted?1:it((1-v.stamina/v.maxStamina)*.7,0,.55);nt.exhaust=Ct(nt.exhaust,i,5,s);let r=it(1-v.hp/(v.maxHp*.45),0,1),o=ge==="playing"?it(Math.max(Hi*1,v.exhausted?.85:0,r*.65),0,1):0;Ba.setVolume(o),Ba.setRate(.85+Hi*.75+(v.exhausted?.35:0));let a=ge==="playing"?v.exhausted?1:v.stamina<v.maxStamina*.4?.42:Hi>.6?.35:0:0;Oa.setVolume(a),Oa.setRate(.95+(v.exhausted?.2:0)),$r&&($r.setVolume(ce.mode==="off"?.5:.3),$r.setRate(ce.mode==="off"?.86:1))}var X1="\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C";function Od(s){X1=s;let e=le("objective");e&&(e.textContent=s)}var dh=0;function Y1(s){if(dh+=s,dh<.05)return;dh=0;let e=17*60+Math.floor(ge==="title"?0:we%3600),t=String(Math.floor(e/3600)%24).padStart(2,"0"),n=String(Math.floor(e/60)%60).padStart(2,"0"),i=String(e%60).padStart(2,"0"),r=le("rec-time");r&&(r.textContent=`2004.08.17  ${t}:${n}:${i}`);let o=it(v.hp/v.maxHp*100,0,100),a=it(v.stamina/v.maxStamina*100,0,100),l=le("hp-fill");l&&(l.style.width=o+"%");let c=le("hp-text");c&&(c.textContent=`${Math.ceil(v.hp)} / ${Math.round(v.maxHp)}`);let u=le("st-fill");u&&(u.style.width=a+"%",u.classList.toggle("low",v.exhausted||a<25),u.classList.toggle("buff",we<v.buffUntil));let h=le("st-text");h&&(h.textContent=v.exhausted?"\uD0C8\uC9C4 \u2014 \uD68C\uBCF5 \uC911":v.sprinting?"\uC2A4\uD504\uB9B0\uD2B8":`${Math.round(v.stamina)} / ${Math.round(v.maxStamina)}`);let f=le("stamina-box");f&&(f.classList.toggle("exhausted",v.exhausted),f.classList.toggle("is-full",!v.exhausted&&v.stamina>=v.maxStamina-.01));let p=le("buff-bar");if(p){let y=v.buffUntil-we;y>0?(p.classList.add("on"),le("buff-fill").style.width=it(y/bd*100,0,100)+"%",le("buff-text").textContent=`${y.toFixed(1)}s`):p.classList.remove("on")}if(ge==="playing"){let y=0,m=999;for(let d of ae.exits){let x=Math.hypot(d.cx-v.x,d.cz-v.z);x<m&&(m=x,y=d.id)}for(let d=1;d<=5;d++){let x=le("exit-chip-"+d);x&&x.classList.toggle("near",d===y&&m<9&&!x.classList.contains("blocked"))}}let g=le("crosshair");g&&g.classList.toggle("on",ge==="playing")}function q1(s){let e=we<v.buffUntil,t=!1,n=99;if(ge==="playing")for(let T of xt)(!T.guardian&&(T.state==="chase"||T.state==="search")||T.guardian&&(T.state==="lunge"||T.state==="guard"&&T.alerted))&&(t=!0,n=Math.min(n,Math.hypot(T.x-v.x,T.z-v.z)));let i=ge!=="playing"?0:it(Math.max(Hi*1.05,t?.72+(1-it(n/12,0,1))*.28:0,ce.blackoutSmoothed*.3),0,1);rr=Ct(rr,i,4.5,s);let r=rr;ge==="playing"&&(La+=s*(.95+r*.85+(v.exhausted?.3:0)+(v.sprinting?.22:0)));let o=La-Math.floor(La),a=Math.exp(-(o*o)/.0026)+.55*Math.exp(-((o-.23)*(o-.23))/.0032);nt.chase=r,nt.heart=it(a*it(r*1.25+(v.exhausted?.3:0)+(v.sprinting?.22:0),0,1),0,1.3);let l=nt.exhaust,u=(v.exhausted?1:it(v.exhaustFx,0,1))*(.0062+.0026*Math.sin(we*9.5))+(v.exhaustFx>0?v.exhaustFx*.0045:0)+r*(.0014+.002*nt.heart);nt.chroma=Ct(nt.chroma,Math.max(u,0),10,s),v.exhaustFx=Math.max(0,v.exhaustFx-s*.9);let h=Math.hypot(v.yawVel,v.pitchVel),f=it(-v.yawVel*.0075,-.05,.05),p=it(v.pitchVel*.0075,-.04,.04);nt.blurX=Ct(nt.blurX,f,14,s),nt.blurY=Ct(nt.blurY,p,14,s);let g=v.speedCur||0,y=it(v.sprinting?(g-2)*.005:Math.max(0,(g-1.5)*.003),0,.032)+r*nt.heart*.011;nt.radial=Ct(nt.radial,Math.max(0,y),10,s);let m=it(h*.05+(v.sprinting?.12:Math.max(0,g-2)*.028),0,.46);nt.trail=Ct(nt.trail,m,m>nt.trail?18:7,s),Mt=Math.max(0,Mt-s*1.8);let d=0;for(let T of xt)if(!T.guardian&&(T.state==="chase"||T.state==="search")){let A=Math.hypot(T.x-v.x,T.z-v.z);A<7&&(d=Math.max(d,(1-A/7)*.22))}nt.glitch=it(Mt+d+r*nt.heart*.07+(ce.mode==="flicker"?.1*Math.random():0),0,1),v.dmgFlash=Math.max(0,v.dmgFlash-s*3.6),nt.flash=Ct(nt.flash,v.dmgFlash,20,s),nt.buff=Ct(nt.buff,e?.75:0,6,s),nt.danger=Hi,nt.power=ce.blackoutSmoothed,nt.time=we;let x=0,_=0;ge==="title"?x=0:ge==="intro"?x=(window.__SE_DBG__||{}).noBlack?0:v.introT<1?1-v.introT/1:0:ge==="dead"?x=it((v.deadT-1.15)*1.1,0,.82):ge==="win"&&(_=it((v.winT-.95)/1,0,1)),as=Ct(as,x,ge==="dead"?9:10,s),Pa=Ct(Pa,_,5,s),nt.black=as,nt.white=Pa,nt.exposure=1.05+nt.power*.05}function Z1(){Fn=("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.matchMedia("(pointer: coarse)").matches,window.addEventListener("touchstart",()=>{!Fn&&ge!=="loading"&&(Fn=!0,le("touch-ui").classList.add("on"))},{once:!0,passive:!0});let s=le("joy-zone"),e=le("joy-knob"),t=le("joy-base"),n=null,i=0,r=0,o=g=>{let y=g.changedTouches?g.changedTouches[0]:g;n=y.identifier!==void 0?y.identifier:"mouse";let m=t.getBoundingClientRect();i=m.left+m.width/2,r=m.top+m.height/2,a(g)},a=g=>{if(n===null)return;let y=null;if(g.changedTouches)for(let T of g.changedTouches)T.identifier===n&&(y=T);else y=g;if(!y)return;let m=y.clientX-i,d=y.clientY-r,x=46,_=Math.hypot(m,d);_>x&&(m=m/_*x,d=d/_*x),ti.x=m/x,ti.y=d/x,e.style.transform=`translate(${m}px, ${d}px)`,g.preventDefault&&g.preventDefault()},l=g=>{if(g.changedTouches){let y=!1;for(let m of g.changedTouches)m.identifier===n&&(y=!0);if(!y)return}n=null,ti.x=0,ti.y=0,e.style.transform="translate(0px,0px)"};s.addEventListener("touchstart",o,{passive:!1}),s.addEventListener("touchmove",a,{passive:!1}),s.addEventListener("touchend",l),s.addEventListener("touchcancel",l);let c=le("look-zone"),u=null,h=0,f=0;c.addEventListener("touchstart",g=>{let y=g.changedTouches[0];u=y.identifier,h=y.clientX,f=y.clientY},{passive:!0}),c.addEventListener("touchmove",g=>{let y=null;for(let x of g.changedTouches)x.identifier===u&&(y=x);if(!y)return;let m=y.clientX-h,d=y.clientY-f;h=y.clientX,f=y.clientY,(ge==="playing"||ge==="intro"&&v.introT>Bt.UNLOCK)&&(v.yaw-=m*.0046,v.pitch-=d*.0042,v.pitch=it(v.pitch,-1.45,1.45)),g.preventDefault()},{passive:!1}),c.addEventListener("touchend",g=>{for(let y of g.changedTouches)y.identifier===u&&(u=null)}),c.addEventListener("touchcancel",()=>{u=null}),yh=()=>{n=null,ti.x=0,ti.y=0,e.style.transform="translate(0px,0px)",u=null,h=0,f=0};let p=(g,y,m)=>{let d=le(g);d&&(d.addEventListener("touchstart",x=>{x.preventDefault(),x.stopPropagation(),y&&y()},{passive:!1}),d.addEventListener("touchend",x=>{x.preventDefault(),x.stopPropagation(),m&&m()}),d.addEventListener("touchcancel",x=>{m&&m()}),d.addEventListener("click",x=>{x.preventDefault(),y&&y(),m&&m()}))};p("btn-jump",()=>{en.Space=!0},null),p("btn-sprint",()=>{Na=!0},()=>{Na=!1}),p("btn-use",()=>{Ah()},null)}function Hd(){requestAnimationFrame(Hd);let s=performance.now()/1e3,e=s-mh;mh=s,e>.08&&(e=.08);let t=window.__SE_DBG__&&window.__SE_DBG__.timeScale||1;if(e=e*t,$t=e,Hn||(we+=$t),sr.length){let n=[];sr=sr.filter(i=>i.t<=we?(n.push(i),!1):!0);for(let i of n)try{i.fn()}catch{}}if(ae&&ge!=="loading"){Hn||(ge!=="dead"&&ge!=="win"?(vd($t),F1($t),w1($t),H1($t),ge==="playing"?(z1($t),_e.active&&Md($t),k1($t),A1($t),B1($t)):_e.active&&Md($t)):(vd($t),ge==="dead"&&T1($t),ge==="win"&&b1($t))),W1($t),ye.update($t),q1($t),Y1($t),S1();for(let r of xt){let o=!1;r.scareT>0?o=!0:ge==="playing"&&(o=Math.hypot(r.x-v.x,r.z-v.z)<28&&Math.abs((r.y||0)-v.y)<12),r.mesh.visible=o}if(ae.trainScrims){let r=ge==="title"||ge==="intro"&&v.introT<Bt.DOOR&&!Hn;for(let o of ae.trainScrims)o.visible=r}if(ae.trainStraps){let r=ge==="intro"?vh(v.introT)/27:0;for(let o of ae.trainStraps)o.pivot.rotation.x=Math.sin(we*2.3+o.phase)*(.035+r*.2)+Math.sin(we*7.1+o.phase*2)*r*.06,o.pivot.rotation.z=Math.sin(we*1.7+o.phase*1.3)*(.02+r*.08)}let n=ge==="playing",i=v.x<-20.5&&v.z>29;ae.mirror&&(ae.mirror.visible=n&&v.x<-17.5&&v.z>28&&v.z<45,ae.mirror.material.uniforms.uTime.value=we),ae.wetFloor&&(ae.wetFloor.visible=n&&v.y>4.5&&v.z>16.6&&v.z<43.6&&!i,ae.wetFloor.material.uniforms.uTime.value=we),ni.render(tn,at,nt)}}window.__SE__={get state(){return ge},get paused(){return Hn},player:v,power:ce,fx:nt,stats:kt,get world(){return ae},get monsters(){return xt},get exitMonsterIds(){return gh},get postfx(){return ni},get camera(){return at},get renderer(){return Dt},get audio(){return ye},get hide(){return _e},get nearbyBooth(){return or},perf:()=>{let s=0;tn.traverse(i=>{i.isLight&&i.visible&&s++});let e=Dt.info.autoReset;Dt.info.autoReset=!1,Dt.info.reset(),Dt.setRenderTarget(null),Dt.render(tn,at);let t=Dt.info.render.calls,n=Dt.info.render.triangles;return Dt.info.autoReset=e,{calls:t,tris:n,lights:s,programs:Dt.info.programs?Dt.info.programs.length:0,ure:[ni.lowW,ni.lowH],dpr:Dt.getPixelRatio(),mobile:Oi,taps:ni.taps}},get time(){return we},get rhythm(){return yi},get jumpscare(){return Xn},get winSeq(){return Cn},startDebug:()=>E1(),startTitleFlow:()=>{le("title").classList.remove("on"),Pd()},teleport:(s,e,t,n,i=0)=>{v.x=s,v.y=e,v.z=t,n!==void 0&&(v.yaw=n,v.prevYaw=n),v.pitch=i,v.vx=v.vz=v.vy=0},pick:(s,e,t=12)=>{let n=new ua;return n.setFromCamera(new xe(s,e),at),n.intersectObjects(tn.children,!0).filter(r=>r.object.visible&&(r.object.layers.mask&1)!==0&&r.distance<t).slice(0,8).map(r=>({name:r.object.name||null,chain:(()=>{let o=r.object,a=[];for(;o&&a.length<3;)a.push(o.name||o.type),o=o.parent;return a.join("<")})(),mat:r.object.material&&(r.object.material.name||r.object.material.type),color:r.object.material&&r.object.material.color&&r.object.material.color.getHexString(),map:!!(r.object.material&&r.object.material.map),dist:+r.distance.toFixed(2),point:r.point.toArray().map(o=>+o.toFixed(2)),side:r.object.material&&r.object.material.side}))},triggerOutage:()=>{ce.nextOutage=0,Dd()},setPowerMode:s=>{ce.mode=s,s==="off"&&(ce.offT=999),s==="on"&&(ce.flickerOn=!0)},setPaused:(s,e)=>{Hn=!!s,e||le("pause").classList.toggle("on",!!s)},setState:s=>{ge=s},setIntroT:s=>{v.introT=s},setInvincible:s=>{Ad=!!s},win:s=>Id(s||1),die:()=>Ld("debug",null),restart:()=>Ia(),interact:()=>Ah(),clearMonsters:()=>{for(let s of xt)tn.remove(s.mesh);xt=[]},spawnAt:(s,e,t={})=>{let n=new ir(tn,ae,t.kind==="guardian"?{kind:"guardian",exit:ae.exits[0]}:{kind:"roamer",startNode:20});return n.x=s,n.z=e,n.y=ei(ae,s,e),n.mesh.position.set(n.x,n.y,n.z),t.yaw!==void 0&&(n.yaw=t.yaw,n.mesh.rotation.y=n.yaw),t.state&&(n.state=t.state),t.speed!==void 0&&(n.speed=t.speed),t.jaw!==void 0&&(n.jawCur=t.jaw),t.alerted!==void 0&&(n.alerted=t.alerted),t.scare&&n.scare(),t.freeze&&(n.frozen=!0),xt.push(n),n},pose:(s,e={})=>{e.x!==void 0&&(s.x=e.x),e.z!==void 0&&(s.z=e.z),s.y=ei(ae,s.x,s.z),e.yaw!==void 0&&(s.yaw=e.yaw),e.state&&(s.state=e.state),e.speed!==void 0&&(s.speed=e.speed),e.jaw!==void 0&&(s.jawCur=e.jaw),e.alerted!==void 0&&(s.alerted=e.alerted),e.scare&&s.scare(),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y=s.yaw}};function $1(){Z1(),V1();let s=le("loading-bar"),e=0,t=0,n=Yr.length||46,i=35+n,r=()=>{let l=Math.min(100,Math.round((e+t)/i*100));s&&(s.style.width=l+"%")},o=yd.init((l,c)=>{e=c*(l/c),r()}),a=ye.preload(l=>{t=Math.round(l/n*n),r()});Promise.all([o,a]).then(async()=>{try{await new Promise(c=>setTimeout(c,30));let l=null;try{l=await new ga().loadAsync(Qs("assets/models/metro_train.glb"))}catch(c){console.warn("train GLB unavailable, using procedural train",c)}ae=fd(tn,yd,l);for(let c of ae.exits)Mh[c.id]=c;ae.mirror&&ae.mirror.camera&&ae.mirror.camera.layers.enable(1),await new Promise(c=>setTimeout(c,30)),ur();try{ka(),za(),xt[0]&&(xt[0].x=-.9,xt[0].z=28.5,xt[0].y=5,xt[0].mesh.position.set(-.9,5,28.5),xt[0].mesh.rotation.y=0),xt[3]&&(xt[3].x=1.1,xt[3].z=30.5,xt[3].y=5,xt[3].mesh.position.set(1.1,5,30.5),xt[3].mesh.rotation.y=0)}catch{}try{Da(0,5,20,"playing"),at.position.set(0,5.4,13.5),at.lookAt(0,5.5,44),typeof Dt.compileAsync=="function"?await Dt.compileAsync(tn,at):Dt.compile(tn,at)}catch{}try{let c={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:1,power:0,exposure:1},u=[[[0,1.65,-1.4],[0,1.6,6],!1,!1,"title"],[[0,5.4,13.5],[0,5.4,44],!0,!1,"playing"],[[0,5.4,37],[0,5.2,16],!0,!1,"playing"],[[0,1.65,2.2],[0,1.5,8],!1,!1,"playing"],[[-8,1.65,4],[-28,1.2,7],!1,!1,"playing"],[[-24.5,6.65,36.5],[-29.8,6.5,36.5],!1,!0,"playing"],[[0,6.4,24],[.5,6.6,30.5],!0,!1,"playing"]];for(let[h,f,p,g,y]of u)ae.wetFloor&&(ae.wetFloor.visible=p),ae.mirror&&(ae.mirror.visible=g),Da(h[0],h[1],h[2],y),at.position.set(h[0],h[1],h[2]),at.lookAt(f[0],f[1],f[2]),ni.render(tn,at,c);ae.wetFloor&&(ae.wetFloor.visible=!1),ae.mirror&&(ae.mirror.visible=!1);for(let h of xt)tn.remove(h.mesh);xt=[]}catch{}ni.resetHistory(),Da(0,0,-1.5,"title"),v1()}catch(l){console.error("world build failed",l),window.__SE_ERROR__=String(l&&l.stack||l)}}),le("btn-start")?.addEventListener("click",()=>{Pd()}),le("btn-retry")?.addEventListener("click",()=>{Ia()}),le("btn-again")?.addEventListener("click",()=>{Ia()}),le("pause-resume")?.addEventListener("click",()=>{_d()}),le("pause")?.addEventListener("click",l=>{l.target&&l.target.id==="pause"&&_d()}),le("pause-restart")?.addEventListener("click",()=>{hs(!1),Ia()}),le("btn-pause")?.addEventListener("click",()=>{(ge==="playing"||ge==="intro")&&hs(!Hn)}),mh=performance.now()/1e3,requestAnimationFrame(Hd)}$1();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
