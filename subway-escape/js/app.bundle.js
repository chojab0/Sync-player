(()=>{var uc="160";var Id=0,wh=1,Dd=2;var gf=1,Ud=2,ci=3,wn=0,jt=1,Ht=2;var Ti=0,Cs=1,fi=2,Ah=3,Rh=4,Nd=5,Wi=100,Hd=101,Od=102,Ch=103,Ph=104,Bd=200,Fd=201,zd=202,kd=203,El=204,Tl=205,Gd=206,Vd=207,Wd=208,Xd=209,Yd=210,qd=211,Zd=212,$d=213,Kd=214,Jd=0,jd=1,Qd=2,Co=3,ep=4,tp=5,np=6,ip=7,yf=0,sp=1,rp=2,Zn=0,op=1,ap=2,lp=3,cp=4,hp=5,up=6,Lh="attached",fp="detached",xf=300,Is=301,Ds=302,Sl=303,bl=304,la=306,yn=1e3,fn=1001,Ar=1002,Vt=1003,Po=1004;var vr=1005;var Ct=1006,fc=1007;var Si=1008;var $n=1009,dp=1010,pp=1011,dc=1012,_f=1013,Mi=1014,hi=1015,Ki=1016,vf=1017,Mf=1018,qi=1020,mp=1021,mn=1023,gp=1024,yp=1025,Zi=1026,Us=1027,xp=1028,Ef=1029,_p=1030,Tf=1031,Sf=1033,Fa=33776,za=33777,ka=33778,Ga=33779,Ih=35840,Dh=35841,Uh=35842,Nh=35843,bf=36196,Hh=37492,Oh=37496,Bh=37808,Fh=37809,zh=37810,kh=37811,Gh=37812,Vh=37813,Wh=37814,Xh=37815,Yh=37816,qh=37817,Zh=37818,$h=37819,Kh=37820,Jh=37821,Va=36492,jh=36494,Qh=36495,vp=36283,eu=36284,tu=36285,nu=36286;var Ns=2300,Ji=2301,Wa=2302,iu=2400,su=2401,ru=2402,Mp=2500;var wf=0,ca=1,Or=2,Af=3e3,$i=3001,Ep=3200,Tp=3201,Rf=0,Sp=1,gn="",at="srgb",Xt="srgb-linear",pc="display-p3",ha="display-p3-linear",Lo="linear",Rt="srgb",Io="rec709",Do="p3";var os=7680;var ou=519,bp=512,wp=513,Ap=514,Cf=515,Rp=516,Cp=517,Pp=518,Lp=519,wl=35044;var au="300 es",Al=1035,ui=2e3,Uo=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Mr=Math.PI/180,Hs=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Wt(s,e,t){return Math.max(e,Math.min(t,s))}function mc(s,e){return(s%e+e)%e}function Ip(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Er(s,e,t){return(1-t)*s+t*e}function Up(s,e,t,n){return Er(s,e,1-Math.exp(-t*n))}function Np(s,e=1){return e-Math.abs(mc(s,e*2)-e)}function Hp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Op(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fp(s,e){return s+Math.random()*(e-s)}function zp(s){return s*(.5-Math.random())}function kp(s){s!==void 0&&(lu=s);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gp(s){return s*Mr}function Vp(s){return s*Hs}function Rl(s){return(s&s-1)===0&&s!==0}function Wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function No(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Pf={DEG2RAD:Mr,RAD2DEG:Hs,generateUUID:Gn,clamp:Wt,euclideanModulo:mc,mapLinear:Ip,inverseLerp:Dp,lerp:Er,damp:Up,pingpong:Np,smoothstep:Hp,smootherstep:Op,randInt:Bp,randFloat:Fp,randFloatSpread:zp,seededRandom:kp,degToRad:Gp,radToDeg:Vp,isPowerOfTwo:Rl,ceilPowerOfTwo:Wp,floorPowerOfTwo:No,setQuaternionFromProperEuler:Xp,normalize:vt,denormalize:qn},ye=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],x=i[1],_=i[4],T=i[7],A=i[2],M=i[5],b=i[8];return r[0]=o*y+a*x+l*A,r[3]=o*m+a*_+l*M,r[6]=o*d+a*T+l*b,r[1]=c*y+h*x+u*A,r[4]=c*m+h*_+u*M,r[7]=c*d+h*T+u*b,r[2]=f*y+p*x+g*A,r[5]=f*m+p*_+g*M,r[8]=f*d+p*T+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new rt;function Lf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yp(){let s=Rr("canvas");return s.style.display="block",s}var cu={};function Tr(s){s in cu||(cu[s]=!0,console.warn(s))}var hu=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uu=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kr={[Xt]:{transfer:Lo,primaries:Io,toReference:s=>s,fromReference:s=>s},[at]:{transfer:Rt,primaries:Io,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ha]:{transfer:Lo,primaries:Do,toReference:s=>s.applyMatrix3(uu),fromReference:s=>s.applyMatrix3(hu)},[pc]:{transfer:Rt,primaries:Do,toReference:s=>s.convertSRGBToLinear().applyMatrix3(uu),fromReference:s=>s.applyMatrix3(hu).convertLinearToSRGB()}},qp=new Set([Xt,ha]),dt={enabled:!0,_workingColorSpace:Xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!qp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Kr[e].toReference,i=Kr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Kr[s].primaries},getTransfer:function(s){return s===gn?Lo:Kr[s].transfer}};function Ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ya(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Rr("canvas")),as.width=e.width,as.height=e.height;let n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zp=0,Oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Gn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(qa(i[o].image)):r.push(qa(i[o]))}else r=qa(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function qa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,tn=class s extends bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Ct,o=Si,a=mn,l=$n,c=s.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Gn(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===$i?at:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===at?$i:Af}set encoding(e){Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===$i?at:gn}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=xf;tn.DEFAULT_ANISOTROPY=1;var yt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(p+1)/2,A=(d+1)/2,M=(h+f)/4,b=(u+y)/4,U=(g+m)/4;return _>T&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=b/n):T>A?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=M/i,r=U/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=b/r,i=U/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===$i?at:gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Oo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bo=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pl=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*y,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let A=Math.sqrt(_),M=Math.atan2(A,d*x);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}let T=a*x;if(l=l*m+f*T,c=c*m+p*T,h=h*m+g*T,u=u*m+y*T,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new I,fu=new pn,In=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),jr.subVectors(this.max,hr),ls.subVectors(e.a,hr),cs.subVectors(e.b,hr),hs.subVectors(e.c,hr),gi.subVectors(cs,ls),yi.subVectors(hs,cs),Fi.subVectors(ls,hs);let t=[0,-gi.z,gi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!$a(t,ls,cs,hs,jr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,ls,cs,hs,jr))?!1:(Qr.crossVectors(gi,yi),t=[Qr.x,Qr.y,Qr.z],$a(t,ls,cs,hs,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ii=[new I,new I,new I,new I,new I,new I,new I,new I],Bn=new I,Jr=new In,ls=new I,cs=new I,hs=new I,gi=new I,yi=new I,Fi=new I,hr=new I,jr=new I,Qr=new I,zi=new I;function $a(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){zi.fromArray(s,r);let a=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kp=new In,ur=new I,Ka=new I,An=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Ka)),this.expandByPoint(ur.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new I,Ja=new I,eo=new I,xi=new I,ja=new I,to=new I,Qa=new I,Os=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ja.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(Ja);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=xi.dot(this.direction),l=-xi.dot(eo),c=xi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ja).addScaledVector(eo,f),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,r){ja.subVectors(t,e),to.subVectors(n,e),Qa.crossVectors(ja,to);let o=this.direction.dot(Qa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);let l=a*this.direction.dot(to.crossVectors(xi,to));if(l<0)return null;let c=a*this.direction.dot(ja.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,jp)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),_i.crossVectors(n,Sn),_i.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),_i.crossVectors(n,Sn)),_i.normalize(),no.crossVectors(Sn,_i),i[0]=_i.x,i[4]=no.x,i[8]=Sn.x,i[1]=_i.y,i[5]=no.y,i[9]=Sn.y,i[2]=_i.z,i[6]=no.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],x=n[3],_=n[7],T=n[11],A=n[15],M=i[0],b=i[4],U=i[8],E=i[12],R=i[1],H=i[5],X=i[9],te=i[13],L=i[2],C=i[6],D=i[10],N=i[14],F=i[3],z=i[7],B=i[11],Q=i[15];return r[0]=o*M+a*R+l*L+c*F,r[4]=o*b+a*H+l*C+c*z,r[8]=o*U+a*X+l*D+c*B,r[12]=o*E+a*te+l*N+c*Q,r[1]=h*M+u*R+f*L+p*F,r[5]=h*b+u*H+f*C+p*z,r[9]=h*U+u*X+f*D+p*B,r[13]=h*E+u*te+f*N+p*Q,r[2]=g*M+y*R+m*L+d*F,r[6]=g*b+y*H+m*C+d*z,r[10]=g*U+y*X+m*D+d*B,r[14]=g*E+y*te+m*N+d*Q,r[3]=x*M+_*R+T*L+A*F,r[7]=x*b+_*H+T*C+A*z,r[11]=x*U+_*X+T*D+A*B,r[15]=x*E+_*te+T*N+A*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],x=u*m*c-y*f*c+y*l*p-a*m*p-u*l*d+a*f*d,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,T=h*y*c-g*u*c+g*a*p-o*y*p-h*a*d+o*u*d,A=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,M=t*x+n*_+i*T+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/M;return e[0]=x*b,e[1]=(y*f*r-u*m*r-y*i*p+n*m*p+u*i*d-n*f*d)*b,e[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*d+n*l*d)*b,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*p-n*l*p)*b,e[4]=_*b,e[5]=(h*m*r-g*f*r+g*i*p-t*m*p-h*i*d+t*f*d)*b,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*d-t*l*d)*b,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*p+t*l*p)*b,e[8]=T*b,e[9]=(g*u*r-h*y*r-g*n*p+t*y*p+h*n*d-t*u*d)*b,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*d+t*a*d)*b,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*b,e[12]=A*b,e[13]=(h*y*i-g*u*i+g*n*f-t*y*f-h*n*m+t*u*m)*b,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*m-t*a*m)*b,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,y=o*h,m=o*u,d=a*u,x=l*c,_=l*h,T=l*u,A=n.x,M=n.y,b=n.z;return i[0]=(1-(y+d))*A,i[1]=(p+T)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(p-T)*M,i[5]=(1-(f+d))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(g+_)*b,i[9]=(m-x)*b,i[10]=(1-(f+y))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=us.set(i[0],i[1],i[2]).length(),o=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ui){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(a===ui)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ui){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,p=(n+i)*h,g,y;if(a===ui)g=(o+r)*u,y=-2*u;else if(a===Uo)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new I,Fn=new qe,Jp=new I(0,0,0),jp=new I(1,1,1),_i=new I,no=new I,Sn=new I,du=new qe,pu=new pn,wi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,mu=new I,fs=new pn,ri=new qe,io=new I,fr=new I,e0=new I,t0=new pn,gu=new I(1,0,0),yu=new I(0,1,0),xu=new I(0,0,1),n0={type:"added"},i0={type:"removed"},Pt=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new wi,n=new pn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new rt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(fr,io,this.up):ri.lookAt(io,fr,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(ri),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(n0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new I,oi=new I,el=new I,ai=new I,ds=new I,ps=new I,_u=new I,tl=new I,nl=new I,il=new I,so=!1,Yi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zn.subVectors(i,t),oi.subVectors(n,t),el.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(oi),l=zn.dot(el),c=oi.dot(oi),h=oi.dot(el),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getUV(e,t,n,i,r,o,a,l){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),oi.subVectors(e,t),zn.cross(oi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),zn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ds.subVectors(i,n),ps.subVectors(r,n),tl.subVectors(e,n);let l=ds.dot(tl),c=ps.dot(tl);if(l<=0&&c<=0)return t.copy(n);nl.subVectors(e,i);let h=ds.dot(nl),u=ps.dot(nl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ds,o);il.subVectors(e,r);let p=ds.dot(il),g=ps.dot(il);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ps,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _u.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(_u,a);let d=1/(m+y+f);return o=y*d,a=f*d,t.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function sl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=mc(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sl(o,r,e+1/3),this.g=sl(o,r,e),this.b=sl(o,r,e-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(e,t=at){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=If[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return dt.fromWorkingColorSpace(an.copy(this),e),Math.round(Wt(an.r*255,0,255))*65536+Math.round(Wt(an.g*255,0,255))*256+Math.round(Wt(an.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=at){dt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(ro);let n=Er(vi.h,ro.h,t),i=Er(vi.s,ro.s,t),r=Er(vi.l,ro.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new De;De.NAMES=If;var s0=0,xn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Cs,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==El&&(n.blendSrc=this.blendSrc),this.blendDst!==Tl&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ct=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new I,oo=new ye,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}};var zo=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ko=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var r0=0,Ln=new qe,rl=new Pt,ms=new I,bn=new In,dr=new In,Jt=new I,Yt=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lf(e)?ko:zo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(bn.min,dr.min),bn.expandByPoint(Jt),Jt.addVectors(bn.max,dr.max),bn.expandByPoint(Jt)):(bn.expandByPoint(dr.min),bn.expandByPoint(dr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Jt.add(ms)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let R=0;R<a;R++)c[R]=new I,h[R]=new I;let u=new I,f=new I,p=new I,g=new ye,y=new ye,m=new ye,d=new I,x=new I;function _(R,H,X){u.fromArray(i,R*3),f.fromArray(i,H*3),p.fromArray(i,X*3),g.fromArray(o,R*2),y.fromArray(o,H*2),m.fromArray(o,X*2),f.sub(u),p.sub(u),y.sub(g),m.sub(g);let te=1/(y.x*m.y-m.x*y.y);isFinite(te)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(te),x.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(te),c[R].add(d),c[H].add(d),c[X].add(d),h[R].add(x),h[H].add(x),h[X].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let R=0,H=T.length;R<H;++R){let X=T[R],te=X.start,L=X.count;for(let C=te,D=te+L;C<D;C+=3)_(n[C+0],n[C+1],n[C+2])}let A=new I,M=new I,b=new I,U=new I;function E(R){b.fromArray(r,R*3),U.copy(b);let H=c[R];A.copy(H),A.sub(b.multiplyScalar(b.dot(H))).normalize(),M.crossVectors(U,H);let te=M.dot(h[R])<0?-1:1;l[R*4]=A.x,l[R*4+1]=A.y,l[R*4+2]=A.z,l[R*4+3]=te}for(let R=0,H=T.length;R<H;++R){let X=T[R],te=X.start,L=X.count;for(let C=te,D=te+L;C<D;C+=3)E(n[C+0]),E(n[C+1]),E(n[C+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new qe,ki=new Os,ao=new An,Mu=new I,gs=new I,ys=new I,xs=new I,ol=new I,lo=new I,co=new ye,ho=new ye,uo=new ye,Eu=new I,Tu=new I,Su=new I,fo=new I,po=new I,k=class extends Pt{constructor(e=new Yt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ol.fromBufferAttribute(u,e),o?lo.addScaledVector(ol,h):lo.addScaledVector(ol.sub(t),h))}t.add(lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(ao.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ao,Mu)===null||ki.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),ki.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=x,A=_;T<A;T+=3){let M=a.getX(T),b=a.getX(T+1),U=a.getX(T+2);i=mo(this,d,e,n,c,h,u,M,b,U),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=a.getX(m),_=a.getX(m+1),T=a.getX(m+2);i=mo(this,o,e,n,c,h,u,x,_,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let T=x,A=_;T<A;T+=3){let M=T,b=T+1,U=T+2;i=mo(this,d,e,n,c,h,u,M,b,U),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=m,_=m+1,T=m+2;i=mo(this,o,e,n,c,h,u,x,_,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function o0(s,e,t,n,i,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===wn,a),l===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:s}}function mo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,gs),s.getVertexPosition(l,ys),s.getVertexPosition(c,xs);let h=o0(s,e,t,n,gs,ys,xs,fo);if(h){i&&(co.fromBufferAttribute(i,a),ho.fromBufferAttribute(i,l),uo.fromBufferAttribute(i,c),h.uv=Yi.getInterpolation(fo,gs,ys,xs,co,ho,uo,new ye)),r&&(co.fromBufferAttribute(r,a),ho.fromBufferAttribute(r,l),uo.fromBufferAttribute(r,c),h.uv1=Yi.getInterpolation(fo,gs,ys,xs,co,ho,uo,new ye),h.uv2=h.uv1),o&&(Eu.fromBufferAttribute(o,a),Tu.fromBufferAttribute(o,l),Su.fromBufferAttribute(o,c),h.normal=Yi.getInterpolation(fo,gs,ys,xs,Eu,Tu,Su,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Yi.getNormal(gs,ys,xs,u.normal),h.face=u}return h}var $=class s extends Yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function g(y,m,d,x,_,T,A,M,b,U,E){let R=T/b,H=A/U,X=T/2,te=A/2,L=M/2,C=b+1,D=U+1,N=0,F=0,z=new I;for(let B=0;B<D;B++){let Q=B*H-te;for(let re=0;re<C;re++){let W=re*R-X;z[y]=W*x,z[m]=Q*_,z[d]=L,c.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[d]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(re/b),u.push(1-B/U),N+=1}}for(let B=0;B<U;B++)for(let Q=0;Q<b;Q++){let re=f+Q+C*B,W=f+Q+C*(B+1),ee=f+(Q+1)+C*(B+1),de=f+(Q+1)+C*B;l.push(re,W,de),l.push(W,ee,de),F+=6}a.addGroup(p,F,E),p+=F,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function a0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Df(s){return s.getRenderTarget()===null?s.outputColorSpace:dt.workingColorSpace}var Ys={clone:Bs,merge:un},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=a0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fs=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends Fs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=-90,vs=1,Ll=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(_s,vs,e,t);i.layers=this.layers,this.add(i);let r=new Ft(_s,vs,e,t);r.layers=this.layers,this.add(r);let o=new Ft(_s,vs,e,t);o.layers=this.layers,this.add(o);let a=new Ft(_s,vs,e,t);a.layers=this.layers,this.add(a);let l=new Ft(_s,vs,e,t);l.layers=this.layers,this.add(l);let c=new Ft(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends tn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===$i?at:gn),this.texture=new Go(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ti});r.uniforms.tEquirect.value=t;let o=new k(i,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Ct),new Ll(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},al=new I,h0=new I,u0=new rt,kn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=al.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(al),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),i=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new An,go=new I,Cr=class{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],x=i[13],_=i[14],T=i[15];if(n[0].setComponents(l-r,f-c,m-p,T-d).normalize(),n[1].setComponents(l+r,f+c,m+p,T+d).normalize(),n[2].setComponents(l+o,f+h,m+g,T+x).normalize(),n[3].setComponents(l-o,f-h,m-g,T-x).normalize(),n[4].setComponents(l-a,f-u,m-y,T-_).normalize(),t===ui)n[5].setComponents(l+a,f+u,m+y,T+_).normalize();else if(t===Uo)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function f0(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,p=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let y;if(u instanceof Float32Array)y=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=s.SHORT;else if(u instanceof Uint32Array)y=s.UNSIGNED_INT;else if(u instanceof Int32Array)y=s.INT;else if(u instanceof Int8Array)y=s.BYTE;else if(u instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let d=g[y];t?s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Ce=class s extends Yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){let x=d*f-o;for(let _=0;_<c;_++){let T=_*u-r;g.push(T,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let _=x+c*d,T=x+c*(d+1),A=x+1+c*(d+1),M=x+1+c*d;p.push(_,T,M),p.push(T,A,M)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`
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
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,Fg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:y0,alphatest_pars_fragment:x0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:M0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:S0,bsdfs:b0,iridescence_fragment:w0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:I0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:H0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:F0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:q0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:om,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:J0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:em,lightmap_fragment:tm,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:Mm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphcolor_vertex:wm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Im,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Fm,opaque_fragment:zm,packing:km,premultiplied_alpha_fragment:Gm,project_vertex:Vm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:$m,shadowmap_vertex:Km,shadowmask_pars_fragment:Jm,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:yg,depth_vert:xg,depth_frag:_g,distanceRGBA_vert:vg,distanceRGBA_frag:Mg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Ig,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Hg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:Fg,points_vert:zg,points_frag:kg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},ge={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Yn={basic:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([ge.points,ge.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([ge.common,ge.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([ge.sprite,ge.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:un([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:un([ge.lights,ge.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Yn.physical={uniforms:un([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var yo={r:0,b:0,g:0};function Yg(s,e,t,n,i,r,o){let a=new De(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(m,d){let x=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?t:e).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===la)?(h===void 0&&(h=new k(new $(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Bs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=dt.getTransfer(_.colorSpace)!==Rt,(u!==_||f!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new k(new Ce(2,2),new _n({name:"BackgroundMaterial",uniforms:Bs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=dt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,d){m.getRGB(yo,Df(s)),n.buffers.color.setClear(yo.r,yo.g,yo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function qg(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(L,C,D,N,F){let z=!1;if(o){let B=y(N,D,C);c!==B&&(c=B,p(c.object)),z=d(L,N,D,F),z&&x(L,N,D,F)}else{let B=C.wireframe===!0;(c.geometry!==N.id||c.program!==D.id||c.wireframe!==B)&&(c.geometry=N.id,c.program=D.id,c.wireframe=B,z=!0)}F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,U(L,C,D,N),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,C,D){let N=D.wireframe===!0,F=a[L.id];F===void 0&&(F={},a[L.id]=F);let z=F[C.id];z===void 0&&(z={},F[C.id]=z);let B=z[N];return B===void 0&&(B=m(f()),z[N]=B),B}function m(L){let C=[],D=[],N=[];for(let F=0;F<i;F++)C[F]=0,D[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,C,D,N){let F=c.attributes,z=C.attributes,B=0,Q=D.getAttributes();for(let re in Q)if(Q[re].location>=0){let ee=F[re],de=z[re];if(de===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),ee===void 0||ee.attribute!==de||de&&ee.data!==de.data)return!0;B++}return c.attributesNum!==B||c.index!==N}function x(L,C,D,N){let F={},z=C.attributes,B=0,Q=D.getAttributes();for(let re in Q)if(Q[re].location>=0){let ee=z[re];ee===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let de={};de.attribute=ee,ee&&ee.data&&(de.data=ee.data),F[re]=de,B++}c.attributes=F,c.attributesNum=B,c.index=N}function _(){let L=c.newAttributes;for(let C=0,D=L.length;C<D;C++)L[C]=0}function T(L){A(L,0)}function A(L,C){let D=c.newAttributes,N=c.enabledAttributes,F=c.attributeDivisors;D[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),F[L]!==C&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,C),F[L]=C)}function M(){let L=c.newAttributes,C=c.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==L[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function b(L,C,D,N,F,z,B){B===!0?s.vertexAttribIPointer(L,C,D,F,z):s.vertexAttribPointer(L,C,D,N,F,z)}function U(L,C,D,N){if(n.isWebGL2===!1&&(L.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let F=N.attributes,z=D.getAttributes(),B=C.defaultAttributeValues;for(let Q in z){let re=z[Q];if(re.location>=0){let W=F[Q];if(W===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let ee=W.normalized,de=W.itemSize,Ee=t.get(W);if(Ee===void 0)continue;let Te=Ee.buffer,ze=Ee.type,ke=Ee.bytesPerElement,Le=n.isWebGL2===!0&&(ze===s.INT||ze===s.UNSIGNED_INT||W.gpuType===_f);if(W.isInterleavedBufferAttribute){let Ke=W.data,Y=Ke.stride,Ut=W.offset;if(Ke.isInstancedInterleavedBuffer){for(let Ie=0;Ie<re.locationSize;Ie++)A(re.location+Ie,Ke.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let Ie=0;Ie<re.locationSize;Ie++)T(re.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Ie=0;Ie<re.locationSize;Ie++)b(re.location+Ie,de/re.locationSize,ze,ee,Y*ke,(Ut+de/re.locationSize*Ie)*ke,Le)}else{if(W.isInstancedBufferAttribute){for(let Ke=0;Ke<re.locationSize;Ke++)A(re.location+Ke,W.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ke=0;Ke<re.locationSize;Ke++)T(re.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Ke=0;Ke<re.locationSize;Ke++)b(re.location+Ke,de/re.locationSize,ze,ee,de*ke,de/re.locationSize*Ke*ke,Le)}}else if(B!==void 0){let ee=B[Q];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(re.location,ee);break;case 3:s.vertexAttrib3fv(re.location,ee);break;case 4:s.vertexAttrib4fv(re.location,ee);break;default:s.vertexAttrib1fv(re.location,ee)}}}}M()}function E(){X();for(let L in a){let C=a[L];for(let D in C){let N=C[D];for(let F in N)g(N[F].object),delete N[F];delete C[D]}delete a[L]}}function R(L){if(a[L.id]===void 0)return;let C=a[L.id];for(let D in C){let N=C[D];for(let F in N)g(N[F].object),delete N[F];delete C[D]}delete a[L.id]}function H(L){for(let C in a){let D=a[C];if(D[L.id]===void 0)continue;let N=D[L.id];for(let F in N)g(N[F].object),delete N[F];delete D[L.id]}}function X(){te(),h=!0,c!==l&&(c=l,p(c.object))}function te(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:X,resetDefaultState:te,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:T,disableUnusedAttributes:M}}function Zg(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function $g(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),d=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=o||e.has("OES_texture_float"),A=_&&T,M=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:A,maxSamples:M}}function Kg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new kn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,T=d.clippingState||null;l.value=T,T=h(g,f,_,p);for(let A=0;A!==_;++A)T[A]=t[A];d.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=p+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,T=p;_!==y;++_,T+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Jg(s){let e=new WeakMap;function t(o,a){return a===Sl?o.mapping=Is:a===bl&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Il(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zs=class extends Fs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,bu=[.125,.215,.35,.446,.526,.582],Xi=20,ll=new zs,wu=new De,cl=null,hl=0,ul=0,Vi=(1+Math.sqrt(5))/2,Ms=1/Vi,Au=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Vi,Ms),new I(0,Vi,-Ms),new I(Ms,0,Vi),new I(-Ms,0,Vi),new I(Vi,Ms,0),new I(-Vi,Ms,0)],Vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,hl,ul),e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Ki,format:mn,colorSpace:Xt,depthBuffer:!1},i=Ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Qg(r,e,t)}return i}_compileMaterial(e){let t=new k(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,n,i){let a=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(wu),h.toneMapping=Zn,h.autoClear=!1;let p=new ct({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new k(new $,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(wu),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let _=this._cubeSize;xo(i,x*_,d>2?_:0,_,_),h.setRenderTarget(i),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Is||e.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new k(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;xo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Au[(i-1)%Au.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new k(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let d=[],x=0;for(let b=0;b<Xi;++b){let U=b/y,E=Math.exp(-U*U/2);d.push(E),b===0?x+=E:b<m&&(x+=2*E)}for(let b=0;b<d.length;b++)d[b]=d[b]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[i],A=3*T*(i>_-As?i-_+As:0),M=4*(this._cubeSize-T);xo(t,A,M,3*T,2*T),l.setRenderTarget(t),l.render(u,ll)}};function jg(s){let e=[],t=[],n=[],i=s,r=s-As+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-As?l=bu[o-s+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,d=1,x=new Float32Array(y*g*p),_=new Float32Array(m*g*p),T=new Float32Array(d*g*p);for(let M=0;M<p;M++){let b=M%3*2/3-1,U=M>2?0:-1,E=[b,U,0,b+2/3,U,0,b+2/3,U+1,0,b,U,0,b+2/3,U+1,0,b,U+1,0];x.set(E,y*g*M),_.set(f,m*g*M);let R=[M,M,M,M,M,M];T.set(R,d*g*M)}let A=new Yt;A.setAttribute("position",new Gt(x,y)),A.setAttribute("uv",new Gt(_,m)),A.setAttribute("faceIndex",new Gt(T,d)),e.push(A),i>As&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ru(s,e,t){let n=new dn(s,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Qg(s,e,t){let n=new Float32Array(Xi),i=new I(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Cu(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Pu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function ey(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sl||l===bl,h=l===Is||l===Ds;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Vo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Vo(s));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ty(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ny(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,d=y.length;m<d;m++)e.update(y[m],s.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,T=x.length;_<T;_+=3){let A=x[_+0],M=x[_+1],b=x[_+2];f.push(A,M,M,b,b,A)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,T=x.length/3-1;_<T;_+=3){let A=_+0,M=_+1,b=_+2;f.push(A,M,M,b,b,A)}}else return;let m=new(Lf(f)?ko:zo)(f,1);m.version=y;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function iy(s,e,t,n){let i=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){s.drawElements(r,g,a,p*l),t.update(g,r,1)}function u(p,g,y){if(y===0)return;let m,d;if(i)m=s,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,a,p*l,y),t.update(g,r,y)}function f(p,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,y);let d=0;for(let x=0;x<y;x++)d+=g[x];t.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function sy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ry(s,e){return s[0]-e[0]}function oy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function ay(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new yt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==g){let L=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],U=0;x===!0&&(U=1),_===!0&&(U=2),T===!0&&(U=3);let E=h.attributes.position.count*U,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let H=new Float32Array(E*R*4*g),X=new Bo(H,E,R,g);X.type=hi,X.needsUpdate=!0;let te=U*4;for(let C=0;C<g;C++){let D=A[C],N=M[C],F=b[C],z=E*R*4*C;for(let B=0;B<D.count;B++){let Q=B*te;x===!0&&(o.fromBufferAttribute(D,B),H[z+Q+0]=o.x,H[z+Q+1]=o.y,H[z+Q+2]=o.z,H[z+Q+3]=0),_===!0&&(o.fromBufferAttribute(N,B),H[z+Q+4]=o.x,H[z+Q+5]=o.y,H[z+Q+6]=o.z,H[z+Q+7]=0),T===!0&&(o.fromBufferAttribute(F,B),H[z+Q+8]=o.x,H[z+Q+9]=o.y,H[z+Q+10]=o.z,H[z+Q+11]=F.itemSize===4?o.w:1)}}y={count:g,texture:X,size:new ye(E,R)},r.set(h,y),h.addEventListener("dispose",L)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",d),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<p;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(oy);for(let _=0;_<8;_++)_<p&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(ry);let y=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let _=0;_<8;_++){let T=a[_],A=T[0],M=T[1];A!==Number.MAX_SAFE_INTEGER&&M?(y&&h.getAttribute("morphTarget"+_)!==y[A]&&h.setAttribute("morphTarget"+_,y[A]),m&&h.getAttribute("morphNormal"+_)!==m[A]&&h.setAttribute("morphNormal"+_,m[A]),i[_]=M,d+=M):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let x=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function ly(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Wo=class extends tn{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Zi,h!==Zi&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=Mi),n===void 0&&h===Us&&(n=qi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nf=new tn,Hf=new Wo(1,1);Hf.compareFunction=Cf;var Of=new Bo,Bf=new Pl,Ff=new Go,Lu=[],Iu=[],Du=new Float32Array(16),Uu=new Float32Array(9),Nu=new Float32Array(4);function qs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Lu[i];if(r===void 0&&(r=new Float32Array(i),Lu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ua(s,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function cy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function dy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Nu.set(n),s.uniformMatrix2fv(this.addr,!1,Nu),Zt(t,n)}}function py(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Uu.set(n),s.uniformMatrix3fv(this.addr,!1,Uu),Zt(t,n)}}function my(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Du.set(n),s.uniformMatrix4fv(this.addr,!1,Du),Zt(t,n)}}function gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function _y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function vy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function My(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function Ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Sy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Hf:Nf;t.setTexture2D(e||r,i)}function by(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bf,i)}function wy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ff,i)}function Ay(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Of,i)}function Ry(s){switch(s){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return yy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return My;case 36295:return Ey;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(s,e){s.uniform1fv(this.addr,e)}function Py(s,e){let t=qs(e,this.size,2);s.uniform2fv(this.addr,t)}function Ly(s,e){let t=qs(e,this.size,3);s.uniform3fv(this.addr,t)}function Iy(s,e){let t=qs(e,this.size,4);s.uniform4fv(this.addr,t)}function Dy(s,e){let t=qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Uy(s,e){let t=qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ny(s,e){let t=qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hy(s,e){s.uniform1iv(this.addr,e)}function Oy(s,e){s.uniform2iv(this.addr,e)}function By(s,e){s.uniform3iv(this.addr,e)}function Fy(s,e){s.uniform4iv(this.addr,e)}function zy(s,e){s.uniform1uiv(this.addr,e)}function ky(s,e){s.uniform2uiv(this.addr,e)}function Gy(s,e){s.uniform3uiv(this.addr,e)}function Vy(s,e){s.uniform4uiv(this.addr,e)}function Wy(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Nf,r[o])}function Xy(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bf,r[o])}function Yy(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ff,r[o])}function qy(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Of,r[o])}function Zy(s){switch(s){case 5126:return Cy;case 35664:return Py;case 35665:return Ly;case 35666:return Iy;case 35674:return Dy;case 35675:return Uy;case 35676:return Ny;case 5124:case 35670:return Hy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return Fy;case 5125:return zy;case 36294:return ky;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return qy}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Hu(s,e){s.seq.push(e),s.map[e.id]=e}function $y(s,e,t){let n=s.name,i=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),o=fl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hu(t,c===void 0?new Dl(a,s,e):new Ul(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Nl(a),Hu(t,u)),t=u}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);$y(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ou(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ky=37297,Jy=0;function jy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Qy(s){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(s),n;switch(e===t?n="":e===Do&&t===Io?n="LinearDisplayP3ToLinearSRGB":e===Io&&t===Do&&(n="LinearSRGBToLinearDisplayP3"),s){case Xt:case ha:return[n,"LinearTransferOETF"];case at:case pc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Bu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+jy(s.getShaderSource(e),o)}else return i}function ex(s,e){let t=Qy(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function tx(s,e){let t;switch(e){case op:t="Linear";break;case ap:t="Reinhard";break;case lp:t="OptimizedCineon";break;case cp:t="ACESFilmic";break;case up:t="AgX";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function nx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rs).join(`
`)}function sx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Rs(s){return s!==""}function Fu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(s){return s.replace(ox,lx)}var ax=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function lx(s,e){let t=et[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hl(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(s){return s.replace(cx,hx)}function hx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gu(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ux(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ds:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function px(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yf:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function mx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function gx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ux(t),c=fx(t),h=dx(t),u=px(t),f=mx(t),p=t.isWebGL2?"":nx(t),g=ix(t),y=sx(r),m=i.createProgram(),d,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Rs).join(`
`),d.length>0&&(d+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Rs).join(`
`),x.length>0&&(x+=`
`)):(d=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),x=[p,Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?et.tonemapping_pars_fragment:"",t.toneMapping!==Zn?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Hl(o),o=Fu(o,t),o=zu(o,t),a=Hl(a),a=Fu(a,t),a=zu(a,t),o=ku(o),a=ku(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=_+d+o,A=_+x+a,M=Ou(i,i.VERTEX_SHADER,T),b=Ou(i,i.FRAGMENT_SHADER,A);i.attachShader(m,M),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function U(X){if(s.debug.checkShaderErrors){let te=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(M).trim(),C=i.getShaderInfoLog(b).trim(),D=!0,N=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,b);else{let F=Bu(i,M,"vertex"),z=Bu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+te+`
`+F+`
`+z)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(L===""||C==="")&&(N=!1);N&&(X.diagnostics={runnable:D,programLog:te,vertexShader:{log:L,prefix:d},fragmentShader:{log:C,prefix:x}})}i.deleteShader(M),i.deleteShader(b),E=new Ls(i,m),R=rx(i,m)}let E;this.getUniforms=function(){return E===void 0&&U(this),E};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(m,Ky)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var yx=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bl(e),t.set(e,n)),n}},Bl=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function xx(s,e,t,n,i,r,o){let a=new Fo,l=new Ol,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return E===0?"uv":`uv${E}`}function m(E,R,H,X,te){let L=X.fog,C=te.geometry,D=E.isMeshStandardMaterial?X.environment:null,N=(E.isMeshStandardMaterial?t:e).get(E.envMap||D),F=N&&N.mapping===la?N.image.height:null,z=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=B!==void 0?B.length:0,re=0;C.morphAttributes.position!==void 0&&(re=1),C.morphAttributes.normal!==void 0&&(re=2),C.morphAttributes.color!==void 0&&(re=3);let W,ee,de,Ee;if(z){let ln=Yn[z];W=ln.vertexShader,ee=ln.fragmentShader}else W=E.vertexShader,ee=E.fragmentShader,l.update(E),de=l.getVertexShaderID(E),Ee=l.getFragmentShaderID(E);let Te=s.getRenderTarget(),ze=te.isInstancedMesh===!0,ke=te.isBatchedMesh===!0,Le=!!E.map,Ke=!!E.matcap,Y=!!N,Ut=!!E.aoMap,Ie=!!E.lightMap,Oe=!!E.bumpMap,Ae=!!E.normalMap,he=!!E.displacementMap,ne=!!E.emissiveMap,w=!!E.metalnessMap,S=!!E.roughnessMap,G=E.anisotropy>0,ie=E.clearcoat>0,j=E.iridescence>0,J=E.sheen>0,ue=E.transmission>0,se=G&&!!E.anisotropyMap,fe=ie&&!!E.clearcoatMap,Pe=ie&&!!E.clearcoatNormalMap,Ue=ie&&!!E.clearcoatRoughnessMap,oe=j&&!!E.iridescenceMap,ft=j&&!!E.iridescenceThicknessMap,$e=J&&!!E.sheenColorMap,Ve=J&&!!E.sheenRoughnessMap,He=!!E.specularMap,Re=!!E.specularColorMap,Xe=!!E.specularIntensityMap,ut=ue&&!!E.transmissionMap,gt=ue&&!!E.thicknessMap,Je=!!E.gradientMap,me=!!E.alphaMap,O=E.alphaTest>0,_e=!!E.alphaHash,ve=!!E.extensions,We=!!C.attributes.uv1,Be=!!C.attributes.uv2,Tt=!!C.attributes.uv3,St=Zn;return E.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(St=s.toneMapping),{isWebGL2:h,shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:W,fragmentShader:ee,defines:E.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ke,instancing:ze,instancingColor:ze&&te.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Xt,map:Le,matcap:Ke,envMap:Y,envMapMode:Y&&N.mapping,envMapCubeUVHeight:F,aoMap:Ut,lightMap:Ie,bumpMap:Oe,normalMap:Ae,displacementMap:f&&he,emissiveMap:ne,normalMapObjectSpace:Ae&&E.normalMapType===Sp,normalMapTangentSpace:Ae&&E.normalMapType===Rf,metalnessMap:w,roughnessMap:S,anisotropy:G,anisotropyMap:se,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ue,iridescence:j,iridescenceMap:oe,iridescenceThicknessMap:ft,sheen:J,sheenColorMap:$e,sheenRoughnessMap:Ve,specularMap:He,specularColorMap:Re,specularIntensityMap:Xe,transmission:ue,transmissionMap:ut,thicknessMap:gt,gradientMap:Je,opaque:E.transparent===!1&&E.blending===Cs,alphaMap:me,alphaTest:O,alphaHash:_e,combine:E.combine,mapUv:Le&&y(E.map.channel),aoMapUv:Ut&&y(E.aoMap.channel),lightMapUv:Ie&&y(E.lightMap.channel),bumpMapUv:Oe&&y(E.bumpMap.channel),normalMapUv:Ae&&y(E.normalMap.channel),displacementMapUv:he&&y(E.displacementMap.channel),emissiveMapUv:ne&&y(E.emissiveMap.channel),metalnessMapUv:w&&y(E.metalnessMap.channel),roughnessMapUv:S&&y(E.roughnessMap.channel),anisotropyMapUv:se&&y(E.anisotropyMap.channel),clearcoatMapUv:fe&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&y(E.sheenRoughnessMap.channel),specularMapUv:He&&y(E.specularMap.channel),specularColorMapUv:Re&&y(E.specularColorMap.channel),specularIntensityMapUv:Xe&&y(E.specularIntensityMap.channel),transmissionMapUv:ut&&y(E.transmissionMap.channel),thicknessMapUv:gt&&y(E.thicknessMap.channel),alphaMapUv:me&&y(E.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ae||G),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:Be,vertexUv3s:Tt,pointsUvs:te.isPoints===!0&&!!C.attributes.uv&&(Le||me),fog:!!L,useFog:E.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:te.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Le&&E.map.isVideoTexture===!0&&dt.getTransfer(E.map.colorSpace)===Rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ht,flipSided:E.side===jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:ve&&E.extensions.derivatives===!0,extensionFragDepth:ve&&E.extensions.fragDepth===!0,extensionDrawBuffers:ve&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:ve&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ve&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let H in E.defines)R.push(H),R.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(x(R,E),_(R,E),R.push(s.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapCubeUVHeight),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.morphAttributeCount),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function _(E,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),E.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function T(E){let R=g[E.type],H;if(R){let X=Yn[R];H=Ys.clone(X.uniforms)}else H=E.uniforms;return H}function A(E,R){let H;for(let X=0,te=c.length;X<te;X++){let L=c[X];if(L.cacheKey===R){H=L,++H.usedTimes;break}}return H===void 0&&(H=new gx(s,R,E,r),c.push(H)),H}function M(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),E.destroy()}}function b(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:T,acquireProgram:A,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:U}}function _x(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function vx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Vu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,p,g,y,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),e++,d}function a(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||vx),n.length>1&&n.sort(f||Vu),i.length>1&&i.sort(f||Vu)}function h(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Mx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Wu,s.set(n,[o])):i>=r.length?(o=new Wu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ex(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Tx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sx=0;function bx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wx(s,e){let t=new Ex,n=Tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new qe,a=new qe;function l(h,u){let f=0,p=0,g=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let y=0,m=0,d=0,x=0,_=0,T=0,A=0,M=0,b=0,U=0,E=0;h.sort(bx);let R=u===!0?Math.PI:1;for(let X=0,te=h.length;X<te;X++){let L=h[X],C=L.color,D=L.intensity,N=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=C.r*D*R,p+=C.g*D*R,g+=C.b*D*R;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],D);E++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity*R),L.castShadow){let B=L.shadow,Q=n.get(L);Q.shadowBias=B.bias,Q.shadowNormalBias=B.normalBias,Q.shadowRadius=B.radius,Q.shadowMapSize=B.mapSize,i.directionalShadow[y]=Q,i.directionalShadowMap[y]=F,i.directionalShadowMatrix[y]=L.shadow.matrix,T++}i.directional[y]=z,y++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(C).multiplyScalar(D*R),z.distance=N,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[d]=z;let B=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,B.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[d]=B.matrix,L.castShadow){let Q=n.get(L);Q.shadowBias=B.bias,Q.shadowNormalBias=B.normalBias,Q.shadowRadius=B.radius,Q.shadowMapSize=B.mapSize,i.spotShadow[d]=Q,i.spotShadowMap[d]=F,M++}d++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(C).multiplyScalar(D),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=z,x++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity*R),z.distance=L.distance,z.decay=L.decay,L.castShadow){let B=L.shadow,Q=n.get(L);Q.shadowBias=B.bias,Q.shadowNormalBias=B.normalBias,Q.shadowRadius=B.radius,Q.shadowMapSize=B.mapSize,Q.shadowCameraNear=B.camera.near,Q.shadowCameraFar=B.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=L.shadow.matrix,A++}i.point[m]=z,m++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(D*R),z.groundColor.copy(L.groundColor).multiplyScalar(D*R),i.hemi[_]=z,_++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=g;let H=i.hash;(H.directionalLength!==y||H.pointLength!==m||H.spotLength!==d||H.rectAreaLength!==x||H.hemiLength!==_||H.numDirectionalShadows!==T||H.numPointShadows!==A||H.numSpotShadows!==M||H.numSpotMaps!==b||H.numLightProbes!==E)&&(i.directional.length=y,i.spot.length=d,i.rectArea.length=x,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=M+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=E,H.directionalLength=y,H.pointLength=m,H.spotLength=d,H.rectAreaLength=x,H.hemiLength=_,H.numDirectionalShadows=T,H.numPointShadows=A,H.numSpotShadows=M,H.numSpotMaps=b,H.numLightProbes=E,i.version=Sx++)}function c(h,u){let f=0,p=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let T=h[x];if(T.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(T.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),a.identity(),o.copy(T.matrixWorld),o.premultiply(d),a.extractRotation(o),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),p++}else if(T.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:i}}function Xu(s,e){let t=new wx(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ax(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Xu(s,e),t.set(r,[l])):o>=a.length?(l=new Xu(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Fl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Px(s,e,t){let n=new Cr,i=new ye,r=new ye,o=new yt,a=new Fl({depthPacking:Tp}),l=new zl,c={},h=t.maxTextureSize,u={[wn]:jt,[jt]:wn,[Ht]:Ht},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new k(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let d=this.type;this.render=function(M,b,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),R=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Ti),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let te=d!==ci&&this.type===ci,L=d===ci&&this.type!==ci;for(let C=0,D=M.length;C<D;C++){let N=M[C],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let z=F.getFrameExtents();if(i.multiply(z),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,F.mapSize.y=r.y)),F.map===null||te===!0||L===!0){let Q=this.type!==ci?{minFilter:Vt,magFilter:Vt}:{};F.map!==null&&F.map.dispose(),F.map=new dn(i.x,i.y,Q),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let B=F.getViewportCount();for(let Q=0;Q<B;Q++){let re=F.getViewport(Q);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),X.viewport(o),F.updateMatrices(N,Q),n=F.getFrustum(),T(b,U,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&x(F,U),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(E,R,H)};function x(M,b){let U=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new dn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(b,null,U,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(b,null,U,p,y,null)}function _(M,b,U,E){let R=null,H=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)R=H;else if(R=U.isPointLight===!0?l:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let X=R.uuid,te=b.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let C=L[te];C===void 0&&(C=R.clone(),L[te]=C,b.addEventListener("dispose",A)),R=C}if(R.visible=b.visible,R.wireframe=b.wireframe,E===ci?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,U.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=s.properties.get(R);X.light=U}return R}function T(M,b,U,E,R){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ci)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);let te=e.update(M),L=M.material;if(Array.isArray(L)){let C=te.groups;for(let D=0,N=C.length;D<N;D++){let F=C[D],z=L[F.materialIndex];if(z&&z.visible){let B=_(M,z,E,R);M.onBeforeShadow(s,M,b,U,te,B,F),s.renderBufferDirect(U,null,te,B,M,F),M.onAfterShadow(s,M,b,U,te,B,F)}}}else if(L.visible){let C=_(M,L,E,R);M.onBeforeShadow(s,M,b,U,te,C,null),s.renderBufferDirect(U,null,te,C,M,null),M.onAfterShadow(s,M,b,U,te,C,null)}}let X=M.children;for(let te=0,L=X.length;te<L;te++)T(X[te],b,U,E,R)}function A(M){M.target.removeEventListener("dispose",A);for(let U in c){let E=c[U],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Lx(s,e,t){let n=t.isWebGL2;function i(){let O=!1,_e=new yt,ve=null,We=new yt(0,0,0,0);return{setMask:function(Be){ve!==Be&&!O&&(s.colorMask(Be,Be,Be,Be),ve=Be)},setLocked:function(Be){O=Be},setClear:function(Be,Tt,St,$t,ln){ln===!0&&(Be*=$t,Tt*=$t,St*=$t),_e.set(Be,Tt,St,$t),We.equals(_e)===!1&&(s.clearColor(Be,Tt,St,$t),We.copy(_e))},reset:function(){O=!1,ve=null,We.set(-1,0,0,0)}}}function r(){let O=!1,_e=null,ve=null,We=null;return{setTest:function(Be){Be?ke(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Be){_e!==Be&&!O&&(s.depthMask(Be),_e=Be)},setFunc:function(Be){if(ve!==Be){switch(Be){case Jd:s.depthFunc(s.NEVER);break;case jd:s.depthFunc(s.ALWAYS);break;case Qd:s.depthFunc(s.LESS);break;case Co:s.depthFunc(s.LEQUAL);break;case ep:s.depthFunc(s.EQUAL);break;case tp:s.depthFunc(s.GEQUAL);break;case np:s.depthFunc(s.GREATER);break;case ip:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Be}},setLocked:function(Be){O=Be},setClear:function(Be){We!==Be&&(s.clearDepth(Be),We=Be)},reset:function(){O=!1,_e=null,ve=null,We=null}}}function o(){let O=!1,_e=null,ve=null,We=null,Be=null,Tt=null,St=null,$t=null,ln=null;return{setTest:function(bt){O||(bt?ke(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(bt){_e!==bt&&!O&&(s.stencilMask(bt),_e=bt)},setFunc:function(bt,cn,Xn){(ve!==bt||We!==cn||Be!==Xn)&&(s.stencilFunc(bt,cn,Xn),ve=bt,We=cn,Be=Xn)},setOp:function(bt,cn,Xn){(Tt!==bt||St!==cn||$t!==Xn)&&(s.stencilOp(bt,cn,Xn),Tt=bt,St=cn,$t=Xn)},setLocked:function(bt){O=bt},setClear:function(bt){ln!==bt&&(s.clearStencil(bt),ln=bt)},reset:function(){O=!1,_e=null,ve=null,We=null,Be=null,Tt=null,St=null,$t=null,ln=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,T=null,A=null,M=null,b=null,U=null,E=new De(0,0,0),R=0,H=!1,X=null,te=null,L=null,C=null,D=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=z>=2);let Q=null,re={},W=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),de=new yt().fromArray(W),Ee=new yt().fromArray(ee);function Te(O,_e,ve,We){let Be=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(O,Tt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<ve;St++)n&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(_e,0,s.RGBA,1,1,We,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(_e+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return Tt}let ze={};ze[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ze[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ke(s.DEPTH_TEST),l.setFunc(Co),ne(!1),w(wh),ke(s.CULL_FACE),Ae(Ti);function ke(O){f[O]!==!0&&(s.enable(O),f[O]=!0)}function Le(O){f[O]!==!1&&(s.disable(O),f[O]=!1)}function Ke(O,_e){return p[O]!==_e?(s.bindFramebuffer(O,_e),p[O]=_e,n&&(O===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=_e),O===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=_e)),!0):!1}function Y(O,_e){let ve=y,We=!1;if(O)if(ve=g.get(_e),ve===void 0&&(ve=[],g.set(_e,ve)),O.isWebGLMultipleRenderTargets){let Be=O.texture;if(ve.length!==Be.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,St=Be.length;Tt<St;Tt++)ve[Tt]=s.COLOR_ATTACHMENT0+Tt;ve.length=Be.length,We=!0}}else ve[0]!==s.COLOR_ATTACHMENT0&&(ve[0]=s.COLOR_ATTACHMENT0,We=!0);else ve[0]!==s.BACK&&(ve[0]=s.BACK,We=!0);We&&(t.isWebGL2?s.drawBuffers(ve):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ve))}function Ut(O){return m!==O?(s.useProgram(O),m=O,!0):!1}let Ie={[Wi]:s.FUNC_ADD,[Hd]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};if(n)Ie[Ch]=s.MIN,Ie[Ph]=s.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(Ie[Ch]=O.MIN_EXT,Ie[Ph]=O.MAX_EXT)}let Oe={[Bd]:s.ZERO,[Fd]:s.ONE,[zd]:s.SRC_COLOR,[El]:s.SRC_ALPHA,[Yd]:s.SRC_ALPHA_SATURATE,[Wd]:s.DST_COLOR,[Gd]:s.DST_ALPHA,[kd]:s.ONE_MINUS_SRC_COLOR,[Tl]:s.ONE_MINUS_SRC_ALPHA,[Xd]:s.ONE_MINUS_DST_COLOR,[Vd]:s.ONE_MINUS_DST_ALPHA,[qd]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[$d]:s.CONSTANT_ALPHA,[Kd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ae(O,_e,ve,We,Be,Tt,St,$t,ln,bt){if(O===Ti){d===!0&&(Le(s.BLEND),d=!1);return}if(d===!1&&(ke(s.BLEND),d=!0),O!==Nd){if(O!==x||bt!==H){if((_!==Wi||M!==Wi)&&(s.blendEquation(s.FUNC_ADD),_=Wi,M=Wi),bt)switch(O){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}T=null,A=null,b=null,U=null,E.set(0,0,0),R=0,x=O,H=bt}return}Be=Be||_e,Tt=Tt||ve,St=St||We,(_e!==_||Be!==M)&&(s.blendEquationSeparate(Ie[_e],Ie[Be]),_=_e,M=Be),(ve!==T||We!==A||Tt!==b||St!==U)&&(s.blendFuncSeparate(Oe[ve],Oe[We],Oe[Tt],Oe[St]),T=ve,A=We,b=Tt,U=St),($t.equals(E)===!1||ln!==R)&&(s.blendColor($t.r,$t.g,$t.b,ln),E.copy($t),R=ln),x=O,H=!1}function he(O,_e){O.side===Ht?Le(s.CULL_FACE):ke(s.CULL_FACE);let ve=O.side===jt;_e&&(ve=!ve),ne(ve),O.blending===Cs&&O.transparent===!1?Ae(Ti):Ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);let We=O.stencilWrite;c.setTest(We),We&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),G(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ke(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(O){X!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),X=O)}function w(O){O!==Id?(ke(s.CULL_FACE),O!==te&&(O===wh?s.cullFace(s.BACK):O===Dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),te=O}function S(O){O!==L&&(F&&s.lineWidth(O),L=O)}function G(O,_e,ve){O?(ke(s.POLYGON_OFFSET_FILL),(C!==_e||D!==ve)&&(s.polygonOffset(_e,ve),C=_e,D=ve)):Le(s.POLYGON_OFFSET_FILL)}function ie(O){O?ke(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function j(O){O===void 0&&(O=s.TEXTURE0+N-1),Q!==O&&(s.activeTexture(O),Q=O)}function J(O,_e,ve){ve===void 0&&(Q===null?ve=s.TEXTURE0+N-1:ve=Q);let We=re[ve];We===void 0&&(We={type:void 0,texture:void 0},re[ve]=We),(We.type!==O||We.texture!==_e)&&(Q!==ve&&(s.activeTexture(ve),Q=ve),s.bindTexture(O,_e||ze[O]),We.type=O,We.texture=_e)}function ue(){let O=re[Q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function se(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $e(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xe(O){de.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),de.copy(O))}function ut(O){Ee.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Ee.copy(O))}function gt(O,_e){let ve=u.get(_e);ve===void 0&&(ve=new WeakMap,u.set(_e,ve));let We=ve.get(O);We===void 0&&(We=s.getUniformBlockIndex(_e,O.name),ve.set(O,We))}function Je(O,_e){let We=u.get(_e).get(O);h.get(_e)!==We&&(s.uniformBlockBinding(_e,We,O.__bindingPointIndex),h.set(_e,We))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Q=null,re={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,T=null,A=null,M=null,b=null,U=null,E=new De(0,0,0),R=0,H=!1,X=null,te=null,L=null,C=null,D=null,de.set(0,0,s.canvas.width,s.canvas.height),Ee.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ke,disable:Le,bindFramebuffer:Ke,drawBuffers:Y,useProgram:Ut,setBlending:Ae,setMaterial:he,setFlipSided:ne,setCullFace:w,setLineWidth:S,setPolygonOffset:G,setScissorTest:ie,activeTexture:j,bindTexture:J,unbindTexture:ue,compressedTexImage2D:se,compressedTexImage3D:fe,texImage2D:He,texImage3D:Re,updateUBOMapping:gt,uniformBlockBinding:Je,texStorage2D:$e,texStorage3D:Ve,texSubImage2D:Pe,texSubImage3D:Ue,compressedTexSubImage2D:oe,compressedTexSubImage3D:ft,scissor:Xe,viewport:ut,reset:me}}function Ix(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):Rr("canvas")}function y(w,S,G,ie){let j=1;if((w.width>ie||w.height>ie)&&(j=ie/Math.max(w.width,w.height)),j<1||S===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let J=S?No:Math.floor,ue=J(j*w.width),se=J(j*w.height);u===void 0&&(u=g(ue,se));let fe=G?g(ue,se):u;return fe.width=ue,fe.height=se,fe.getContext("2d").drawImage(w,0,0,ue,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+ue+"x"+se+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Rl(w.width)&&Rl(w.height)}function d(w){return a?!1:w.wrapS!==fn||w.wrapT!==fn||w.minFilter!==Vt&&w.minFilter!==Ct}function x(w,S){return w.generateMipmaps&&S&&w.minFilter!==Vt&&w.minFilter!==Ct}function _(w){s.generateMipmap(w)}function T(w,S,G,ie,j=!1){if(a===!1)return S;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=S;if(S===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),S===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),S===s.RGBA){let ue=j?Lo:dt.getTransfer(ie);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=ue===Rt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function A(w,S,G){return x(w,G)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==Ct?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function M(w){return w===Vt||w===Po||w===vr?s.NEAREST:s.LINEAR}function b(w){let S=w.target;S.removeEventListener("dispose",b),E(S),S.isVideoTexture&&h.delete(S)}function U(w){let S=w.target;S.removeEventListener("dispose",U),H(S)}function E(w){let S=n.get(w);if(S.__webglInit===void 0)return;let G=w.source,ie=f.get(G);if(ie){let j=ie[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(w),Object.keys(ie).length===0&&f.delete(G)}n.remove(w)}function R(w){let S=n.get(w);s.deleteTexture(S.__webglTexture);let G=w.source,ie=f.get(G);delete ie[S.__cacheKey],o.memory.textures--}function H(w){let S=w.texture,G=n.get(w),ie=n.get(S);if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(G.__webglFramebuffer[j]))for(let J=0;J<G.__webglFramebuffer[j].length;J++)s.deleteFramebuffer(G.__webglFramebuffer[j][J]);else s.deleteFramebuffer(G.__webglFramebuffer[j]);G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer[j])}else{if(Array.isArray(G.__webglFramebuffer))for(let j=0;j<G.__webglFramebuffer.length;j++)s.deleteFramebuffer(G.__webglFramebuffer[j]);else s.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&s.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let j=0;j<G.__webglColorRenderbuffer.length;j++)G.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(G.__webglColorRenderbuffer[j]);G.__webglDepthRenderbuffer&&s.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let j=0,J=S.length;j<J;j++){let ue=n.get(S[j]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(S[j])}n.remove(S),n.remove(w)}let X=0;function te(){X=0}function L(){let w=X;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),X+=1,w}function C(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function D(w,S){let G=n.get(w);if(w.isVideoTexture&&he(w),w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){let ie=w.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,w,S);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function N(w,S){let G=n.get(w);if(w.version>0&&G.__version!==w.version){de(G,w,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function F(w,S){let G=n.get(w);if(w.version>0&&G.__version!==w.version){de(G,w,S);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function z(w,S){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Ee(G,w,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}let B={[yn]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},Q={[Vt]:s.NEAREST,[Po]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[fc]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},re={[bp]:s.NEVER,[Lp]:s.ALWAYS,[wp]:s.LESS,[Cf]:s.LEQUAL,[Ap]:s.EQUAL,[Pp]:s.GEQUAL,[Rp]:s.GREATER,[Cp]:s.NOTEQUAL};function W(w,S,G){if(G?(s.texParameteri(w,s.TEXTURE_WRAP_S,B[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,B[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,B[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,Q[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,Q[S.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==fn||S.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,M(S.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==Vt&&S.minFilter!==Ct&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Vt||S.minFilter!==vr&&S.minFilter!==Si||S.type===hi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Ki&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(w,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function ee(w,S){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",b));let ie=S.source,j=f.get(ie);j===void 0&&(j={},f.set(ie,j));let J=C(S);if(J!==w.__cacheKey){j[J]===void 0&&(j[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[J].usedTimes++;let ue=j[w.__cacheKey];ue!==void 0&&(j[w.__cacheKey].usedTimes--,ue.usedTimes===0&&R(S)),w.__cacheKey=J,w.__webglTexture=j[J].texture}return G}function de(w,S,G){let ie=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=s.TEXTURE_3D);let j=ee(w,S),J=S.source;t.bindTexture(ie,w.__webglTexture,s.TEXTURE0+G);let ue=n.get(J);if(J.version!==ue.__version||j===!0){t.activeTexture(s.TEXTURE0+G);let se=dt.getPrimaries(dt.workingColorSpace),fe=S.colorSpace===gn?null:dt.getPrimaries(S.colorSpace),Pe=S.colorSpace===gn||se===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ue=d(S)&&m(S.image)===!1,oe=y(S.image,Ue,!1,i.maxTextureSize);oe=ne(S,oe);let ft=m(oe)||a,$e=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type),He=T(S.internalFormat,$e,Ve,S.colorSpace,S.isVideoTexture);W(ie,S,ft);let Re,Xe=S.mipmaps,ut=a&&S.isVideoTexture!==!0&&He!==bf,gt=ue.__version===void 0||j===!0,Je=A(S,oe,ft);if(S.isDepthTexture)He=s.DEPTH_COMPONENT,a?S.type===hi?He=s.DEPTH_COMPONENT32F:S.type===Mi?He=s.DEPTH_COMPONENT24:S.type===qi?He=s.DEPTH24_STENCIL8:He=s.DEPTH_COMPONENT16:S.type===hi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Zi&&He===s.DEPTH_COMPONENT&&S.type!==dc&&S.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Mi,Ve=r.convert(S.type)),S.format===Us&&He===s.DEPTH_COMPONENT&&(He=s.DEPTH_STENCIL,S.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=qi,Ve=r.convert(S.type))),gt&&(ut?t.texStorage2D(s.TEXTURE_2D,1,He,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,He,oe.width,oe.height,0,$e,Ve,null));else if(S.isDataTexture)if(Xe.length>0&&ft){ut&&gt&&t.texStorage2D(s.TEXTURE_2D,Je,He,Xe[0].width,Xe[0].height);for(let me=0,O=Xe.length;me<O;me++)Re=Xe[me],ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,$e,Ve,Re.data):t.texImage2D(s.TEXTURE_2D,me,He,Re.width,Re.height,0,$e,Ve,Re.data);S.generateMipmaps=!1}else ut?(gt&&t.texStorage2D(s.TEXTURE_2D,Je,He,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,$e,Ve,oe.data)):t.texImage2D(s.TEXTURE_2D,0,He,oe.width,oe.height,0,$e,Ve,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ut&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,He,Xe[0].width,Xe[0].height,oe.depth);for(let me=0,O=Xe.length;me<O;me++)Re=Xe[me],S.format!==mn?$e!==null?ut?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,oe.depth,$e,Re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,He,Re.width,Re.height,oe.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,oe.depth,$e,Ve,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,He,Re.width,Re.height,oe.depth,0,$e,Ve,Re.data)}else{ut&&gt&&t.texStorage2D(s.TEXTURE_2D,Je,He,Xe[0].width,Xe[0].height);for(let me=0,O=Xe.length;me<O;me++)Re=Xe[me],S.format!==mn?$e!==null?ut?t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,$e,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,me,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,$e,Ve,Re.data):t.texImage2D(s.TEXTURE_2D,me,He,Re.width,Re.height,0,$e,Ve,Re.data)}else if(S.isDataArrayTexture)ut?(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,He,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,$e,Ve,oe.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,oe.width,oe.height,oe.depth,0,$e,Ve,oe.data);else if(S.isData3DTexture)ut?(gt&&t.texStorage3D(s.TEXTURE_3D,Je,He,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,$e,Ve,oe.data)):t.texImage3D(s.TEXTURE_3D,0,He,oe.width,oe.height,oe.depth,0,$e,Ve,oe.data);else if(S.isFramebufferTexture){if(gt)if(ut)t.texStorage2D(s.TEXTURE_2D,Je,He,oe.width,oe.height);else{let me=oe.width,O=oe.height;for(let _e=0;_e<Je;_e++)t.texImage2D(s.TEXTURE_2D,_e,He,me,O,0,$e,Ve,null),me>>=1,O>>=1}}else if(Xe.length>0&&ft){ut&&gt&&t.texStorage2D(s.TEXTURE_2D,Je,He,Xe[0].width,Xe[0].height);for(let me=0,O=Xe.length;me<O;me++)Re=Xe[me],ut?t.texSubImage2D(s.TEXTURE_2D,me,0,0,$e,Ve,Re):t.texImage2D(s.TEXTURE_2D,me,He,$e,Ve,Re);S.generateMipmaps=!1}else ut?(gt&&t.texStorage2D(s.TEXTURE_2D,Je,He,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,$e,Ve,oe)):t.texImage2D(s.TEXTURE_2D,0,He,$e,Ve,oe);x(S,ft)&&_(ie),ue.__version=J.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Ee(w,S,G){if(S.image.length!==6)return;let ie=ee(w,S),j=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+G);let J=n.get(j);if(j.version!==J.__version||ie===!0){t.activeTexture(s.TEXTURE0+G);let ue=dt.getPrimaries(dt.workingColorSpace),se=S.colorSpace===gn?null:dt.getPrimaries(S.colorSpace),fe=S.colorSpace===gn||ue===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Pe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ue=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let me=0;me<6;me++)!Pe&&!Ue?oe[me]=y(S.image[me],!1,!0,i.maxCubemapSize):oe[me]=Ue?S.image[me].image:S.image[me],oe[me]=ne(S,oe[me]);let ft=oe[0],$e=m(ft)||a,Ve=r.convert(S.format,S.colorSpace),He=r.convert(S.type),Re=T(S.internalFormat,Ve,He,S.colorSpace),Xe=a&&S.isVideoTexture!==!0,ut=J.__version===void 0||ie===!0,gt=A(S,ft,$e);W(s.TEXTURE_CUBE_MAP,S,$e);let Je;if(Pe){Xe&&ut&&t.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Re,ft.width,ft.height);for(let me=0;me<6;me++){Je=oe[me].mipmaps;for(let O=0;O<Je.length;O++){let _e=Je[O];S.format!==mn?Ve!==null?Xe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O,0,0,_e.width,_e.height,Ve,He,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O,Re,_e.width,_e.height,0,Ve,He,_e.data)}}}else{Je=S.mipmaps,Xe&&ut&&(Je.length>0&&gt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Re,oe[0].width,oe[0].height));for(let me=0;me<6;me++)if(Ue){Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,oe[me].width,oe[me].height,Ve,He,oe[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Re,oe[me].width,oe[me].height,0,Ve,He,oe[me].data);for(let O=0;O<Je.length;O++){let ve=Je[O].image[me].image;Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O+1,0,0,ve.width,ve.height,Ve,He,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O+1,Re,ve.width,ve.height,0,Ve,He,ve.data)}}else{Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ve,He,oe[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Re,Ve,He,oe[me]);for(let O=0;O<Je.length;O++){let _e=Je[O];Xe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O+1,0,0,Ve,He,_e.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,O+1,Re,Ve,He,_e.image[me])}}}x(S,$e)&&_(s.TEXTURE_CUBE_MAP),J.__version=j.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Te(w,S,G,ie,j,J){let ue=r.convert(G.format,G.colorSpace),se=r.convert(G.type),fe=T(G.internalFormat,ue,se,G.colorSpace);if(!n.get(S).__hasExternalTextures){let Ue=Math.max(1,S.width>>J),oe=Math.max(1,S.height>>J);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,J,fe,Ue,oe,S.depth,0,ue,se,null):t.texImage2D(j,J,fe,Ue,oe,0,ue,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,j,n.get(G).__webglTexture,0,Oe(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,j,n.get(G).__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(w,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer&&!S.stencilBuffer){let ie=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(G||Ae(S)){let j=S.depthTexture;j&&j.isDepthTexture&&(j.type===hi?ie=s.DEPTH_COMPONENT32F:j.type===Mi&&(ie=s.DEPTH_COMPONENT24));let J=Oe(S);Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,ie,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ie,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,ie,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(S.depthBuffer&&S.stencilBuffer){let ie=Oe(S);G&&Ae(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,S.width,S.height):Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let ie=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let j=0;j<ie.length;j++){let J=ie[j],ue=r.convert(J.format,J.colorSpace),se=r.convert(J.type),fe=T(J.internalFormat,ue,se,J.colorSpace),Pe=Oe(S);G&&Ae(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,fe,S.width,S.height):Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,fe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,fe,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let ie=n.get(S.depthTexture).__webglTexture,j=Oe(S);if(S.depthTexture.format===Zi)Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(S.depthTexture.format===Us)Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Le(w){let S=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ke(S.__webglFramebuffer,w)}else if(G){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]=s.createRenderbuffer(),ze(S.__webglDepthbuffer[ie],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),ze(S.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(w,S,G){let ie=n.get(w);S!==void 0&&Te(ie.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Le(w)}function Y(w){let S=w.texture,G=n.get(w),ie=n.get(S);w.addEventListener("dispose",U),w.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=S.version,o.memory.textures++);let j=w.isWebGLCubeRenderTarget===!0,J=w.isWebGLMultipleRenderTargets===!0,ue=m(w)||a;if(j){G.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[se]=[];for(let fe=0;fe<S.mipmaps.length;fe++)G.__webglFramebuffer[se][fe]=s.createFramebuffer()}else G.__webglFramebuffer[se]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)G.__webglFramebuffer[se]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(J)if(i.drawBuffers){let se=w.texture;for(let fe=0,Pe=se.length;fe<Pe;fe++){let Ue=n.get(se[fe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&Ae(w)===!1){let se=J?S:[S];G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let Pe=se[fe];G.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let Ue=r.convert(Pe.format,Pe.colorSpace),oe=r.convert(Pe.type),ft=T(Pe.internalFormat,Ue,oe,Pe.colorSpace,w.isXRRenderTarget===!0),$e=Oe(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,ft,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),W(s.TEXTURE_CUBE_MAP,S,ue);for(let se=0;se<6;se++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Te(G.__webglFramebuffer[se][fe],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe);else Te(G.__webglFramebuffer[se],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(S,ue)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){let se=w.texture;for(let fe=0,Pe=se.length;fe<Pe;fe++){let Ue=se[fe],oe=n.get(Ue);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),W(s.TEXTURE_2D,Ue,ue),Te(G.__webglFramebuffer,w,Ue,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),x(Ue,ue)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?se=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,ie.__webglTexture),W(se,S,ue),a&&S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Te(G.__webglFramebuffer[fe],w,S,s.COLOR_ATTACHMENT0,se,fe);else Te(G.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,se,0);x(S,ue)&&_(se),t.unbindTexture()}w.depthBuffer&&Le(w)}function Ut(w){let S=m(w)||a,G=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ie=0,j=G.length;ie<j;ie++){let J=G[ie];if(x(J,S)){let ue=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,se=n.get(J).__webglTexture;t.bindTexture(ue,se),_(ue),t.unbindTexture()}}}function Ie(w){if(a&&w.samples>0&&Ae(w)===!1){let S=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],G=w.width,ie=w.height,j=s.COLOR_BUFFER_BIT,J=[],ue=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=n.get(w),fe=w.isWebGLMultipleRenderTargets===!0;if(fe)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){J.push(s.COLOR_ATTACHMENT0+Pe),w.depthBuffer&&J.push(ue);let Ue=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(Ue===!1&&(w.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),fe&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,se.__webglColorRenderbuffer[Pe]),Ue===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ue]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ue])),fe){let oe=n.get(S[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,G,ie,0,0,G,ie,j,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,se.__webglColorRenderbuffer[Pe]);let Ue=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function Oe(w){return Math.min(i.maxSamples,w.samples)}function Ae(w){let S=n.get(w);return a&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function ne(w,S){let G=w.colorSpace,ie=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Al||G!==Xt&&G!==gn&&(dt.getTransfer(G)===Rt?a===!1?e.has("EXT_sRGB")===!0&&ie===mn?(w.format=Al,w.minFilter=Ct,w.generateMipmaps=!1):S=Ho.sRGBToLinear(S):(ie!==mn||j!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}this.allocateTextureUnit=L,this.resetTextureUnits=te,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=Ke,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ae}function Dx(s,e,t){let n=t.isWebGL2;function i(r,o=gn){let a,l=dt.getTransfer(o);if(r===$n)return s.UNSIGNED_BYTE;if(r===vf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Mf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dp)return s.BYTE;if(r===pp)return s.SHORT;if(r===dc)return s.UNSIGNED_SHORT;if(r===_f)return s.INT;if(r===Mi)return s.UNSIGNED_INT;if(r===hi)return s.FLOAT;if(r===Ki)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===mp)return s.ALPHA;if(r===mn)return s.RGBA;if(r===gp)return s.LUMINANCE;if(r===yp)return s.LUMINANCE_ALPHA;if(r===Zi)return s.DEPTH_COMPONENT;if(r===Us)return s.DEPTH_STENCIL;if(r===Al)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===xp)return s.RED;if(r===Ef)return s.RED_INTEGER;if(r===_p)return s.RG;if(r===Tf)return s.RG_INTEGER;if(r===Sf)return s.RGBA_INTEGER;if(r===Fa||r===za||r===ka||r===Ga)if(l===Rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===za)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ih||r===Dh||r===Uh||r===Nh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ih)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Uh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hh||r===Oh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Hh)return l===Rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Oh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bh||r===Fh||r===zh||r===kh||r===Gh||r===Vh||r===Wh||r===Xh||r===Yh||r===qh||r===Zh||r===$h||r===Kh||r===Jh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$h)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Va||r===jh||r===Qh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Va)return l===Rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vp||r===eu||r===tu||r===nu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Va)return a.COMPRESSED_RED_RGTC1_EXT;if(r===eu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qi?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var kl=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ge=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gl=class extends bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,y=t.getContextAttributes(),m=null,d=null,x=[],_=[],T=new ye,A=null,M=new Ft;M.layers.enable(1),M.viewport=new yt;let b=new Ft;b.layers.enable(2),b.viewport=new yt;let U=[M,b],E=new kl;E.layers.enable(1),E.layers.enable(2);let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=x[W];return ee===void 0&&(ee=new Sr,x[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=x[W];return ee===void 0&&(ee=new Sr,x[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=x[W];return ee===void 0&&(ee=new Sr,x[W]=ee),ee.getHandSpace()};function X(W){let ee=_.indexOf(W.inputSource);if(ee===-1)return;let de=x[ee];de!==void 0&&(de.update(W.inputSource,W.frame,c||o),de.dispatchEvent({type:W.type,data:W.inputSource}))}function te(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",L);for(let W=0;W<x.length;W++){let ee=_[W];ee!==null&&(_[W]=null,x[W].disconnect(ee))}R=null,H=null,e.setRenderTarget(m),p=null,f=null,u=null,i=null,d=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",te),i.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:i.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new dn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ee=null,de=null,Ee=null;y.depth&&(Ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Us:Zi,de=y.stencil?qi:Mi);let Te={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Te),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new dn(f.textureWidth,f.textureHeight,{format:mn,type:$n,depthTexture:new Wo(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let ze=e.properties.get(d);ze.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(W){for(let ee=0;ee<W.removed.length;ee++){let de=W.removed[ee],Ee=_.indexOf(de);Ee>=0&&(_[Ee]=null,x[Ee].disconnect(de))}for(let ee=0;ee<W.added.length;ee++){let de=W.added[ee],Ee=_.indexOf(de);if(Ee===-1){for(let ze=0;ze<x.length;ze++)if(ze>=_.length){_.push(de),Ee=ze;break}else if(_[ze]===null){_[ze]=de,Ee=ze;break}if(Ee===-1)break}let Te=x[Ee];Te&&Te.connect(de)}}let C=new I,D=new I;function N(W,ee,de){C.setFromMatrixPosition(ee.matrixWorld),D.setFromMatrixPosition(de.matrixWorld);let Ee=C.distanceTo(D),Te=ee.projectionMatrix.elements,ze=de.projectionMatrix.elements,ke=Te[14]/(Te[10]-1),Le=Te[14]/(Te[10]+1),Ke=(Te[9]+1)/Te[5],Y=(Te[9]-1)/Te[5],Ut=(Te[8]-1)/Te[0],Ie=(ze[8]+1)/ze[0],Oe=ke*Ut,Ae=ke*Ie,he=Ee/(-Ut+Ie),ne=he*-Ut;ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ne),W.translateZ(he),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let w=ke+he,S=Le+he,G=Oe-ne,ie=Ae+(Ee-ne),j=Ke*Le/S*w,J=Y*Le/S*w;W.projectionMatrix.makePerspective(G,ie,j,J,w,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function F(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;E.near=b.near=M.near=W.near,E.far=b.far=M.far=W.far,(R!==E.near||H!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,H=E.far);let ee=W.parent,de=E.cameras;F(E,ee);for(let Ee=0;Ee<de.length;Ee++)F(de[Ee],ee);de.length===2?N(E,M,b):E.projectionMatrix.copy(M.projectionMatrix),z(W,E,ee)};function z(W,ee,de){de===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Hs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let B=null;function Q(W,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Ee=!1;de.length!==E.cameras.length&&(E.cameras.length=0,Ee=!0);for(let Te=0;Te<de.length;Te++){let ze=de[Te],ke=null;if(p!==null)ke=p.getViewport(ze);else{let Ke=u.getViewSubImage(f,ze);ke=Ke.viewport,Te===0&&(e.setRenderTargetTextures(d,Ke.colorTexture,f.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(d))}let Le=U[Te];Le===void 0&&(Le=new Ft,Le.layers.enable(Te),Le.viewport=new yt,U[Te]=Le),Le.matrix.fromArray(ze.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ze.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ke.x,ke.y,ke.width,ke.height),Te===0&&(E.matrix.copy(Le.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ee===!0&&E.cameras.push(Le)}}for(let de=0;de<x.length;de++){let Ee=_[de],Te=x[de];Ee!==null&&Te!==void 0&&Te.update(Ee,ee,c||o)}B&&B(W,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let re=new Uf;re.setAnimationLoop(Q),this.setAnimationLoop=function(W){B=W},this.dispose=function(){}}};function Nx(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Df(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,x,_,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,T)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*_,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hx(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){let T=_.program;n.uniformBlockBinding(x,T)}function c(x,_){let T=i[x.id];T===void 0&&(g(x),T=h(x),i[x.id]=T,x.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(x,A);let M=e.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function h(x){let _=u();x.__bindingPointIndex=_;let T=s.createBuffer(),A=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,T),T}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=i[x.id],T=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,b=T.length;M<b;M++){let U=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,R=U.length;E<R;E++){let H=U[E];if(p(H,M,E,A)===!0){let X=H.__offset,te=Array.isArray(H.value)?H.value:[H.value],L=0;for(let C=0;C<te.length;C++){let D=te[C],N=y(D);typeof D=="number"||typeof D=="boolean"?(H.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,X+L,H.__data)):D.isMatrix3?(H.__data[0]=D.elements[0],H.__data[1]=D.elements[1],H.__data[2]=D.elements[2],H.__data[3]=0,H.__data[4]=D.elements[3],H.__data[5]=D.elements[4],H.__data[6]=D.elements[5],H.__data[7]=0,H.__data[8]=D.elements[6],H.__data[9]=D.elements[7],H.__data[10]=D.elements[8],H.__data[11]=0):(D.toArray(H.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,_,T,A){let M=x.value,b=_+"_"+T;if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:A[b]=M.clone(),!0;{let U=A[b];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return A[b]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function g(x){let _=x.uniforms,T=0,A=16;for(let b=0,U=_.length;b<U;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,H=E.length;R<H;R++){let X=E[R],te=Array.isArray(X.value)?X.value:[X.value];for(let L=0,C=te.length;L<C;L++){let D=te[L],N=y(D),F=T%A;F!==0&&A-F<N.boundary&&(T+=A-F),X.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=N.storage}}}let M=T%A;return M>0&&(T+=A-M),x.__size=T,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Pr=class{constructor(e={}){let{canvas:t=Yp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,d=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this._useLegacyLights=!1,this.toneMapping=Zn,this.toneMappingExposure=1;let _=this,T=!1,A=0,M=0,b=null,U=-1,E=null,R=new yt,H=new yt,X=null,te=new De(0),L=0,C=t.width,D=t.height,N=1,F=null,z=null,B=new yt(0,0,C,D),Q=new yt(0,0,C,D),re=!1,W=new Cr,ee=!1,de=!1,Ee=null,Te=new qe,ze=new ye,ke=new I,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return b===null?N:1}let Y=n;function Ut(P,V){for(let Z=0;Z<P.length;Z++){let K=P[Z],q=t.getContext(K,V);if(q!==null)return q}return null}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uc}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Y===null){let V=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&V.shift(),Y=Ut(V,P),Y===null)throw Ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ie,Oe,Ae,he,ne,w,S,G,ie,j,J,ue,se,fe,Pe,Ue,oe,ft,$e,Ve,He,Re,Xe,ut;function gt(){Ie=new ty(Y),Oe=new $g(Y,Ie,e),Ie.init(Oe),Re=new Dx(Y,Ie,Oe),Ae=new Lx(Y,Ie,Oe),he=new sy(Y),ne=new _x,w=new Ix(Y,Ie,Ae,ne,Oe,Re,he),S=new Jg(_),G=new ey(_),ie=new f0(Y,Oe),Xe=new qg(Y,Ie,ie,Oe),j=new ny(Y,ie,he,Xe),J=new ly(Y,j,ie,he),$e=new ay(Y,Oe,w),Ue=new Kg(ne),ue=new xx(_,S,G,Ie,Oe,Xe,Ue),se=new Nx(_,ne),fe=new Mx,Pe=new Ax(Ie,Oe),ft=new Yg(_,S,G,Ae,J,f,l),oe=new Px(_,J,Oe),ut=new Hx(Y,he,Oe,Ae),Ve=new Zg(Y,Ie,he,Oe),He=new iy(Y,Ie,he,Oe),he.programs=ue.programs,_.capabilities=Oe,_.extensions=Ie,_.properties=ne,_.renderLists=fe,_.shadowMap=oe,_.state=Ae,_.info=he}gt();let Je=new Gl(_,Y);this.xr=Je,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=Ie.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ie.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(C,D,!1))},this.getSize=function(P){return P.set(C,D)},this.setSize=function(P,V,Z=!0){if(Je.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=P,D=V,t.width=Math.floor(P*N),t.height=Math.floor(V*N),Z===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(C*N,D*N).floor()},this.setDrawingBufferSize=function(P,V,Z){C=P,D=V,N=Z,t.width=Math.floor(P*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,V,Z,K){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,V,Z,K),Ae.viewport(R.copy(B).multiplyScalar(N).floor())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,V,Z,K){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,V,Z,K),Ae.scissor(H.copy(Q).multiplyScalar(N).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(P){Ae.setScissorTest(re=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){z=P},this.getClearColor=function(P){return P.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(P=!0,V=!0,Z=!0){let K=0;if(P){let q=!1;if(b!==null){let be=b.texture.format;q=be===Sf||be===Tf||be===Ef}if(q){let be=b.texture.type,Ne=be===$n||be===Mi||be===dc||be===qi||be===vf||be===Mf,Ye=ft.getClearColor(),Ze=ft.getClearAlpha(),tt=Ye.r,je=Ye.g,Qe=Ye.b;Ne?(p[0]=tt,p[1]=je,p[2]=Qe,p[3]=Ze,Y.clearBufferuiv(Y.COLOR,0,p)):(g[0]=tt,g[1]=je,g[2]=Qe,g[3]=Ze,Y.clearBufferiv(Y.COLOR,0,g))}else K|=Y.COLOR_BUFFER_BIT}V&&(K|=Y.DEPTH_BUFFER_BIT),Z&&(K|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),fe.dispose(),Pe.dispose(),ne.dispose(),S.dispose(),G.dispose(),J.dispose(),Xe.dispose(),ut.dispose(),ue.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",ln),Je.removeEventListener("sessionend",bt),Ee&&(Ee.dispose(),Ee=null),cn.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=he.autoReset,V=oe.enabled,Z=oe.autoUpdate,K=oe.needsUpdate,q=oe.type;gt(),he.autoReset=P,oe.enabled=V,oe.autoUpdate=Z,oe.needsUpdate=K,oe.type=q}function _e(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ve(P){let V=P.target;V.removeEventListener("dispose",ve),We(V)}function We(P){Be(P),ne.remove(P)}function Be(P){let V=ne.get(P).programs;V!==void 0&&(V.forEach(function(Z){ue.releaseProgram(Z)}),P.isShaderMaterial&&ue.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,Z,K,q,be){V===null&&(V=Le);let Ne=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Rd(P,V,Z,K,q);Ae.setMaterial(K,Ne);let Ze=Z.index,tt=1;if(K.wireframe===!0){if(Ze=j.getWireframeAttribute(Z),Ze===void 0)return;tt=2}let je=Z.drawRange,Qe=Z.attributes.position,Bt=je.start*tt,Tn=(je.start+je.count)*tt;be!==null&&(Bt=Math.max(Bt,be.start*tt),Tn=Math.min(Tn,(be.start+be.count)*tt)),Ze!==null?(Bt=Math.max(Bt,0),Tn=Math.min(Tn,Ze.count)):Qe!=null&&(Bt=Math.max(Bt,0),Tn=Math.min(Tn,Qe.count));let Kt=Tn-Bt;if(Kt<0||Kt===1/0)return;Xe.setup(q,K,Ye,Z,Ze);let ni,It=Ve;if(Ze!==null&&(ni=ie.get(Ze),It=He,It.setIndex(ni)),q.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*Ke()),It.setMode(Y.LINES)):It.setMode(Y.TRIANGLES);else if(q.isLine){let st=K.linewidth;st===void 0&&(st=1),Ae.setLineWidth(st*Ke()),q.isLineSegments?It.setMode(Y.LINES):q.isLineLoop?It.setMode(Y.LINE_LOOP):It.setMode(Y.LINE_STRIP)}else q.isPoints?It.setMode(Y.POINTS):q.isSprite&&It.setMode(Y.TRIANGLES);if(q.isBatchedMesh)It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)It.renderInstances(Bt,Kt,q.count);else if(Z.isInstancedBufferGeometry){let st=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Na=Math.min(Z.instanceCount,st);It.renderInstances(Bt,Kt,Na)}else It.render(Bt,Kt)};function Tt(P,V,Z){P.transparent===!0&&P.side===Ht&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,$r(P,V,Z),P.side=wn,P.needsUpdate=!0,$r(P,V,Z),P.side=Ht):$r(P,V,Z)}this.compile=function(P,V,Z=null){Z===null&&(Z=P),m=Pe.get(Z),m.init(),x.push(m),Z.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),P!==Z&&P.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(_._useLegacyLights);let K=new Set;return P.traverse(function(q){let be=q.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let Ye=be[Ne];Tt(Ye,Z,q),K.add(Ye)}else Tt(be,Z,q),K.add(be)}),x.pop(),m=null,K},this.compileAsync=function(P,V,Z=null){let K=this.compile(P,V,Z);return new Promise(q=>{function be(){if(K.forEach(function(Ne){ne.get(Ne).currentProgram.isReady()&&K.delete(Ne)}),K.size===0){q(P);return}setTimeout(be,10)}Ie.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let St=null;function $t(P){St&&St(P)}function ln(){cn.stop()}function bt(){cn.start()}let cn=new Uf;cn.setAnimationLoop($t),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(P){St=P,Je.setAnimationLoop(P),P===null?cn.stop():cn.start()},Je.addEventListener("sessionstart",ln),Je.addEventListener("sessionend",bt),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(V),V=Je.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,V,b),m=Pe.get(P,x.length),m.init(),x.push(m),Te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(Te),de=this.localClippingEnabled,ee=Ue.init(this.clippingPlanes,de),y=fe.get(P,d.length),y.init(),d.push(y),Xn(P,V,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(F,z),this.info.render.frame++,ee===!0&&Ue.beginShadows();let Z=m.state.shadowsArray;if(oe.render(Z,P,V),ee===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(y,P),m.setupLights(_._useLegacyLights),V.isArrayCamera){let K=V.cameras;for(let q=0,be=K.length;q<be;q++){let Ne=K[q];vh(y,P,Ne,Ne.viewport)}}else vh(y,P,V);b!==null&&(w.updateMultisampleRenderTarget(b),w.updateRenderTargetMipmap(b)),P.isScene===!0&&P.onAfterRender(_,P,V),Xe.resetDefaultState(),U=-1,E=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Xn(P,V,Z,K){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){K&&ke.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Te);let Ne=J.update(P),Ye=P.material;Ye.visible&&y.push(P,Ne,Ye,Z,ke.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){let Ne=J.update(P),Ye=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ke.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ke.copy(Ne.boundingSphere.center)),ke.applyMatrix4(P.matrixWorld).applyMatrix4(Te)),Array.isArray(Ye)){let Ze=Ne.groups;for(let tt=0,je=Ze.length;tt<je;tt++){let Qe=Ze[tt],Bt=Ye[Qe.materialIndex];Bt&&Bt.visible&&y.push(P,Ne,Bt,Z,ke.z,Qe)}}else Ye.visible&&y.push(P,Ne,Ye,Z,ke.z,null)}}let be=P.children;for(let Ne=0,Ye=be.length;Ne<Ye;Ne++)Xn(be[Ne],V,Z,K)}function vh(P,V,Z,K){let q=P.opaque,be=P.transmissive,Ne=P.transparent;m.setupLightsView(Z),ee===!0&&Ue.setGlobalState(_.clippingPlanes,Z),be.length>0&&Ad(q,be,V,Z),K&&Ae.viewport(R.copy(K)),q.length>0&&Zr(q,V,Z),be.length>0&&Zr(be,V,Z),Ne.length>0&&Zr(Ne,V,Z),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ad(P,V,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let be=Oe.isWebGL2;Ee===null&&(Ee=new dn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")?Ki:$n,minFilter:Si,samples:be?4:0})),_.getDrawingBufferSize(ze),be?Ee.setSize(ze.x,ze.y):Ee.setSize(No(ze.x),No(ze.y));let Ne=_.getRenderTarget();_.setRenderTarget(Ee),_.getClearColor(te),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let Ye=_.toneMapping;_.toneMapping=Zn,Zr(P,Z,K),w.updateMultisampleRenderTarget(Ee),w.updateRenderTargetMipmap(Ee);let Ze=!1;for(let tt=0,je=V.length;tt<je;tt++){let Qe=V[tt],Bt=Qe.object,Tn=Qe.geometry,Kt=Qe.material,ni=Qe.group;if(Kt.side===Ht&&Bt.layers.test(K.layers)){let It=Kt.side;Kt.side=jt,Kt.needsUpdate=!0,Mh(Bt,Z,K,Tn,Kt,ni),Kt.side=It,Kt.needsUpdate=!0,Ze=!0}}Ze===!0&&(w.updateMultisampleRenderTarget(Ee),w.updateRenderTargetMipmap(Ee)),_.setRenderTarget(Ne),_.setClearColor(te,L),_.toneMapping=Ye}function Zr(P,V,Z){let K=V.isScene===!0?V.overrideMaterial:null;for(let q=0,be=P.length;q<be;q++){let Ne=P[q],Ye=Ne.object,Ze=Ne.geometry,tt=K===null?Ne.material:K,je=Ne.group;Ye.layers.test(Z.layers)&&Mh(Ye,V,Z,Ze,tt,je)}}function Mh(P,V,Z,K,q,be){P.onBeforeRender(_,V,Z,K,q,be),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(_,V,Z,K,P,be),q.transparent===!0&&q.side===Ht&&q.forceSinglePass===!1?(q.side=jt,q.needsUpdate=!0,_.renderBufferDirect(Z,V,K,q,P,be),q.side=wn,q.needsUpdate=!0,_.renderBufferDirect(Z,V,K,q,P,be),q.side=Ht):_.renderBufferDirect(Z,V,K,q,P,be),P.onAfterRender(_,V,Z,K,q,be)}function $r(P,V,Z){V.isScene!==!0&&(V=Le);let K=ne.get(P),q=m.state.lights,be=m.state.shadowsArray,Ne=q.state.version,Ye=ue.getParameters(P,q.state,be,V,Z),Ze=ue.getProgramCacheKey(Ye),tt=K.programs;K.environment=P.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(P.isMeshStandardMaterial?G:S).get(P.envMap||K.environment),tt===void 0&&(P.addEventListener("dispose",ve),tt=new Map,K.programs=tt);let je=tt.get(Ze);if(je!==void 0){if(K.currentProgram===je&&K.lightsStateVersion===Ne)return Th(P,Ye),je}else Ye.uniforms=ue.getUniforms(P),P.onBuild(Z,Ye,_),P.onBeforeCompile(Ye,_),je=ue.acquireProgram(Ye,Ze),tt.set(Ze,je),K.uniforms=Ye.uniforms;let Qe=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=Ue.uniform),Th(P,Ye),K.needsLights=Pd(P),K.lightsStateVersion=Ne,K.needsLights&&(Qe.ambientLightColor.value=q.state.ambient,Qe.lightProbe.value=q.state.probe,Qe.directionalLights.value=q.state.directional,Qe.directionalLightShadows.value=q.state.directionalShadow,Qe.spotLights.value=q.state.spot,Qe.spotLightShadows.value=q.state.spotShadow,Qe.rectAreaLights.value=q.state.rectArea,Qe.ltc_1.value=q.state.rectAreaLTC1,Qe.ltc_2.value=q.state.rectAreaLTC2,Qe.pointLights.value=q.state.point,Qe.pointLightShadows.value=q.state.pointShadow,Qe.hemisphereLights.value=q.state.hemi,Qe.directionalShadowMap.value=q.state.directionalShadowMap,Qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Qe.spotShadowMap.value=q.state.spotShadowMap,Qe.spotLightMatrix.value=q.state.spotLightMatrix,Qe.spotLightMap.value=q.state.spotLightMap,Qe.pointShadowMap.value=q.state.pointShadowMap,Qe.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=je,K.uniformsList=null,je}function Eh(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=Ls.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Th(P,V){let Z=ne.get(P);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Rd(P,V,Z,K,q){V.isScene!==!0&&(V=Le),w.resetTextureUnits();let be=V.fog,Ne=K.isMeshStandardMaterial?V.environment:null,Ye=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Xt,Ze=(K.isMeshStandardMaterial?G:S).get(K.envMap||Ne),tt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Qe=!!Z.morphAttributes.position,Bt=!!Z.morphAttributes.normal,Tn=!!Z.morphAttributes.color,Kt=Zn;K.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Kt=_.toneMapping);let ni=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=ni!==void 0?ni.length:0,st=ne.get(K),Na=m.state.lights;if(ee===!0&&(de===!0||P!==E)){let Pn=P===E&&K.id===U;Ue.setState(K,P,Pn)}let Nt=!1;K.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Na.state.version||st.outputColorSpace!==Ye||q.isBatchedMesh&&st.batching===!1||!q.isBatchedMesh&&st.batching===!0||q.isInstancedMesh&&st.instancing===!1||!q.isInstancedMesh&&st.instancing===!0||q.isSkinnedMesh&&st.skinning===!1||!q.isSkinnedMesh&&st.skinning===!0||q.isInstancedMesh&&st.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&st.instancingColor===!1&&q.instanceColor!==null||st.envMap!==Ze||K.fog===!0&&st.fog!==be||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Ue.numPlanes||st.numIntersection!==Ue.numIntersection)||st.vertexAlphas!==tt||st.vertexTangents!==je||st.morphTargets!==Qe||st.morphNormals!==Bt||st.morphColors!==Tn||st.toneMapping!==Kt||Oe.isWebGL2===!0&&st.morphTargetsCount!==It)&&(Nt=!0):(Nt=!0,st.__version=K.version);let Oi=st.currentProgram;Nt===!0&&(Oi=$r(K,V,q));let Sh=!1,cr=!1,Ha=!1,rn=Oi.getUniforms(),Bi=st.uniforms;if(Ae.useProgram(Oi.program)&&(Sh=!0,cr=!0,Ha=!0),K.id!==U&&(U=K.id,cr=!0),Sh||E!==P){rn.setValue(Y,"projectionMatrix",P.projectionMatrix),rn.setValue(Y,"viewMatrix",P.matrixWorldInverse);let Pn=rn.map.cameraPosition;Pn!==void 0&&Pn.setValue(Y,ke.setFromMatrixPosition(P.matrixWorld)),Oe.logarithmicDepthBuffer&&rn.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rn.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,cr=!0,Ha=!0)}if(q.isSkinnedMesh){rn.setOptional(Y,q,"bindMatrix"),rn.setOptional(Y,q,"bindMatrixInverse");let Pn=q.skeleton;Pn&&(Oe.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),rn.setValue(Y,"boneTexture",Pn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(rn.setOptional(Y,q,"batchingTexture"),rn.setValue(Y,"batchingTexture",q._matricesTexture,w));let Oa=Z.morphAttributes;if((Oa.position!==void 0||Oa.normal!==void 0||Oa.color!==void 0&&Oe.isWebGL2===!0)&&$e.update(q,Z,Oi),(cr||st.receiveShadow!==q.receiveShadow)&&(st.receiveShadow=q.receiveShadow,rn.setValue(Y,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Bi.envMap.value=Ze,Bi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),cr&&(rn.setValue(Y,"toneMappingExposure",_.toneMappingExposure),st.needsLights&&Cd(Bi,Ha),be&&K.fog===!0&&se.refreshFogUniforms(Bi,be),se.refreshMaterialUniforms(Bi,K,N,D,Ee),Ls.upload(Y,Eh(st),Bi,w)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ls.upload(Y,Eh(st),Bi,w),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rn.setValue(Y,"center",q.center),rn.setValue(Y,"modelViewMatrix",q.modelViewMatrix),rn.setValue(Y,"normalMatrix",q.normalMatrix),rn.setValue(Y,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Pn=K.uniformsGroups;for(let Ba=0,Ld=Pn.length;Ba<Ld;Ba++)if(Oe.isWebGL2){let bh=Pn[Ba];ut.update(bh,Oi),ut.bind(bh,Oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Oi}function Cd(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Pd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(P,V,Z){ne.get(P.texture).__webglTexture=V,ne.get(P.depthTexture).__webglTexture=Z;let K=ne.get(P);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,V){let Z=ne.get(P);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,Z=0){b=P,A=V,M=Z;let K=!0,q=null,be=!1,Ne=!1;if(P){let Ze=ne.get(P);Ze.__useDefaultFramebuffer!==void 0?(Ae.bindFramebuffer(Y.FRAMEBUFFER,null),K=!1):Ze.__webglFramebuffer===void 0?w.setupRenderTarget(P):Ze.__hasExternalTextures&&w.rebindTextures(P,ne.get(P.texture).__webglTexture,ne.get(P.depthTexture).__webglTexture);let tt=P.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ne=!0);let je=ne.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[V])?q=je[V][Z]:q=je[V],be=!0):Oe.isWebGL2&&P.samples>0&&w.useMultisampledRTT(P)===!1?q=ne.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[Z]:q=je,R.copy(P.viewport),H.copy(P.scissor),X=P.scissorTest}else R.copy(B).multiplyScalar(N).floor(),H.copy(Q).multiplyScalar(N).floor(),X=re;if(Ae.bindFramebuffer(Y.FRAMEBUFFER,q)&&Oe.drawBuffers&&K&&Ae.drawBuffers(P,q),Ae.viewport(R),Ae.scissor(H),Ae.setScissorTest(X),be){let Ze=ne.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ze.__webglTexture,Z)}else if(Ne){let Ze=ne.get(P.texture),tt=V||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.__webglTexture,Z||0,tt)}U=-1},this.readRenderTargetPixels=function(P,V,Z,K,q,be,Ne){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ne.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ye=Ye[Ne]),Ye){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ye);try{let Ze=P.texture,tt=Ze.format,je=Ze.type;if(tt!==mn&&Re.convert(tt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qe=je===Ki&&(Ie.has("EXT_color_buffer_half_float")||Oe.isWebGL2&&Ie.has("EXT_color_buffer_float"));if(je!==$n&&Re.convert(je)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===hi&&(Oe.isWebGL2||Ie.has("OES_texture_float")||Ie.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-K&&Z>=0&&Z<=P.height-q&&Y.readPixels(V,Z,K,q,Re.convert(tt),Re.convert(je),be)}finally{let Ze=b!==null?ne.get(b).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(P,V,Z=0){let K=Math.pow(2,-Z),q=Math.floor(V.image.width*K),be=Math.floor(V.image.height*K);w.setTexture2D(V,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Z,0,0,P.x,P.y,q,be),Ae.unbindTexture()},this.copyTextureToTexture=function(P,V,Z,K=0){let q=V.image.width,be=V.image.height,Ne=Re.convert(Z.format),Ye=Re.convert(Z.type);w.setTexture2D(Z,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Z.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,K,P.x,P.y,q,be,Ne,Ye,V.image.data):V.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,K,P.x,P.y,V.mipmaps[0].width,V.mipmaps[0].height,Ne,V.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,K,P.x,P.y,Ne,Ye,V.image),K===0&&Z.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(P,V,Z,K,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let be=P.max.x-P.min.x+1,Ne=P.max.y-P.min.y+1,Ye=P.max.z-P.min.z+1,Ze=Re.convert(K.format),tt=Re.convert(K.type),je;if(K.isData3DTexture)w.setTexture3D(K,0),je=Y.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)w.setTexture2DArray(K,0),je=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);let Qe=Y.getParameter(Y.UNPACK_ROW_LENGTH),Bt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Tn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Kt=Y.getParameter(Y.UNPACK_SKIP_ROWS),ni=Y.getParameter(Y.UNPACK_SKIP_IMAGES),It=Z.isCompressedTexture?Z.mipmaps[q]:Z.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,It.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,It.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,P.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,P.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,P.min.z),Z.isDataTexture||Z.isData3DTexture?Y.texSubImage3D(je,q,V.x,V.y,V.z,be,Ne,Ye,Ze,tt,It.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(je,q,V.x,V.y,V.z,be,Ne,Ye,Ze,It.data)):Y.texSubImage3D(je,q,V.x,V.y,V.z,be,Ne,Ye,Ze,tt,It),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Qe),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Bt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Tn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Kt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ni),q===0&&K.generateMipmaps&&Y.generateMipmap(je),Ae.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?w.setTextureCube(P,0):P.isData3DTexture?w.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?w.setTexture2DArray(P,0):w.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){A=0,M=0,b=null,Ae.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===pc?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===ha?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===at?$i:Af}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===$i?at:Xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Vl=class extends Pr{};Vl.prototype.isWebGL1Renderer=!0;var Xo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new I,ji=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ai=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es,pr=new I,Ts=new I,Ss=new I,bs=new ye,mr=new ye,zf=new qe,_o=new I,gr=new I,vo=new I,Yu=new ye,dl=new ye,qu=new ye,Qi=class extends Pt{constructor(e=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gs(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new ji(n,3,0,!1)),Es.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Ss.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Mo(_o.set(-.5,-.5,0),Ss,o,Ts,i,r),Mo(gr.set(.5,-.5,0),Ss,o,Ts,i,r),Mo(vo.set(.5,.5,0),Ss,o,Ts,i,r),Yu.set(0,0),dl.set(1,0),qu.set(1,1);let a=e.ray.intersectTriangle(_o,gr,vo,!1,pr);if(a===null&&(Mo(gr.set(-.5,.5,0),Ss,o,Ts,i,r),dl.set(0,1),a=e.ray.intersectTriangle(_o,vo,gr,!1,pr),a===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:Yi.getInterpolation(pr,_o,gr,vo,Yu,dl,qu,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mo(s,e,t,n,i,r){bs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(mr.x=r*bs.x-i*bs.y,mr.y=i*bs.x+r*bs.y):mr.copy(bs),s.copy(e),s.x+=mr.x,s.y+=mr.y,s.applyMatrix4(zf)}var Zu=new I,$u=new yt,Ku=new yt,Ox=new I,Ju=new qe,Eo=new I,pl=new An,ju=new qe,ml=new Os,Yo=class extends k{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(i),e.ray.intersectsSphere(pl)!==!1&&(ju.copy(i).invert(),ml.copy(e.ray).applyMatrix4(ju),!(this.boundingBox!==null&&ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ml)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$u.fromBufferAttribute(i.attributes.skinIndex,e),Ku.fromBufferAttribute(i.attributes.skinWeight,e),Zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ku.getComponent(r);if(o!==0){let a=$u.getComponent(r);Ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ox.copy(Zu).applyMatrix4(Ju),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Lr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wl=class extends tn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Vt,h=Vt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new qe,Bx=new qe,qo=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Bx;Qu.multiplyMatrices(a,t[r]),Qu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wl(t,e,e,mn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lr),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},es=class extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new qe,ef=new qe,To=[],tf=new In,Fx=new qe,yr=new k,xr=new An,Zo=class extends k{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),tf.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),xr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ws),ef.multiplyMatrices(n,ws),yr.matrixWorld=ef,yr.raycast(e,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ir=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nf=new I,sf=new I,rf=new qe,gl=new Os,So=new An,Vs=class extends Pt{constructor(e=new Yt,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)nf.fromBufferAttribute(t,i-1),sf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nf.distanceTo(sf);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;rf.copy(i).invert(),gl.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new I,h=new I,u=new I,f=new I,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let d=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=d,T=x-1;_<T;_+=p){let A=g.getX(_),M=g.getX(_+1);if(c.fromBufferAttribute(m,A),h.fromBufferAttribute(m,M),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let U=e.ray.origin.distanceTo(f);U<e.near||U>e.far||t.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let _=d,T=x-1;_<T;_+=p){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let M=e.ray.origin.distanceTo(f);M<e.near||M>e.far||t.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},of=new I,af=new I,$o=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)of.fromBufferAttribute(t,i),af.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+of.distanceTo(af);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ko=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new qe,Xl=new Os,bo=new An,wo=new I,Jo=class extends Pt{constructor(e=new Yt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;lf.copy(i).invert(),Xl.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){let m=c.getX(g);wo.fromBufferAttribute(u,m),cf(wo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++)wo.fromBufferAttribute(u,g),cf(wo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cf(s,e,t,n,i,r,o){let a=Xl.distanceSqToPoint(s);if(a<t){let l=new I;Xl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Dn=class extends tn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(o-h)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ye:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],o=[],a=new I,l=new qe;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Wt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends Un{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new ye,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends Ur{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ao=new I,yl=new yc,xl=new yc,_l=new yc,ql=class extends Un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ao.subVectors(i[0],i[1]).add(i[0]),c=Ao);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ao.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),yl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),xl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),_l.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_l.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yl.calc(l),xl.calc(l),_l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function zx(s,e){let t=1-s;return t*t*e}function kx(s,e){return 2*(1-s)*s*e}function Gx(s,e){return s*s*e}function br(s,e,t,n){return zx(s,e)+kx(s,t)+Gx(s,n)}function Vx(s,e){let t=1-s;return t*t*t*e}function Wx(s,e){let t=1-s;return 3*t*t*s*e}function Xx(s,e){return 3*(1-s)*s*s*e}function Yx(s,e){return s*s*s*e}function wr(s,e,t,n,i){return Vx(s,e)+Wx(s,t)+Xx(s,n)+Yx(s,i)}var jo=class extends Un{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,i.x,r.x,o.x,a.x),wr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends Un{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,i.x,r.x,o.x,a.x),wr(e,i.y,r.y,o.y,a.y),wr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Un{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Un{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Un{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(br(e,i.x,r.x,o.x),br(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends Un{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(br(e,i.x,r.x,o.x),br(e,i.y,r.y,o.y),br(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(hf(a,l.x,c.x,h.x,u.x),hf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}},uf=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:ql,CubicBezierCurve:jo,CubicBezierCurve3:Zl,EllipseCurve:Ur,LineCurve:Qo,LineCurve3:$l,QuadraticBezierCurve:ea,QuadraticBezierCurve3:Kl,SplineCurve:ta}),Jl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new uf[i.type]().fromJSON(i))}return this}},jl=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ea(this.currentPoint.clone(),new ye(e,t),new ye(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new jo(this.currentPoint.clone(),new ye(e,t),new ye(n,i),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Ur(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ql=class s extends Yt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Wt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,f=new ye,p=new I,g=new I,y=new I,m=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let x=0;x<=t;x++){let _=n+x*h*i,T=Math.sin(_),A=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*T,u.y=e[M].y,u.z=e[M].x*A,o.push(u.x,u.y,u.z),f.x=x/t,f.y=M/(e.length-1),a.push(f.x,f.y);let b=l[3*M+0]*T,U=l[3*M+1],E=l[3*M+0]*A;c.push(b,U,E)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let T=_+x*e.length,A=T,M=T+e.length,b=T+e.length+1,U=T+1;r.push(A,M,U),r.push(b,U,M)}this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(a,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},vn=class s extends Ql{constructor(e=1,t=1,n=4,i=8){let r=new jl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Ri=class s extends Yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fe=class s extends Yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,y=[],m=n/2,d=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function x(){let T=new I,A=new I,M=0,b=(t-e)/n;for(let U=0;U<=r;U++){let E=[],R=U/r,H=R*(t-e)+e;for(let X=0;X<=i;X++){let te=X/i,L=te*l+a,C=Math.sin(L),D=Math.cos(L);A.x=H*C,A.y=-R*n+m,A.z=H*D,u.push(A.x,A.y,A.z),T.set(C,b,D).normalize(),f.push(T.x,T.y,T.z),p.push(te,1-R),E.push(g++)}y.push(E)}for(let U=0;U<i;U++)for(let E=0;E<r;E++){let R=y[E][U],H=y[E+1][U],X=y[E+1][U+1],te=y[E][U+1];h.push(R,H,te),h.push(H,X,te),M+=6}c.addGroup(d,M,0),d+=M}function _(T){let A=g,M=new ye,b=new I,U=0,E=T===!0?e:t,R=T===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*R,0),f.push(0,R,0),p.push(.5,.5),g++;let H=g;for(let X=0;X<=i;X++){let L=X/i*l+a,C=Math.cos(L),D=Math.sin(L);b.x=E*D,b.y=m*R,b.z=E*C,u.push(b.x,b.y,b.z),f.push(0,R,0),M.x=C*.5+.5,M.y=D*.5*R+.5,p.push(M.x,M.y),g++}for(let X=0;X<i;X++){let te=A+X,L=H+X;T===!0?h.push(L,L+1,te):h.push(L+1,L,te),U+=3}c.addGroup(d,U,T===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nn=class s extends Fe{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pt=class s extends Yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let x=[],_=d/n,T=0;d===0&&o===0?T=.5/t:d===n&&l===Math.PI&&(T=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(i+M*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+M*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(M+T,1-_),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let _=h[d][x+1],T=h[d][x],A=h[d+1][x],M=h[d+1][x+1];(d!==0||o>0)&&p.push(_,T,M),(d!==n-1||l<Math.PI)&&p.push(T,A,M)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class s extends Yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let y=g/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(y,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pe=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rf,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ro(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ff(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function kf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case su:r=e,a=2*t-n;break;case ru:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:o=e,l=2*n-t;break;case ru:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,T=p*m-p*y;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+x*o[c+A]+_*o[l+A]+T*o[u+A];return r}},tc=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},nc=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&qx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Ji;var Pi=class extends Hn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ns;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Hn{};na.prototype.ValueTypeName="color";var di=class extends Hn{};di.prototype.ValueTypeName="number";var ic=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jn=class extends Hn{InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.DefaultInterpolation=Ji;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Hn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ns;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Hn{};pi.prototype.ValueTypeName="vector";var ia=class{constructor(e,t=-1,n,i=Mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zx(l);l=ff(l,1,h),c=ff(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new di(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,y){if(p.length!==0){let m=[],d=[];kf(p,m,d,g),m.length!==0&&y.push(new u(f,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)p[f[g].morphTargets[y]]=-1;for(let y in p){let m=[],d=[];for(let x=0;x!==f[g].morphTargets.length;++x){let _=f[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new di(".morphTargetInfluence["+y+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(pi,p+".position",f,"pos",i),n(Jn,p+".quaternion",f,"rot",i),n(pi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function $x(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return na;case"quaternion":return Jn;case"bool":case"boolean":return Pi;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$x(s.type);if(s.times===void 0){let t=[],n=[];kf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},sc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Jx=new sc,mi=class{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},rc=class extends Error{constructor(e,t){super(e),this.response=t}},Nr=class extends mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:i});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=li[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0,y=0,m=new ReadableStream({start(d){x();function x(){u.read().then(({done:_,value:T})=>{if(_)d.close();else{y+=T.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let M=0,b=h.length;M<b;M++){let U=h[M];U.onProgress&&U.onProgress(A)}d.enqueue(T),x()}})}}});return new Response(m)}else throw new rc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ei.add(e,c);let h=li[e];delete li[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=li[e];if(h===void 0)throw this.manager.itemError(e),c;delete li[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var oc=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Rr("img");function l(){h(),Ei.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ws=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new tn,o=new oc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ts=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},sa=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vl=new qe,df=new I,pf=new I,Hr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=class extends Hr{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xs=class extends ts{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ac}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new qe,_r=new I,Ml=new I,lc=class extends Hr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),n.position.copy(_r),Ml.copy(n.position),Ml.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ml),n.updateMatrixWorld(),i.makeTranslation(-_r.x,-_r.y,-_r.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}},jn=class extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cc=class extends Hr{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oa=class extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ii=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var aa=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ei.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(e,l),r.manager.itemStart(e)}};var xc="\\[\\]\\.:\\/",jx=new RegExp("["+xc+"]","g"),_c="[^"+xc+"]",Qx="[^"+xc.replace("\\.","")+"]",e_=/((?:WC+[\/:])*)/.source.replace("WC",_c),t_=/(WCOD+)?/.source.replace("WCOD",Qx),n_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),i_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),s_=new RegExp("^"+e_+t_+n_+i_+"$"),r_=["material","materials","bones","map"],hc=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){let t=s_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=hc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uc);function Fr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Yt,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let g=Gf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;let l=new Gt(o,t,n);return i!==void 0&&(l.gpuType=i),l}function vc(s,e){if(e===wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Or||e===ca){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Or)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var fa=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ac(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new zc(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ii.extractUrlBase(e);o=Ii.resolveURL(c,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Nr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qf){try{o[ot.KHR_BINARY_GLTF]=new kc(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new bc;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gc(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new Vc;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new Wc;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function o_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sc=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ra(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jn(h),c.distance=u;break;case"spot":c=new Xs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},bc=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,at))}return Promise.all(i)}},wc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ac=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(r)}},Rc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Cc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,at)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Pc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Lc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}},Ic=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Dc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,at)),Promise.all(r)}},Uc=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Nc=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hc=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Oc=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bc=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fc=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},zc=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let y=new qe,m=new I,d=new pn,x=new I(1,1,1),_=new Zo(g.geometry,g.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),_.setMatrixAt(T,y.compose(m,d,x));for(let T in l)if(T==="_COLOR_0"){let A=l[T];_.instanceColor=new es(A.array,A.itemSize,A.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&g.geometry.setAttribute(T,l[T]);Pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},qf="glTF",zr=12,Vf={JSON:1313821514,BIN:5130562},kc=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-zr,r=new DataView(e,zr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Vf.JSON){let c=new Uint8Array(e,zr+o,a);this.content=n.decode(c)}else if(l===Vf.BIN){let c=zr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Yc[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Yc[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Zs[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let y=p.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(p)},a,c,Xt,f)})})}},Vc=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Wc=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},da=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,y=g-c,m=-2*p+3*f,d=p-f,x=1-m,_=d-f+u;for(let T=0;T!==a;T++){let A=o[y+T+a],M=o[y+T+l]*h,b=o[g+T+a],U=o[g+T]*h;r[T]=x*A+_*M+m*b+d*U}return r}},a_=new pn,Xc=class extends da{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return a_.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:Vt,9729:Ct,9984:Po,9985:fc,9986:vr,9987:Si},Xf={33071:fn,33648:Ar,10497:yn},Mc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l_={CUBICSPLINE:void 0,LINEAR:Ji,STEP:Ns},Ec={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function c_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),s.DefaultMaterial}function ns(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function h_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function u_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f_(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tc(t.attributes):e=s.indices+":"+Tc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Tc(s.targets[n]);return e}function Tc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function qc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var p_=new qe,Zc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Ws(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ns(r,a,i),Ui(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Mc[i.type],a=Zs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Gt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Mc[i.type],c=Zs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(p&&p!==u){let d=Math.floor(f/p),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,_=t.cache.get(x);_||(y=new c(a,d*p,i.count*p/h),_=new Gs(y,p/h),t.cache.add(x,_)),m=new ji(_,l,f%p/h,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new Gt(y,l,g);if(i.sparse!==void 0){let d=Mc.SCALAR,x=Zs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,A=new x(o[1],_,i.sparse.count*d),M=new c(o[2],T,i.sparse.count*l);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized));for(let b=0,U=A.length;b<U;b++){let E=A[b];if(m.setX(E,M[b*l]),l>=2&&m.setY(E,M[b*l+1]),l>=3&&m.setZ(E,M[b*l+2]),l>=4&&m.setW(E,M[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wf[f.magFilter]||Ct,h.minFilter=Wf[f.minFilter]||Si,h.wrapS=Xf[f.wrapS]||yn,h.wrapT=Xf[f.wrapT]||yn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new tn(y);m.needsUpdate=!0,f(m)}),t.load(Ii.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||d_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Dr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=i[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,at)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ht);let h=r.alphaMode||Ec.OPAQUE;if(h===Ec.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ec.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ct){let u=r.emissiveFactor;a.emissive=new De().setRGB(u[0],u[1],u[2],Xt)}return r.emissiveTexture!==void 0&&o!==ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,at)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&ns(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Yf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=f_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Yf(new Yt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?c_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let y=h[p],m=o[p],d,x=c[p];if(m.mode===On.TRIANGLES||m.mode===On.TRIANGLE_STRIP||m.mode===On.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Yo(y,x):new k(y,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===On.TRIANGLE_STRIP?d.geometry=vc(d.geometry,ca):m.mode===On.TRIANGLE_FAN&&(d.geometry=vc(d.geometry,Or));else if(m.mode===On.LINES)d=new $o(y,x);else if(m.mode===On.LINE_STRIP)d=new Vs(y,x);else if(m.mode===On.LINE_LOOP)d=new Ko(y,x);else if(m.mode===On.POINTS)d=new Jo(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&u_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Ui(d,r),m.extensions&&ns(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ns(i,u[0],r),u[0];let f=new Ge;r.extensions&&ns(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Pf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],y=u[3],m=u[4],d=[];for(let x=0,_=f.length;x<_;x++){let T=f[x],A=p[x],M=g[x],b=y[x],U=m[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,A,M,b,U);if(E)for(let R=0;R<E.length;R++)d.push(E[R])}return new ia(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,p_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Lr:c.length>1?h=new Ge:c.length===1?h=c[0]:h=new Pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ui(h,r),r.extensions&&ns(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ge;n.name&&(r.name=i.createUniqueName(n.name)),Ui(r,n),n.extensions&&ns(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof xn||f instanceof tn)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Di[r.path]===Di.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Di[r.path]){case Di.weights:c=di;break;case Di.rotation:c=Jn;break;case Di.position:case Di.scale:c=pi;break;default:switch(n.itemSize){case 1:c=di;break;case 2:case 3:default:c=pi;break}break}let h=i.interpolation!==void 0?l_[i.interpolation]:Ji,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Di[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Jn?Xc:da;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m_(s,e,t){let n=e.attributes,i=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=qc(Zs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let y=qc(Zs[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Yf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Yc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ui(s,e),m_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?h_(s,e.targets,t):s})}var g_=typeof location<"u"&&location.protocol==="file:",pa=typeof window<"u"&&window.__SE_EMBEDDED__||null;function $s(s){return g_&&pa&&pa.files&&pa.files[s]?pa.files[s]:"./"+s}var Zf=["concourse_floor","platform_wall","wall_white_tiles","restroom_tiles","tactile_tiles","ceiling","concrete_wall","metal_plate","rust_metal","shutter","seat_fabric"],$f=["vending_red","vending_blue","poster_platform","poster_train","poster_lasttrain"],kr=["footsteps","footsteps_alt","jump","land","train_door","chime","vending_drop","vend_coin","vend_coins","breath_heavy","breath_panic","breath_heavy2","monster_breath","heartbeat","metal_creak","metal_creak2","metal_scrape","thud_knock","thud_low","pipe_thud","flicker","flicker_on","fluorescent_hum","metal_bang","door_bang","gate_hit","bang_echo","power_cut","power_down","switch_click","monster_growl","monster_growl2","monster_growl3","monster_growl_long","ambience_station","train_arrive","brake","jumpscare","train_ride","rail_clack","wind_night","ui_beep","ui_click","booth_door","heart_thump","breath_gasp"];function y_(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var x_={concourse_floor:{base:[128,128,124],style:"tile",grout:[72,72,70],tile:4,rough:.82},platform_wall:{base:[150,150,146],style:"tile",grout:[90,90,88],tile:3,rough:.86},wall_white_tiles:{base:[210,210,205],style:"tile",grout:[120,122,120],tile:3,rough:.55},restroom_tiles:{base:[140,102,90],style:"tile",grout:[64,48,44],tile:4,rough:.6},tactile_tiles:{base:[205,168,40],style:"stud",grout:[110,92,30],tile:3,rough:.75},ceiling:{base:[190,190,184],style:"concrete",grout:[150,150,146],tile:2,rough:.9},concrete_wall:{base:[128,128,122],style:"concrete",grout:[80,80,76],tile:2,rough:.92},metal_plate:{base:[165,170,174],style:"metal",grout:[120,124,128],tile:3,rough:.45},rust_metal:{base:[132,92,62],style:"concrete",grout:[70,48,32],tile:2,rough:.8},shutter:{base:[150,154,156],style:"metal",grout:[100,104,106],tile:2,rough:.55},seat_fabric:{base:[48,122,82],style:"fabric",grout:[30,80,54],tile:4,rough:.92}};function __(s){let e=x_[s]||{base:[128,128,128],style:"concrete",grout:[80,80,80],tile:2,rough:.8},t=256,n=y_(s.split("").reduce((c,h)=>c+h.charCodeAt(0),7)),i=new Float32Array(t*t),r=c=>{let h=document.createElement("canvas");h.width=h.height=t;let u=h.getContext("2d");return c(u,h),h},o,a,l;if(e.style==="tile"||e.style==="stud"){let c=e.tile;o=r(u=>{u.fillStyle=`rgb(${e.grout.join(",")})`,u.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=(n()-.5)*16;if(u.fillStyle=`rgb(${e.base.map(m=>Math.max(0,Math.min(255,m+y))).join(",")})`,u.fillRect(g*f+2,p*f+2,f-4,f-4),e.style==="stud")for(let m=0;m<4;m++)for(let d=0;d<4;d++)u.fillStyle="rgba(255,255,255,0.25)",u.beginPath(),u.arc(g*f+f*(.25+d*.17),p*f+f*(.25+m*.17),f*.045,0,6.3),u.fill()}for(let p=0;p<500;p++)u.fillStyle=`rgba(0,0,0,${n()*.06})`,u.fillRect(n()*t,n()*t,n()*20,n()*20)}),a=r(u=>{u.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,u.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=e.rough+(n()-.5)*.15,m=Math.round(Math.max(0,Math.min(1,y))*255);u.fillStyle=`rgb(${m},${m},${m})`,u.fillRect(g*f+3,p*f+3,f-6,f-6),i[(p*f+f/2)*t+(g*f+f/2)]=1}});for(let u=0;u<t;u++)for(let f=0;f<t;f++){let p=f%(t/c)/(t/c),g=u%(t/c)/(t/c),y=Math.min(p,1-p,g,1-g);i[u*t+f]=y>.04?.8+n()*.15:.2}l=r(u=>{let f=u.createImageData(t,t);for(let p=0;p<t;p++)for(let g=0;g<t;g++){let y=i[p*t+(g-1+t)%t],m=i[p*t+(g+1)%t],d=i[(p-1+t)%t*t+g],x=i[(p+1)%t*t+g],_=(y-m)*2.2,T=(d-x)*2.2,A=1,M=Math.hypot(_,T,A),b=(p*t+g)*4;f.data[b]=Math.round((_/M*.5+.5)*255),f.data[b+1]=Math.round((T/M*.5+.5)*255),f.data[b+2]=Math.round((A/M*.5+.5)*255),f.data[b+3]=255}u.putImageData(f,0,0)})}else if(e.style==="metal"||e.style==="fabric")o=r((c,h)=>{c.fillStyle=`rgb(${e.base.join(",")})`,c.fillRect(0,0,t,t);for(let u=0;u<(e.style==="metal"?900:3e3);u++){let f=n()*(e.style==="metal"?.1:.16);c.fillStyle=(n()>.5?"rgba(255,255,255,":"rgba(0,0,0,")+f+")",e.style==="metal"?c.fillRect(0,n()*t,t,1+n()*1.5):c.fillRect(n()*t,n()*t,2+n()*5,1+n()*3)}}),a=r(c=>{c.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,c.fillRect(0,0,t,t);for(let h=0;h<1200;h++){let u=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.25))*255);c.fillStyle=`rgb(${u},${u},${u})`,c.fillRect(n()*t,n()*t,3,1)}}),l=r(c=>{c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,t,t);for(let h=0;h<900;h++){let u=128+Math.round((n()-.5)*60);c.fillStyle=`rgb(${u},${u},255)`,e.style==="metal"?c.fillRect(0,n()*t,t,1):c.fillRect(n()*t,n()*t,4,2)}});else{o=r(h=>{h.fillStyle=`rgb(${e.base.join(",")})`,h.fillRect(0,0,t,t);for(let u=0;u<9e3;u++){let f=n()>.5?255:0,p=n()*.07;h.fillStyle=`rgba(${f},${f},${f},${p})`;let g=1+n()*14;h.fillRect(n()*t,n()*t,g,g)}for(let u=0;u<26;u++){h.strokeStyle=`rgba(0,0,0,${.05+n()*.08})`,h.lineWidth=1+n()*2,h.beginPath();let f=n()*t,p=n()*t;h.moveTo(f,p),h.lineTo(f+(n()-.5)*60,p+n()*90),h.stroke()}}),a=r(h=>{h.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,h.fillRect(0,0,t,t);for(let u=0;u<4e3;u++){let f=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.3))*255);h.fillStyle=`rgb(${f},${f},${f})`,h.fillRect(n()*t,n()*t,3+n()*6,3+n()*6)}});for(let h=0;h<t*t;h++)i[h]=n();let c=new Float32Array(t*t);for(let h=0;h<t;h++)for(let u=0;u<t;u++){let f=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)f+=i[(h+p+t)%t*t+(u+g+t)%t];c[h*t+u]=f/9}l=r(h=>{let u=h.createImageData(t,t);for(let f=0;f<t;f++)for(let p=0;p<t;p++){let g=c[f*t+(p-1+t)%t],y=c[f*t+(p+1)%t],m=c[(f-1+t)%t*t+p],d=c[(f+1)%t*t+p],x=(g-y)*6,_=(m-d)*6,T=1,A=Math.hypot(x,_,T),M=(f*t+p)*4;u.data[M]=Math.round((x/A*.5+.5)*255),u.data[M+1]=Math.round((_/A*.5+.5)*255),u.data[M+2]=Math.round((T/A*.5+.5)*255),u.data[M+3]=255}h.putImageData(u,0,0)})}return{diff:o,nor:l,rough:a}}function v_(s){let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");if(s.startsWith("vending")){let n=s==="vending_blue";t.fillStyle=n?"#1c3f9e":"#c21b1b",t.fillRect(0,0,512,768),t.fillStyle="#f2f4f8",t.fillRect(46,44,420,300);for(let i=0;i<3;i++)for(let r=0;r<12;r++)t.fillStyle=["#d22","#2a6","#29c","#e90","#333","#6ac"][Math.floor(Math.random()*6)],t.fillRect(58+r*33,80+i*86,24,62);t.fillStyle="#1b1d24",t.fillRect(46,520,420,110),t.fillStyle="#e8e8ee",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("DRINK  \u3064\u3081\u305F\u301C\u3044",256,400)}else{let n=t.createLinearGradient(0,0,0,768);n.addColorStop(0,"#1b2733"),n.addColorStop(.55,"#0e141b"),n.addColorStop(1,"#05070a"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#3c4d5e",t.lineWidth=3;for(let i=0;i<24;i++)t.beginPath(),t.moveTo(0,180+i*22),t.lineTo(512,220+i*22),t.stroke();t.fillStyle="#f0f0ea",t.font="bold 46px sans-serif",t.textAlign="center",t.fillText(s==="poster_platform"?"\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5":s==="poster_train"?"\u5730\u4E0B\u9244\u306E\u5B89\u5168":"\u7D42\u96FB LAST TRAIN",256,640)}return e}var ma=class{constructor(e){this.renderer=e,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.tex={},this.single={},this.loaded=0,this.total=Zf.length*3+$f.length,this.failed=[],this._pending=[]}_configure(e,t){e.wrapS=e.wrapT=yn,e.anisotropy=this.maxAniso,e.colorSpace=t?at:gn,e.needsUpdate=!0}init(e){let t=new Ws,n=[];for(let i of Zf){let r=__(i),o={};for(let a of["diff","nor","rough"]){let l=new Dn(r[a]);this._configure(l,a==="diff"),o[a]=l;let c=$s(`assets/textures/${i}_${a}.jpg`);n.push(new Promise(h=>{t.load(c,u=>{l.image=u.image,l.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),h(!0)},void 0,()=>{this.failed.push(`${i}_${a}`),this.loaded++,e&&e(this.loaded,this.total),h(!1)})}))}this.tex[i]=o}for(let i of $f){let r=v_(i),o=new Dn(r);o.colorSpace=at,o.anisotropy=this.maxAniso,o.needsUpdate=!0,this.single[i]=o;let a=$s(`assets/img/${i}.jpg`);n.push(new Promise(l=>{t.load(a,c=>{o.image=c.image,o.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),l(!0)},void 0,()=>{this.failed.push(i),this.loaded++,e&&e(this.loaded,this.total),l(!1)})}))}return Promise.all(n)}};var M_={footsteps:["noiseThump",140,60,.11,.5],footsteps_alt:["noiseThump",120,55,.11,.5],jump:["sweep",180,340,.18,.25],land:["thump",110,45,.18,.9],thud_low:["thump",70,32,.35,1],thud_knock:["knock",90,45,.28,.9],pipe_thud:["knock",130,70,.5,.8],train_door:["hiss",900,300,1.2,.4],chime:["chime",660,880,1.6,.35],vending_drop:["drop",160,55,.5,.9],vend_coin:["chime",1200,1500,.25,.3],vend_coins:["coins",900,400,.8,.5],breath_heavy:["breath",.5,0,1.4,.5],breath_panic:["breath",.65,0,1,.55],breath_heavy2:["breath",.5,0,1.4,.5],monster_breath:["breath",.22,0,1.8,.6],heartbeat:["heartbeat",0,0,.9,.8],metal_creak:["creak",320,180,1.4,.5],metal_creak2:["creak",420,220,1,.5],metal_scrape:["creak",700,260,1.2,.45],flicker:["flicker",0,0,.9,.5],flicker_on:["flicker",0,0,.7,.5],fluorescent_hum:["hum",100,0,2,.25],metal_bang:["bang",170,70,.5,.9],door_bang:["bang",120,50,.45,.9],gate_hit:["bang",240,90,.4,.8],bang_echo:["bang",140,60,.9,.9],power_cut:["powerdown",220,40,.9,.8],power_down:["powerdown",260,45,.9,.8],switch_click:["click",1500,600,.07,.6],monster_growl:["growl",95,55,1.2,.7],monster_growl2:["growl",80,48,1.4,.7],monster_growl3:["growl",110,60,.9,.7],monster_growl_long:["growl",70,38,2.6,.85],ambience_station:["hum",55,0,3,.35],train_arrive:["rumble",70,35,3,.5],brake:["creak",950,420,2,.4],jumpscare:["scream",520,1300,.9,.9],train_ride:["rumble",70,35,3,.5],rail_clack:["knock",420,180,.18,.55],wind_night:["hiss",520,300,2,.35],ui_beep:["chime",880,1320,.25,.35],ui_click:["click",1200,600,.08,.45],booth_door:["creak",380,180,.9,.5],heart_thump:["heartbeat",0,0,.65,.85],breath_gasp:["breath",.6,0,1.2,.55]},ga=class{constructor(){this.clips={},this.pools={},this.unlocked=!1,this.ctx=null,this.listener={x:0,y:0,z:0},this.failed=[],this.loops=[],this.masterVolume=1,this.playingCount=0}preload(e){let t=0,n=kr.length,i=kr.map(r=>new Promise(o=>{let a=$s(`assets/sounds/${r}.mp3`),l=new Audio;l.preload="auto";let c=!1,h=u=>{c||(c=!0,this.clips[r]={ok:u,el:l,pool:[]},u||this.failed.push(r),t++,e&&e(t,n),o())};l.addEventListener("canplaythrough",()=>h(!0),{once:!0}),l.addEventListener("error",()=>h(!1),{once:!0}),l.src=a;try{l.load()}catch{}setTimeout(()=>h(!l.error&&l.readyState>=1),6e3)}));return Promise.all(i)}unlock(){if(!this.unlocked){this.unlocked=!0;try{let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}for(let e of Object.keys(this.clips)){let t=this.clips[e];if(t.ok){for(let n=0;n<4;n++){let i=new Audio;i.preload="auto",i.src=t.el.src;try{i.load()}catch{}t.pool.push(i)}t.idx=0}}}}setListener(e,t,n){this.listener.x=e,this.listener.y=t,this.listener.z=n}_ensureCtx(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}catch{return null}if(this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}return this.ctx}startTrainRumble(){if(this.train)return;let e=this._getClip("train_ride"),t=null;if(e.ok&&e.el){t=new Audio(e.el.src),t.loop=!0,t.preload="auto",t.volume=0,t.playbackRate=1;try{t.play().catch(()=>{})}catch{}}this.train={el:t,level:1,phase:0,on:!0,targetVol:.48},this.setTrainSpeed(1)}setTrainSpeed(e){if(!this.train)return;let t=this.train;if(e=Math.max(0,Math.min(1,e)),t.level=e,t.targetVol=Math.max(0,Math.min(1,.05+.43*e)),t.el){let n=.74+.4*e;if(Math.abs(t.el.playbackRate-n)>.01)try{t.el.playbackRate=n}catch{}}}stopTrainRumble(){if(!this.train)return;let e=this.train;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1100,this.train=null;let t=()=>{if(e.el){try{e.el.volume=Math.max(0,e.el.volume-.07)}catch{}if(e.el.volume>.01&&performance.now()<e.stopAt)setTimeout(t,45);else try{e.el.pause()}catch{}}};t()}_railClack(e){this.unlocked&&this.play("rail_clack",{volume:Math.max(.05,Math.min(1,e*1.6)),rate:.85+Math.random()*.3})}startWind(){if(this.wind)return;let e=this._getClip("wind_night"),t=null;if(e.ok&&e.el){t=new Audio(e.el.src),t.loop=!0,t.preload="auto",t.volume=0;try{t.play().catch(()=>{})}catch{}}this.wind={el:t,targetVol:.34,on:!0}}stopWind(){if(!this.wind)return;let e=this.wind;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1400}_getClip(e){let t=this.clips[e];return t||(t={ok:!1,el:null,pool:[],idx:0},this.clips[e]=t),t}play(e,t={}){if(!this.unlocked)return;let n=t.volume!==void 0?t.volume:1,i=t.rate!==void 0?t.rate:1,r=n;if(t.pos){let a=t.pos.x-this.listener.x,l=t.pos.y-this.listener.y,c=t.pos.z-this.listener.z,h=Math.hypot(a,l,c),u=t.range||20;if(h>u)return;let f=Math.max(0,1-h/u);if(r*=Math.pow(f,1.5),r<.012)return;i*=1-Math.min(.08,h*.002)}r=Math.max(0,Math.min(1,r*this.masterVolume));let o=this._getClip(e);if(o.ok&&o.pool&&o.pool.length){let a=null;for(let l=0;l<o.pool.length;l++){let c=o.pool[(o.idx+l)%o.pool.length];if(c.paused||c.ended){a=c,o.idx=(o.idx+l+1)%o.pool.length;break}}a||(a=o.pool[o.idx],o.idx=(o.idx+1)%o.pool.length);try{a.pause(),a.currentTime=.001,a.volume=r,a.playbackRate=Math.max(.55,Math.min(2.2,i));let l=a.play();l&&l.catch&&l.catch(()=>{this.synth(e,{volume:r,rate:i})});return}catch{}}this.synth(e,{volume:r,rate:i})}play3d(e,t,n={}){this.play(e,{...n,pos:t})}makeLoop(e,t={}){let n=t.volume!==void 0?t.volume:.5,i=t.rate!==void 0?t.rate:1,r=this._getClip(e),o=null,a=!1;if(r.ok){o=new Audio(r.el.src),o.loop=!0,o.preload="auto",o.volume=0,o.playbackRate=i,r.loopEl=r.loopEl||[],r.loopEl.push(o);try{o.load()}catch{}}let l={name:e,targetVol:0,targetRate:i,el:o,stopped:!1,started:!1,setVolume:c=>{l.targetVol=Math.max(0,Math.min(1.5,c))},setRate:c=>{l.targetRate=c},start:()=>{if(!l.started&&(l.started=!0,o))try{o.volume=.001,o.play().catch(()=>{})}catch{}},stop:()=>{if(a=!0,l.stopped=!0,o)try{o.pause()}catch{}},update:c=>{if(a)return;let h=o?o.volume:0,u=h+(l.targetVol-h)*Math.min(1,c*6);o&&(o.volume=Math.max(0,Math.min(1,u*this.masterVolume)),Math.abs(o.playbackRate-l.targetRate)>.01&&(o.playbackRate=Math.max(.5,Math.min(2.2,l.targetRate)))),l.curVol=u}};return this.loops.push(l),l}synth(e,t={}){if(!this.ctx)try{let p=window.AudioContext||window.webkitAudioContext;p&&(this.ctx=new p)}catch{return}let n=this.ctx;if(!n)return;if(n.state==="suspended")try{n.resume()}catch{}let i=M_[e]||["thump",120,60,.2,.5],[r,o,a,l,c]=i,h=Math.max(0,Math.min(1,c*(t.volume!==void 0?Math.min(1,t.volume):1)*.5)),u=t.rate||1,f=n.currentTime;try{if(r==="chime"){[0,.28,.56].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.value=[o,a,o*1.25][m],x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(h*.5,f+y+.02),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.7),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.75)});return}if(r==="heartbeat"){[0,.24].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.setValueAtTime(m?52:62,f+y),d.frequency.exponentialRampToValueAtTime(34,f+y+.16),x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(h*(m?.65:1),f+y+.015),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.2),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.22)});return}if(r==="noiseThump"||r==="thump"||r==="knock"||r==="bang"||r==="drop"||r==="click"||r==="hiss"||r==="rumble"||r==="flicker"||r==="breath"||r==="scream"||r==="powerdown"||r==="coins"){let y=Math.ceil(n.sampleRate*l),m=n.createBuffer(1,y,n.sampleRate),d=m.getChannelData(0);for(let A=0;A<y;A++){let M=A/y,b=r==="breath"?Math.sin(Math.PI*M)*(.6+.4*Math.sin(M*20)):r==="flicker"?(Math.random()>.55?1:.1)*(1-M):r==="scream"?M<.1?M*10:Math.max(0,1-M):Math.exp(-M*(r==="bang"||r==="knock"?7:16));d[A]=(Math.random()*2-1)*b}let x=n.createBufferSource();x.buffer=m,x.playbackRate.value=u;let _=n.createBiquadFilter();_.type=r==="hiss"||r==="breath"||r==="flicker"||r==="scream"?"bandpass":"lowpass",_.frequency.value=r==="hiss"?2200:r==="breath"?o*700:r==="rumble"?140:r==="knock"?520:r==="bang"?320:r==="click"?2400:360,_.Q.value=1.2;let T=n.createGain();if(T.gain.value=h,x.connect(_),_.connect(T),T.connect(n.destination),x.start(f),["noiseThump","thump","knock","bang","drop","powerdown"].includes(r)){let A=n.createOscillator(),M=n.createGain();A.type="sine",A.frequency.setValueAtTime(o*u,f),A.frequency.exponentialRampToValueAtTime(Math.max(20,a*u),f+l*.9),M.gain.setValueAtTime(h*.9,f),M.gain.exponentialRampToValueAtTime(1e-4,f+l),A.connect(M),M.connect(n.destination),A.start(f),A.stop(f+l+.02)}if(r==="drop"){let A=f+.12,M=n.createOscillator(),b=n.createGain();M.type="triangle",M.frequency.setValueAtTime(o,A),M.frequency.exponentialRampToValueAtTime(a,A+.18),b.gain.setValueAtTime(h,A),b.gain.exponentialRampToValueAtTime(1e-4,A+.25),M.connect(b),b.connect(n.destination),M.start(A),M.stop(A+.28)}if(r==="coins")for(let A=0;A<5;A++){let M=f+A*.09+Math.random()*.03,b=n.createOscillator(),U=n.createGain();b.type="square",b.frequency.value=1600+Math.random()*2200,U.gain.setValueAtTime(h*.35,M),U.gain.exponentialRampToValueAtTime(1e-4,M+.09),b.connect(U),U.connect(n.destination),b.start(M),b.stop(M+.1)}return}let p=n.createOscillator(),g=n.createGain();if(r==="growl"){p.type="sawtooth",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u,f+l);let y=n.createOscillator(),m=n.createGain();y.frequency.value=18,m.gain.value=16,y.connect(m),m.connect(p.frequency),y.start(f),y.stop(f+l);let d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=480,g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(h,f+.08),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(d),d.connect(g),g.connect(n.destination)}else if(r==="creak"){p.type="sawtooth",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u,f+l);let y=n.createBiquadFilter();y.type="bandpass",y.frequency.value=1100,y.Q.value=6,g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(h*.5,f+l*.2),g.gain.linearRampToValueAtTime(1e-4,f+l),p.connect(y),y.connect(g),g.connect(n.destination)}else p.type="sine",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u||o,f+l),g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(h,f+Math.min(.05,l*.3)),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(g),g.connect(n.destination);p.start(f),p.stop(f+l+.05)}catch{}}uiBeep(e=880,t=.08,n=.15){if(!this.unlocked)return;let i=Math.max(.05,Math.min(1,n*5.5));e<=300?this.play("ui_click",{volume:i*.85,rate:.72}):e<1200?this.play("ui_beep",{volume:i,rate:Math.max(.7,Math.min(1.35,e/880))}):this.play("ui_beep",{volume:i*.9,rate:Math.min(1.6,e/1100)})}update(e){for(let t of this.loops)t.update(e);if(this.train&&this.train.on){let t=this.train;if(t.el){let n=t.el.volume;try{t.el.volume=Math.max(0,Math.min(1,n+(t.targetVol-n)*Math.min(1,e*6)))}catch{}}if(t.phase+=e*(1.1+4.4*t.level),t.phase>=1){t.phase-=1;let n=(.12+.42*t.level)*(.85+Math.random()*.3);t.level>.03&&this._railClack(n),t.level>.25&&setTimeout(()=>{this._railClack(n*.7)},78)}}if(this.wind){let t=this.wind;if(t.el){let n=t.el.volume;try{t.el.volume=Math.max(0,Math.min(1,n+(t.targetVol-n)*Math.min(1,e*2.5)))}catch{}}if(!t.on&&performance.now()>(t.stopAt||0)){if(t.el)try{t.el.pause()}catch{}this.wind=null}}}};var Kf=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,E_=`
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
`,T_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tComp;
void main() {
  gl_FragColor = vec4(texture2D(tComp, vUv).rgb, 1.0);
}
`,ya=class{constructor(e,t={}){this.renderer=e,this.minShort=t.minShort||720,this.maxLong=t.maxLong||1560,this.taps=t.taps||6,this.lowW=4,this.lowH=4,this.sceneRT=new dn(4,4,{minFilter:Ct,magFilter:Ct,type:$n,format:mn,depthBuffer:!0,stencilBuffer:!1}),this.compRT=[new dn(4,4,{minFilter:Ct,magFilter:Ct,depthBuffer:!1}),new dn(4,4,{minFilter:Ct,magFilter:Ct,depthBuffer:!1})],this.cur=0,this.uniforms={tScene:{value:this.sceneRT.texture},tHist:{value:this.compRT[1].texture},uRes:{value:new ye(4,4)},uTime:{value:0},uChroma:{value:0},uChromaBase:{value:65e-5},uBlur:{value:new ye(0,0)},uRadial:{value:0},uTrail:{value:0},uDanger:{value:0},uChase:{value:0},uHeart:{value:0},uExhaust:{value:0},uFlash:{value:0},uBuff:{value:0},uGlitch:{value:0},uWhite:{value:0},uBlack:{value:0},uPower:{value:0},uExposure:{value:1},uTaps:{value:this.taps}},this.quadGeo=new Ce(2,2),this.compMat=new _n({vertexShader:Kf,fragmentShader:E_,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.blitMat=new _n({vertexShader:Kf,fragmentShader:T_,uniforms:{tComp:{value:null}},depthTest:!1,depthWrite:!1}),this.quadMesh=new k(this.quadGeo,this.compMat),this.quadMesh.frustumCulled=!1,this.quadScene=new ks,this.quadScene.add(this.quadMesh),this.quadCam=new Fs}setSize(e,t){let n=Math.max(1,e),i=Math.max(1,t),r=n/i,o,a;r>=1?(a=this.minShort,o=Math.round(a*r)):(o=this.minShort,a=Math.round(o/r));let l=Math.max(o,a);if(l>this.maxLong){let c=this.maxLong/l;o=Math.round(o*c),a=Math.round(a*c)}o=Math.max(16,o),a=Math.max(16,a),this.lowW=o,this.lowH=a,this.sceneRT.setSize(o,a),this.compRT[0].setSize(o,a),this.compRT[1].setSize(o,a),this.uniforms.uRes.value.set(o,a),this.renderer.setSize(n,i,!1)}getSize(){return{w:this.lowW,h:this.lowH}}render(e,t,n){let i=this.renderer;i.setRenderTarget(this.sceneRT),i.clear(),i.render(e,t);let r=1-this.cur,o=this.uniforms;o.tHist.value=this.compRT[this.cur].texture,o.uTime.value=n.time,o.uChroma.value=n.chroma,o.uBlur.value.set(n.blurX,n.blurY),o.uRadial.value=n.radial,o.uTrail.value=n.trail,o.uDanger.value=n.danger||0,o.uChase.value=n.chase||0,o.uHeart.value=n.heart||0,o.uExhaust.value=n.exhaust,o.uFlash.value=n.flash,o.uBuff.value=n.buff,o.uGlitch.value=n.glitch,o.uWhite.value=n.white,o.uBlack.value=n.black,o.uPower.value=n.power,o.uExposure.value=n.exposure,o.uTaps.value=this.taps,this.quadMesh.material=this.compMat,i.setRenderTarget(this.compRT[r]),i.render(this.quadScene,this.quadCam),this.blitMat.uniforms.tComp.value=this.compRT[r].texture,this.quadMesh.material=this.blitMat,i.setRenderTarget(null),i.render(this.quadScene,this.quadCam),this.cur=r}resetHistory(){let e=this.renderer,t=e.getRenderTarget();for(let n of this.compRT)e.setRenderTarget(n),e.setClearColor(0,1),e.clear();e.setRenderTarget(t)}};var Ks=class s extends k{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ft;let n=this,i=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new kn,u=new I,f=new I,p=new I,g=new qe,y=new I(0,0,-1),m=new yt,d=new I,x=new I,_=new yt,T=new qe,A=this.camera,M=new dn(r,o,{samples:c,type:Ki}),b=new _n({name:l.name!==void 0?l.name:"unspecified",uniforms:Ys.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=M.texture,b.uniforms.color.value=i,b.uniforms.textureMatrix.value=T,this.material=b,this.onBeforeRender=function(U,E,R){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(R.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),d.subVectors(f,p),d.dot(u)>0)return;d.reflect(u).negate(),d.add(f),g.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(p),x.subVectors(f,y),x.reflect(u).negate(),x.add(f),A.position.copy(d),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(x),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(A.projectionMatrix),T.multiply(A.matrixWorldInverse),T.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=A.projectionMatrix;_.x=(Math.sign(m.x)+H.elements[8])/H.elements[0],_.y=(Math.sign(m.y)+H.elements[9])/H.elements[5],_.z=-1,_.w=(1+H.elements[10])/H.elements[14],m.multiplyScalar(2/m.dot(_)),H.elements[2]=m.x,H.elements[6]=m.y,H.elements[10]=m.z+1-a,H.elements[14]=m.w,n.visible=!1;let X=U.getRenderTarget(),te=U.xr.enabled,L=U.shadowMap.autoUpdate;U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(M),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(E,A),U.xr.enabled=te,U.shadowMap.autoUpdate=L,U.setRenderTarget(X);let C=R.viewport;C!==void 0&&U.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ni=typeof window<"u"&&typeof navigator<"u"&&(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0);function Mn(s,e,t){let n=new qe,i=new pn,r=new wi,o=new I,a=new I,l=e.map(u=>{let f=u.geo;return r.set(u.rx||0,u.ry||0,u.rz||0),i.setFromEuler(r),o.set(u.x||0,u.y||0,u.z||0),a.set(u.sx||1,u.sy||1,u.sz||1),n.compose(o,i,a),f.applyMatrix4(n),f}),c=l.length===1?l[0]:Fr(l,!1);if(l.length>1)for(let u of l)u.dispose();let h=new k(c,t);return s.add(h),h}function S_(s,e,t){let n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return s}function mt(s,e,t=1,n=1){let i=new Ce(s,e);return S_(i,s/t,e/n)}function Rn(s,e,t,n=1){let i=new $(s,e,t),r=i.attributes.uv,o=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]];for(let a=0;a<6;a++){let[l,c]=o[a];for(let h=0;h<4;h++){let u=a*4+h;r.setXY(u,r.getX(u)*l/n,r.getY(u)*c/n)}}return i}function Ot(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Dn(n);r.colorSpace=at,r.anisotropy=4;let o=a=>(a&a-1)===0;return(!o(s)||!o(e))&&(r.generateMipmaps=!1,r.minFilter=Ct),r}var ht='"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';function Qf(s){let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Jf(s,e){let t=e==="green",n=t?"#3dff8a":"#ff3b30",i=t?"#04140b":"#1c0505";return Ot(512,160,(r,o,a)=>{r.fillStyle=i,r.fillRect(0,0,o,a),r.fillStyle=n,r.fillRect(0,0,o,10),r.fillRect(0,a-10,o,10),r.beginPath(),r.arc(84,80,52,0,6.3),r.fillStyle=n,r.fill(),r.fillStyle=i,r.font=`900 66px ${ht}`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(s),84,84),r.fillStyle=n,r.textAlign="left",r.font=`900 50px ${ht}`,r.fillText(e==="red"?"\u51FA\u53E3 \u5C01\u9396":"\u51FA\u53E3  EXIT",158,56),r.fillStyle="#ffffff",r.font=`700 42px ${ht}`,r.fillText(e==="red"?`${s}\uBC88 \uCD9C\uAD6C \uBD09\uC1C4`:`${s}\uBC88 \uCD9C\uAD6C`,158,112)})}function b_(){return Ot(1024,220,(s,e,t)=>{s.fillStyle="#0c1630",s.fillRect(0,0,e,t),s.fillStyle="#1fa85c",s.fillRect(0,t-44,e,22),s.fillStyle="#ffd54a",s.fillRect(0,t-22,e,8),s.fillStyle="#ffffff",s.textAlign="left",s.textBaseline="middle",s.font=`900 78px ${ht}`,s.fillText("\uC544\uC624\uBC14\uC5ED",48,86),s.font=`700 44px ${ht}`,s.fillStyle="#dfe8ff",s.fillText("\u9752\u8449\u99C5  AOBA STATION",420,78),s.font=`600 32px ${ht}`,s.fillStyle="#9fb4d8",s.fillText("M-12  \xB7  SUBWAY LINE",48,152)})}function w_(s,e){return Ot(1024,150,(t,n,i)=>{t.fillStyle="#101418",t.fillRect(0,0,n,i),t.strokeStyle="#2c343c",t.lineWidth=6,t.strokeRect(3,3,n-6,i-6),t.fillStyle="#f5f5f0",t.textAlign="center",t.textBaseline="middle",t.font=`800 54px ${ht}`,t.fillText(s,n/2,56),t.fillStyle="#a9c7e8",t.font=`600 34px ${ht}`,t.fillText(e,n/2,112)})}function A_(){return Ot(256,256,(s,e)=>{s.clearRect(0,0,e,e),s.beginPath(),s.arc(128,128,120,0,6.3),s.fillStyle="#e9e7df",s.fill(),s.lineWidth=10,s.strokeStyle="#15181c",s.stroke(),s.fillStyle="#15181c";for(let n=0;n<12;n++){let i=n/12*Math.PI*2;s.beginPath(),s.arc(128+Math.sin(i)*98,128-Math.cos(i)*98,n%3===0?8:4,0,6.3),s.fill()}let t=(n,i,r)=>{s.save(),s.translate(128,128),s.rotate(n),s.beginPath(),s.moveTo(0,14),s.lineTo(0,-i),s.lineWidth=r,s.lineCap="round",s.strokeStyle="#15181c",s.stroke(),s.restore()};t(.28/12*Math.PI*2,58,10),t(17/60*Math.PI*2,88,6),s.beginPath(),s.arc(128,128,9,0,6.3),s.fillStyle="#b32020",s.fill()})}function ed(s){return Ot(128,128,(e,t)=>{let n=e.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,s),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)})}function $c(){let s=Ot(256,64,(e,t,n)=>{e.fillStyle="#16140c",e.fillRect(0,0,t,n),e.fillStyle="#d9b21c";for(let i=-64;i<t+64;i+=48)e.beginPath(),e.moveTo(i,n),e.lineTo(i+24,n),e.lineTo(i+24+32,0),e.lineTo(i+32,0),e.closePath(),e.fill();for(let i=0;i<160;i++)e.fillStyle=`rgba(10,10,8,${.15+Math.random()*.35})`,e.fillRect(Math.random()*t,Math.random()*n,2+Math.random()*6,1+Math.random()*3)});return s.wrapS=s.wrapT=yn,s}function td(){let s=Qf(20040817),e=Ot(1024,256,(t,n,i)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#070a0f"),r.addColorStop(.5,"#10161d"),r.addColorStop(1,"#05070a"),t.fillStyle=r,t.fillRect(0,0,n,i);for(let l=0;l<4;l++){let c=l*256+52,h=t.createLinearGradient(c-40,0,c+70,0);h.addColorStop(0,"rgba(60,68,78,0)"),h.addColorStop(.5,"rgba(105,116,128,0.55)"),h.addColorStop(1,"rgba(30,36,44,0)"),t.fillStyle=h,t.fillRect(c-40,0,110,i),t.fillStyle="rgba(170,184,196,0.28)",t.fillRect(c+4,20,4,i-40)}for(let l=0;l<5;l++)t.fillStyle=`rgba(${70+l*16},${78+l*16},${86+l*16},0.65)`,t.fillRect(0,14+l*8,n,2+l%2);for(let l=0;l<90;l++){let c=24+s()*(i-60),h=90+s()*260,u=s()*n,f=.04+s()*.12,p=t.createLinearGradient(u,0,u+h,0);p.addColorStop(0,"rgba(190,205,220,0)"),p.addColorStop(.7,`rgba(190,205,220,${f})`),p.addColorStop(1,"rgba(190,205,220,0)"),t.fillStyle=p,t.fillRect(u,c,h,1+s()*2)}let o=(l,c,h,u,f,p)=>{for(let g of[0,-n,n]){let y=t.createLinearGradient(l+g-h,0,l+g+h*.35,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.78,f.replace("A",String(p))),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.fillRect(l+g-h,c,h*1.35,u);let m=t.createRadialGradient(l+g,c+u/2,1,l+g,c+u/2,u*5);m.addColorStop(0,f.replace("A",String(p))),m.addColorStop(.4,f.replace("A",String(p*.45))),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.fillRect(l+g-u*5,c+u/2-u*5,u*10,u*10)}};for(let l=0;l<9;l++)o(Math.floor(s()*n),20+s()*56,110+s()*150,7+s()*8,s()>.35?"rgba(205,224,242,A)":"rgba(255,214,150,A)",.95);for(let l=0;l<4;l++)o(Math.floor(s()*n),150+s()*44,70+s()*80,8,"rgba(255,186,120,A)",.55);o(420,68,130,12,"rgba(255,70,50,A)",1);let a=t.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(150,160,170,0.08)"),a.addColorStop(.5,"rgba(205,216,228,0.6)"),a.addColorStop(1,"rgba(150,160,170,0.08)"),t.fillStyle=a,t.fillRect(0,220,n,3),t.fillStyle="rgba(140,150,162,0.28)",t.fillRect(0,238,n,4)});return e.wrapS=yn,e.wrapT=fn,e}var Kc=[{name:"COLA",c1:"#c81f1f",c2:"#f4f4f0",fg:"#ffffff"},{name:"METRIC",c1:"#e9e4d2",c2:"#b32020",fg:"#1c1c1c"},{name:"\u7DD1\u8336",c1:"#2f7a3c",c2:"#d6e9b8",fg:"#f4f4e6"},{name:"COFFEE",c1:"#2a1a12",c2:"#c9a15a",fg:"#f4e2b8"},{name:"AQUA",c1:"#1f6fc8",c2:"#d9f0ff",fg:"#ffffff"},{name:"ENERGY",c1:"#c8b21c",c2:"#191919",fg:"#ffffff"},{name:"ORANGE",c1:"#e07a1a",c2:"#ffe7b8",fg:"#ffffff"},{name:"CIDER",c1:"#1f9a8a",c2:"#eaf6f0",fg:"#ffffff"}];function nd(s){let e=Kc[s%Kc.length];return Ot(128,128,(t,n,i)=>{t.fillStyle=e.c1,t.fillRect(0,0,n,i),t.fillStyle=e.c2,t.fillRect(0,14,n,12),t.fillRect(0,i-22,n,10),t.fillStyle="#c4c8cc",t.fillRect(0,0,n,12),t.fillRect(0,i-12,n,12),t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,11,n,2),t.fillRect(0,i-14,n,2),t.fillStyle=e.c1,t.fillRect(n*.42,18,n*.16,i-40),t.fillStyle=e.fg,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${e.name.length>5?19:25}px ${ht}`,t.save(),t.translate(n/2,i/2),t.rotate(-Math.PI/2),t.fillText(e.name,0,0),t.restore(),t.fillStyle="rgba(255,255,255,0.22)",t.fillRect(10,12,9,i-24),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(n-16,12,16,i-24)})}function R_(){let s=Qf(1200);return Ot(1024,512,(e,t,n)=>{e.fillStyle="#eceae2",e.fillRect(0,0,t,n),e.fillStyle="#0f1a2c",e.fillRect(0,0,t,84),e.fillStyle="#ffffff",e.font=`900 40px ${ht}`,e.textAlign="left",e.textBaseline="middle",e.fillText("\uB178\uC120\uB3C4  ROUTE MAP",28,44),e.font=`700 22px ${ht}`,e.fillStyle="#9fc0e8",e.fillText("\uC544\uC624\uBC14 \uC2DC\uC601 \uC9C0\uD558\uCCA0  \xB7  AOBA MUNICIPAL SUBWAY",400,46);let i=[{col:"#1f9a5c",pts:[[70,150],[250,150],[330,230],[560,230],[650,310],[940,310]]},{col:"#c83030",pts:[[90,400],[220,400],[300,320],[520,320],[600,230],[860,230],[940,150]]},{col:"#2860c8",pts:[[88,250],[330,250],[420,170],[700,170],[780,250],[950,250]]},{col:"#d3901c",pts:[[160,460],[330,460],[420,370],[640,370],[720,430],[930,430]]}];for(let r of i){e.strokeStyle=r.col,e.lineWidth=9,e.lineJoin="round",e.lineCap="round",e.beginPath(),r.pts.forEach(([o,a],l)=>l?e.lineTo(o,a):e.moveTo(o,a)),e.stroke();for(let[o,a]of r.pts)e.fillStyle="#ffffff",e.beginPath(),e.arc(o,a,9,0,6.3),e.fill(),e.strokeStyle=r.col,e.lineWidth=4,e.stroke(),e.fillStyle="#1b1b1b",e.font=`600 15px ${ht}`,e.textAlign="center",e.fillText(["\uC544\uC624\uBC14","\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uBBF8\uB098\uBBF8","\uCD94\uC624"][Math.floor(s()*8)],o,a-18)}e.fillStyle="#c83030",e.beginPath(),e.arc(560,230,17,0,6.3),e.fill(),e.fillStyle="#191919",e.font=`900 24px ${ht}`,e.textAlign="left",e.fillText("\u2190 \uD604\uC7AC \uC704\uCE58  \uC544\uC624\uBC14\uC5ED (Aoba)",590,262),e.strokeStyle="#b9b6ac",e.lineWidth=3,e.strokeRect(8,8,t-16,n-16)})}function C_(s){let e=["\u304D\u3063\u3077 \u5238\u58F2\u6A5F","\u5B9A\u671F\u5238 \u3046\u308A\u3070","\u30C1\u30E3\u30FC\u30B8 Charges"];return Ot(256,384,(t,n,i)=>{t.fillStyle=s===1?"#1c2b48":"#1a2a3a",t.fillRect(0,0,n,i),t.fillStyle="#0b1622",t.fillRect(18,20,n-36,150),t.fillStyle="#79c8e8",t.font=`800 20px ${ht}`,t.textAlign="center",t.textBaseline="top",t.fillText(e[s],n/2,30);for(let r=0;r<4;r++)t.strokeStyle=["#3dff8a","#ff8a5a","#5aa8ff","#ffd24a"][r],t.lineWidth=3,t.beginPath(),t.moveTo(32,78+r*18),t.lineTo(n-32,64+r*22),t.stroke();t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(18,20,n-36,60);for(let r=0;r<3;r++)for(let o=0;o<3;o++)t.fillStyle="#26405c",t.fillRect(20+o*76,188+r*44,64,34),t.fillStyle="#cfe3f2",t.font="700 16px Consolas,monospace",t.textAlign="center",t.fillText(["\xA5130","\xA5210","\xA5320","\xA5160","\xA5260","\xA5380","\xA5200","\xA5300","\xA5450"][r*3+o],52+o*76,198+r*44);t.fillStyle="#0a0f16",t.fillRect(26,336,86,26),t.fillStyle="#ff9a4a",t.font="700 16px Consolas,monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("\xA5 000",69,350),t.fillStyle="#9aa3ad",t.fillRect(178,330,48,8),t.fillStyle="#111",t.fillRect(180,340,44,4),t.strokeStyle="rgba(180,220,240,0.35)",t.lineWidth=2,t.strokeRect(6,6,n-12,i-12)})}function P_(s,e,t){return Ot(512,128,(n,i,r)=>{n.fillStyle="#15171a",n.fillRect(0,0,i,r),n.strokeStyle=t||"#6b7a84",n.lineWidth=5,n.strokeRect(4,4,i-8,r-8),n.fillStyle="#e8e6de",n.font=`900 50px ${ht}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,46),n.fillStyle=t||"#9fb0ba",n.font=`600 26px ${ht}`,n.fillText(e,i/2,98)})}function L_(){return Ot(512,256,(s,e,t)=>{s.clearRect(0,0,e,t),s.strokeStyle="rgba(228,226,214,0.72)",s.lineWidth=5,s.lineCap="round",s.lineJoin="round",s.font=`900 92px ${ht}`,s.fillStyle="rgba(228,226,214,0.72)",s.save(),s.translate(52,130),s.rotate(-.1),s.fillText("\u5E30\u308C",0,0),s.restore(),s.font=`900 52px ${ht}`,s.save(),s.translate(232,196),s.rotate(-.06),s.fillText("HELP ME",0,0),s.restore(),s.beginPath(),s.moveTo(390,66),s.lineTo(462,96),s.lineTo(394,122),s.stroke();for(let n=0;n<5;n++)s.beginPath(),s.moveTo(60+n*24,188),s.lineTo(70+n*24,232),s.stroke();s.beginPath(),s.moveTo(46,218),s.lineTo(190,198),s.stroke(),s.fillStyle="rgba(140,20,16,0.35)";for(let n=0;n<7;n++)s.fillRect(250+n*16,128+n*9,6,70-n*7)})}function I_(){return Ot(256,384,(s,e,t)=>{s.fillStyle="#d8b21c",s.fillRect(0,0,e,t),s.fillStyle="#17150d",s.fillRect(0,0,e,62),s.fillStyle="#d8b21c",s.font=`900 32px ${ht}`,s.textAlign="center",s.textBaseline="middle",s.fillText("CAUTION",e/2,32),s.strokeStyle="#17150d",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.arc(140,122,17,0,6.3),s.fillStyle="#17150d",s.fill(),s.beginPath(),s.moveTo(134,146),s.lineTo(112,208),s.lineTo(150,236),s.stroke(),s.beginPath(),s.moveTo(130,164),s.lineTo(182,168),s.moveTo(126,176),s.lineTo(78,196),s.stroke(),s.beginPath(),s.moveTo(112,210),s.lineTo(72,252),s.stroke(),s.fillStyle="#17150d",s.font=`900 44px ${ht}`,s.fillText("\u8DB3\u5143\u6CE8\u610F",e/2,302),s.font=`700 22px ${ht}`,s.fillText("WET FLOOR \xB7 \uBBF8\uB044\uB7FC \uC8FC\uC758",e/2,344)})}function D_(){return Ot(512,384,(s,e,t)=>{s.fillStyle="#e9e7df",s.fillRect(0,0,e,t),s.fillStyle="#172230",s.fillRect(0,0,e,60),s.fillStyle="#ffffff",s.font=`800 26px ${ht}`,s.textAlign="left",s.textBaseline="middle",s.fillText("\u6642\u523B\u8868  TIMETABLE \xB7 \uC544\uC624\uBC14\uC5ED",18,31),s.fillStyle="#1f9a5c",s.fillRect(0,60,e,6);let n=["17","18","19","20","21","22","23","00"];for(let i=0;i<n.length;i++){let r=92+i*32;s.fillStyle=i===7?"#a02a22":"#333a42",s.font="700 20px monospace",s.textAlign="left",s.fillText(n[i],20,r),s.fillStyle=i===7?"#a02a22":"#3c444c",s.font="600 17px monospace",s.fillText(i===7?"17":["06 19 31 44 52","04 18 29 41 55","03 17 28 39 51","05 20 34 47 58","06 21 36 49 57","02 16 30 45 54","01 15 28 43 56"][i],70,r),s.fillStyle="rgba(60,70,80,0.25)",s.fillRect(16,r+17,e-32,1)}s.fillStyle="#a02a22",s.font=`800 19px ${ht}`,s.textAlign="left",s.fillText("\u203B 00:17 \uCD5C\uC885 \uC5F4\uCC28 \u2014 \uC774\uD6C4 \uC6B4\uD589 \uC5C6\uC74C",18,t-22)})}var xa={name:"WetFloorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uTileUv:{value:new ye(25,28/2.4)}},vertexShader:`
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
    }`},_a={name:"DirtyMirrorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`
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
    }`};function id(s,e,t){let n={colliders:[],lamps:[],vending:[],exits:[],waypoints:[],graph:[],phoneBooths:[],gatedLights:[],restroom:{minX:-29.9,maxX:-21.2,minZ:30.2,maxZ:43},mirror:null,wetFloor:null,tunnel:null,trainDoor:null,doorCollider:null,stationSignMat:null,proxy:null,monitorMats:[],exitPortalMats:[]},i=(m,d,x,_,T,A,M)=>{let b={minX:m,maxX:d,minY:x,maxY:_,minZ:T,maxZ:A,enabled:!0,tag:M||""};return n.colliders.push(b),b},r=(m,d={})=>new pe({map:e.tex[m].diff,normalMap:e.tex[m].nor,roughnessMap:e.tex[m].rough,color:d.color!==void 0?d.color:16777215,roughness:d.roughness!==void 0?d.roughness:1,metalness:d.metalness!==void 0?d.metalness:.04,normalScale:new ye(d.normalScale||1,d.normalScale||1),side:d.side!==void 0?d.side:wn}),o={floorConcourse:r("concourse_floor",{color:12171442,roughness:.9}),floorPlatform:r("platform_wall",{color:10263446,roughness:.62,metalness:.18,normalScale:1.2}),wallWhite:r("wall_white_tiles",{color:13223614,roughness:.72}),wallWainscot:r("restroom_tiles",{color:5133660,roughness:.55,metalness:.1}),restroomTile:r("restroom_tiles",{color:10133668,roughness:.6}),tactile:r("tactile_tiles",{color:15909430,roughness:.8}),ceiling:r("ceiling",{color:9407880,roughness:1}),ceilingDark:r("ceiling",{color:4869198,roughness:1}),concrete:r("concrete_wall",{color:9079172,roughness:1}),concreteDark:r("concrete_wall",{color:4145216,roughness:1}),metal:r("metal_plate",{color:10660013,roughness:.5,metalness:.78}),metalDark:r("metal_plate",{color:3356733,roughness:.5,metalness:.72}),metalGreen:r("metal_plate",{color:2917472,roughness:.5,metalness:.55}),rust:r("rust_metal",{color:9337446,roughness:.95,metalness:.3}),rustDark:r("rust_metal",{color:5523002,roughness:.95,metalness:.3}),shutter:r("shutter",{color:9212566,roughness:.55,metalness:.55}),shutterRust:r("shutter",{color:8019016,roughness:.8,metalness:.35}),seat:r("seat_fabric",{color:3115618,roughness:.92,metalness:0}),seatRed:r("seat_fabric",{color:9058874,roughness:.92,metalness:0}),trainBody:r("metal_plate",{color:13094354,roughness:.36,metalness:.68}),trainFloor:new pe({color:2303787,roughness:.45,metalness:.25}),trainCeil:new pe({color:13356496,roughness:.7,metalness:.05}),trainPanel:new pe({color:10133155,roughness:.55,metalness:.15}),dark:new pe({color:395016,roughness:1}),glass:new pe({color:11064028,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:Ht,depthWrite:!1}),trainGlass:new pe({color:793126,roughness:.15,metalness:.5,emissive:660768,emissiveIntensity:.6}),white:new pe({color:14474712,roughness:.45,metalness:.05}),yellowLine:new pe({color:14199068,roughness:.8}),ceramic:new pe({color:15000802,roughness:.2,metalness:.02}),redPaint:new pe({color:10691102,roughness:.55,metalness:.2}),frame:new pe({color:1579807,roughness:.5,metalness:.55}),greenPaint:new pe({color:2055750,roughness:.55,metalness:.3}),puddle:new pe({color:329482,roughness:.05,metalness:.9,transparent:!0,opacity:.55})},a=(m,d,x,_,T,A=0,M=0,b=0,U=s)=>{let E=new k(m,d);return E.position.set(x,_,T),E.rotation.set(A,M,b),U.add(E),E},l=m=>new ct({map:m,toneMapped:!1,side:Ht});a(mt(64,8,2,2),o.floorPlatform,0,0,4,-Math.PI/2),a(mt(64,.7,.7,.7),o.tactile,0,.013,.85,-Math.PI/2),a(mt(64,.14,.14,.14),o.yellowLine,0,.016,.3,-Math.PI/2);for(let[m,d,x,_,T]of[[-12.5,3.3,2.6,1.4,.3],[6.5,5.2,3.2,1.6,-.2],[18.5,2.9,2.2,1.2,.1],[-24,5.4,2,1.1,-.4]])a(new Ri(1,20),o.puddle,m,.018,d,-Math.PI/2,0,T).scale.set(x/2,_/2,1);a(mt(64,8,2.4,2.4),o.ceiling,0,5,4,Math.PI/2),Mn(s,(()=>{let m=[];for(let d=-30;d<=30;d+=6)m.push({geo:new $(.28,.34,8),x:d,y:4.8,z:4});return m})(),o.concreteDark);for(let[m,d,x,_]of[[7.25,4.84,.075,o.rust],[6.85,4.86,.05,o.metalDark],[6.5,4.84,.11,o.rustDark],[2.2,4.86,.05,o.metalDark]])a(new Fe(x,x,63,10),_,0,d,m,0,0,Math.PI/2);Mn(s,(()=>{let m=[];for(let d=-28;d<=28;d+=4)m.push({geo:new $(.06,.24,.24),x:d,y:4.9,z:7.25}),m.push({geo:new $(.06,.3,.3),x:d,y:4.9,z:6.5});return m})(),o.metalDark);let c=[[-32,-27.5],[-20,20],[27.5,32]];for(let[m,d]of c){let x=d-m,_=(m+d)/2;a(mt(x,5,2.2,2.2),o.wallWhite,_,2.5,7.94,0,Math.PI),a(mt(x,1.05,1.6,1.05),o.wallWainscot,_,.53,7.92,0,Math.PI),a(new $(x,.06,.05),o.metalDark,_,1.07,7.91),i(m,d,0,5,7.76,8.2)}a(mt(8,5,2.4,2.4),o.concrete,-31.94,2.5,4,0,Math.PI/2),a(mt(8,5,2.4,2.4),o.concrete,31.94,2.5,4,0,-Math.PI/2),i(-32.4,-31.9,0,5,0,8),i(31.9,32.4,0,5,0,8),i(-32,-14.5,0,5,-.6,-.05,"edge"),i(14.5,32,0,5,-.6,-.05,"edge"),a(mt(64,4.6,2.4,2.4),o.concreteDark,0,-1.15,-2.25,-Math.PI/2),a(mt(64,4.6,2.4,2.4),o.dark,0,5,-2.25,Math.PI/2),a(mt(64,6.2,2.8,2.8),o.concreteDark,0,1.9,-4.5,0,0);for(let m of[-1.05,-2.35])a(new $(64,.14,.1),o.metalDark,0,-.86,m);for(let m=0;m<32;m++)a(new $(3.2,.1,.24),o.concreteDark,-31+m*2,-1.06,-1.7);t?N_(s,o,e,n,t,a,i,mt,Rn,l):H_(s,o,e,n,a,i,mt,Rn,l),jf(s,o,n,a,i,mt,Rn,-23.75),jf(s,o,n,a,i,mt,Rn,23.75),a(mt(60,28,2.4,2.4),o.floorConcourse,0,4.985,30,-Math.PI/2),U_(s,e,n);let h=a(mt(60,28,2.4,2.4),new pe({map:e.tex.concourse_floor.diff,normalMap:e.tex.concourse_floor.nor,roughnessMap:e.tex.concourse_floor.rough,color:9607328,roughness:.42,metalness:.3,transparent:!0,opacity:.6,depthWrite:!1}),0,5.012,30,-Math.PI/2);h.renderOrder=1,a(mt(60,28,2.4,2.4),o.ceilingDark,0,10.2,30,Math.PI/2),a(mt(7.6,8,2.4,2.4),o.ceilingDark,-23.75,10.2,12,Math.PI/2),a(mt(7.6,8,2.4,2.4),o.ceilingDark,23.75,10.2,12,Math.PI/2),Mn(s,[...[-24,-12,0,12,24].map(m=>({geo:new $(.35,.4,28),x:m,y:10,z:30})),...[20,29,38].map(m=>({geo:new $(60,.32,.35),x:0,y:10.02,z:m}))],o.concreteDark);for(let[m,d]of[[-30,-27.5],[-20,20],[27.5,30]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,_,7.6,16.06),a(mt(x,1.25,1.6,1.25),o.wallWainscot,_,5.62,16.04),a(new $(x,.07,.06),o.metalDark,_,6.26,16.02),i(m,d,5,10.2,15.8,16.25)}for(let[m,d]of[[-30,-15],[-11,-2],[2,11],[15,30]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,_,7.6,43.94,0,Math.PI),a(mt(x,1.25,1.6,1.25),o.wallWainscot,_,5.62,43.92,0,Math.PI),a(new $(x,.07,.06),o.metalDark,_,6.26,43.9),i(m,d,5,10.2,43.75,44.2)}for(let[m,d]of[[16,22],[26,44]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,-29.94,7.6,_,0,Math.PI/2),a(mt(x,1.25,1.6,1.25),o.wallWainscot,-29.92,5.62,_,0,Math.PI/2),a(new $(.06,.07,x),o.metalDark,-29.9,6.26,_),i(-30.2,-29.75,5,10.2,m,d)}for(let[m,d]of[[16,32],[36,44]]){let x=d-m,_=(m+d)/2;a(mt(x,5.2,2.2,2.2),o.wallWhite,29.94,7.6,_,0,-Math.PI/2),a(mt(x,1.25,1.6,1.25),o.wallWainscot,29.92,5.62,_,0,-Math.PI/2),a(new $(.06,.07,x),o.metalDark,29.9,6.26,_),i(29.75,30.2,5,10.2,m,d)}let u=(m,d,x,_)=>a(new Fe(x,x,59.4,10),_,0,d,m,0,0,Math.PI/2);u(16.55,9.8,.085,o.rust),u(16.95,9.86,.055,o.metalDark),u(17.35,9.84,.05,o.metal),u(17.75,9.82,.12,o.rustDark),u(43.4,9.8,.09,o.rustDark),u(42.95,9.86,.055,o.metal),u(42.55,9.84,.045,o.redPaint);let f=(m,d,x,_)=>a(new Fe(x,x,27.4,10),_,m,d,30,Math.PI/2,0,0);f(-28.9,9.84,.07,o.rust),f(28.9,9.84,.07,o.rust),f(-6.1,9.88,.05,o.metalDark),f(6.1,9.88,.05,o.metalDark);{let m=[];for(let d=-27;d<=27;d+=4.5)m.push({geo:new $(.07,.3,.7),x:d,y:9.9,z:17.15}),m.push({geo:new $(.07,.3,.55),x:d,y:9.9,z:42.95}),m.push({geo:new Fe(.14,.14,.07,10),x:d+1.7,y:9.82,z:17.75,rz:Math.PI/2}),m.push({geo:new $(.04,.34,.04),x:Math.max(-28,Math.min(28,Math.round(d/7)*7)),y:9.86,z:29.2});Mn(s,m,o.metalDark)}a(new $(59,.06,.36),o.metalDark,0,9.72,29.2);let p=new pe({map:$c(),roughness:.7,metalness:.15});for(let m of[-18,-11.5,11.5,18])for(let d of[24,35])a(Rn(.9,5.2,.9,1.7),o.wallWhite,m,7.6,d),a(new $(.94,.72,.94),p,m,5.52,d),a(Rn(1.04,1,1.04,1.6),o.wallWainscot,m,6.38,d),a(Rn(1.08,.26,1.08,1),o.metalDark,m,5.13,d),a(Rn(1.08,.24,1.08,1),o.metalDark,m,10.02,d),a(Rn(.94,.22,.94,1),o.metalDark,m,8.2,d),i(m-.5,m+.5,5,10.2,d-.5,d+.5);O_(s,o,e,n,a,i,mt,Rn,l,L_);let g=[{id:1,axis:"x",dir:-1,c:24,guard:{x:-32.6,z:24,yaw:Math.PI/2}},{id:2,axis:"z",dir:1,c:-13,guard:{x:-13,z:46,yaw:Math.PI}},{id:3,axis:"z",dir:1,c:0,guard:{x:0,z:46,yaw:Math.PI}},{id:4,axis:"z",dir:1,c:13,guard:{x:13,z:46,yaw:Math.PI}},{id:5,axis:"x",dir:1,c:34,guard:{x:32.6,z:34,yaw:-Math.PI/2}}];for(let m of g)n.exits.push(B_(s,o,n,m,a,i,mt,Rn,l));let y=[{x:-11.2,y:0,z:7.58,ry:Math.PI,variant:"red"},{x:9.6,y:0,z:7.58,ry:Math.PI,variant:"blue"},{x:-15,y:5,z:16.4,ry:0,variant:"blue"},{x:14,y:5,z:16.4,ry:0,variant:"red"},{x:29.58,y:5,z:24,ry:-Math.PI/2,variant:"red"}];for(let m of y)n.vending.push(k_(s,o,e,m,a,i,Rn,ed,nd));return G_(s,o,n,a),V_(s,o,e,n,a,i,mt,Rn,l,{stationSignTex:b_,dirSignTex:w_,clockTex:A_,hazardTex:$c,routeMapTex:R_,ticketFrontTex:C_,shutterSignTex:P_,wetFloorSignTex:I_,timetableTex:D_}),W_(s,n),X_(n),n}function U_(s,e,t){let n=new Ce(60,28),i={name:xa.name,uniforms:Ys.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader},r=new Ks(n,{clipBias:.004,textureWidth:Ni?256:384,textureHeight:Ni?144:216,color:16777215,shader:i,multisample:0});r.visible=!1,r.material.uniforms.color.value.set(14673646),r.rotation.x=-Math.PI/2,r.position.set(0,5,30),r.renderOrder=0,s.add(r),t.wetFloor=r,t.wetFloorTime=0}function N_(s,e,t,n,i,r,o,a,l,c){let h=i.scene;h.position.set(-1.55,-1.74,-1.45),h.rotation.y=Math.PI/2,h.updateMatrixWorld(!0);let g=new pe({color:10466493,transparent:!0,opacity:.22,roughness:.08,metalness:.4,side:Ht,depthWrite:!1}),y=null,m=null,d=null;h.traverse(L=>{if(!L.isMesh)return;let C=L.material;if(!C)return;let D=C.name||"";if(D==="glass"||C.transmission!==void 0&&C.transmission>0){L.material=g,L.renderOrder=3;return}C.side=wn,D==="lamp"?(C.emissiveIntensity=1.8,y=C):D==="ceiling"?(C.emissiveIntensity=.95,m=C):D==="screen"?(C.emissiveIntensity=1.5,d=C):D==="beacon"||D==="red"?(C.emissiveIntensity=1.3,C.emissive.setHex(16734752)):D==="body"&&(C.color.setHex(11844804),C.metalness=.85,C.roughness=.9)}),s.add(h),h.updateMatrixWorld(!0);let x=h.getObjectByName("door_R2b"),_=h.getObjectByName("door_R2a"),T=new Ge;T.position.set(-.475,0,0);let A=new Ge;A.position.set(.475,0,0),s.add(T,A),s.updateMatrixWorld(!0),x&&T.attach(x),_&&A.attach(_),n.trainDoor={left:T,right:A,open:0,target:0,openAmount:0,setOpen(L){this.target=L}},n.doorCollider=o(-.66,.66,0,2.2,-.3,.1,"trainDoor");let M=td(),b=new ct({map:M,toneMapped:!1,color:2106410,side:Ht});n.tunnel={mat:b,speed:0,tex:M,baseColor:new De(2106410),doorMats:[]},n.trainScrims=[new k(new Ce(26,3.3),b),new k(new Ce(26,3.3),b)],n.trainScrims[0].position.set(-1.5,1.75,-.015),n.trainScrims[0].rotation.y=Math.PI,n.trainScrims[1].position.set(-1.5,1.75,-2.92);for(let L of n.trainScrims)L.renderOrder=1,L.visible=!1,s.add(L);n.trainStraps=[];let U=new pe({color:14999762,roughness:.65,metalness:.05}),E=Fr([new Fe(.008,.008,.15,5).translate(0,-.075,0),new Kn(.058,.012,5,12).translate(0,-.19,0)],!1);for(let L of[-1.05,-1.95]){let C=new k(new Fe(.02,.02,11.6,8),e.metal);C.rotation.z=Math.PI/2,C.position.set(-.8,2.06,L),s.add(C);for(let D=0;D<7;D++){let N=-4.6+D*1.45;if(Math.abs(N)<.6)continue;let F=new Ge;F.position.set(N,2.05,L),F.add(new k(E,U)),s.add(F),n.trainStraps.push({pivot:F,phase:D*.9+L})}}let R=Ot(512,96,(L,C,D)=>{L.fillStyle="#05070a",L.fillRect(0,0,C,D),L.fillStyle="#ff9a2e",L.font=`900 42px ${ht}`,L.textAlign="center",L.textBaseline="middle",L.fillText("\u5404\u99C5\u505C\u8ECA  \u9752\u8449  \u7D42\u70B9",C/2,D/2-2),L.fillStyle="#59ff9c",L.font="700 20px monospace",L.fillText("AOBA  \u2190  LOCAL  00:17",C/2,D-14);for(let N=0;N<D;N+=4)L.fillStyle="rgba(0,0,0,0.35)",L.fillRect(0,N,C,1)}),H=new k(new Ce(.74,.13),new ct({map:R,toneMapped:!1}));H.position.set(0,2.035,-.322),H.rotation.y=Math.PI,s.add(H);let X=Ot(128,160,(L,C,D)=>{L.fillStyle="#e8c81e",L.fillRect(0,0,C,D),L.strokeStyle="#151515",L.lineWidth=8,L.strokeRect(4,4,C-8,D-8),L.fillStyle="#151515",L.font=`900 28px ${ht}`,L.textAlign="center",L.fillText("\u30C9\u30A2",C/2,44),L.fillText("\u6CE8\u610F",C/2,80),L.font=`800 18px ${ht}`,L.fillText("\uCD9C\uC785\uBB38 \uC8FC\uC758",C/2,120),L.font="700 14px monospace",L.fillText("CAUTION",C/2,144)}),te=new ct({map:X,toneMapped:!1});for(let L of[-.93,.93]){let C=new k(new Ce(.2,.25),te);C.position.set(L,1.62,-.306),C.rotation.y=Math.PI,s.add(C)}y&&n.lamps.push({mat:y,light:null,baseIntensity:0,baseEmissive:1.8,group:"train",name:"trainLamp"}),m&&n.lamps.push({mat:m,light:null,baseIntensity:0,baseEmissive:.95,group:"train",name:"trainCeil"}),o(-11.6,-.66,0,3.4,-.3,.06,"train"),o(.66,8.5,0,3.4,-.3,.06,"train"),o(-11.6,8.5,0,3.4,-2.95,-2.62,"train"),o(-11.6,-11.2,0,3.4,-2.95,.06,"train"),o(8.15,8.6,0,3.4,-2.95,.06,"train"),o(-11.4,-.95,0,.75,-.78,-.32,"bench"),o(.95,8.2,0,.75,-.78,-.32,"bench"),o(-11.4,8.2,0,.75,-2.62,-2.16,"bench"),o(-14.5,-11.3,0,5,-.6,-.05,"edge"),o(8.25,14.5,0,5,-.6,-.05,"edge")}function H_(s,e,t,n,i,r,o,a,l){i(o(29,3.4,2.2,2.2),e.trainBody,0,1.7,.03),i(new $(29,.22,.03),e.metalGreen,0,1.05,.06),i(new $(29,.1,.03),new pe({color:14198048,roughness:.5}),0,1.25,.06),i(new $(29,.16,.035),e.dark,0,.45,.06);for(let M=-2;M<=2;M++)for(let b of[-2.4,2.4]){if(M===0)continue;let U=M*7+b,E=e.trainGlass.clone();E.side=Ht,i(new Ce(2.6,.95),E,U,1.95,.045)}for(let M of[-14,-7,7,14])i(new Ce(1.9,2.05),new pe({color:13094096,roughness:.4,metalness:.5}),M,1.08,.046),i(new Ce(.7,.9),e.trainGlass.clone(),M-.45,1.55,.052),i(new Ce(.7,.9),e.trainGlass.clone(),M+.45,1.55,.052),i(new $(.04,2.05,.02),e.metalDark,M,1.08,.056);i(new $(2.05,.16,.1),e.metalDark,0,2.12,.04),i(new $(.12,2.1,.1),e.metalDark,-1,1.05,.04),i(new $(.12,2.1,.1),e.metalDark,1,1.05,.04),i(new $(29,.3,2.5),e.trainBody,0,3.55,-1.5),i(new $(29,.7,2.2),e.metalDark,0,-.35,-1.6),i(new $(.2,3.4,3),e.trainBody,-29/2,1.7,-1.5),i(new $(.2,3.4,3),e.trainBody,29/2,1.7,-1.5);let u=td(),f=new ct({map:u,toneMapped:!1,color:2106410});n.tunnel={mat:f,speed:0,tex:u,baseColor:new De(2106410)};let p=new pe({color:13225682,roughness:.36,metalness:.55}),g=M=>{let b=new Ge,U=new k(new $(.95,2.05,.07),p);U.position.set(0,1.025,0),b.add(U);let E=new ct({map:u,toneMapped:!1,color:2106410});n.tunnel.doorMats=n.tunnel.doorMats||[],n.tunnel.doorMats.push(E);let R=new k(new Ce(.62,.95),E);R.position.set(0,1.5,.04),b.add(R);let H=R.clone();H.position.z=-.04,H.rotation.y=Math.PI,b.add(H);let X=new k(new $(.68,1.01,.02),e.metalDark);X.position.set(0,1.5,.035),b.add(X);let te=new k(new $(.06,2,.012),e.yellowLine);return te.position.set(-M*.43,1.04,.042),b.add(te),b.position.set(M*.475,0,0),s.add(b),b},y=g(-1),m=g(1);n.trainDoor={left:y,right:m,open:0,target:0,openAmount:0,setOpen(M){this.target=M}},n.doorCollider=r(-1,1,0,2.2,-.25,.08,"trainDoor");let d=3.8;i(o(d*2,2.95,1.5,1.5),e.trainFloor,0,.02,-1.5,-Math.PI/2),i(o(d*2,2.95,2,2),e.trainCeil,0,2.42,-1.5,Math.PI/2),i(new $(2.2,.1,.7),e.metalDark,0,2.36,-1.15);for(let M=0;M<6;M++)i(new $(.26,.02,.04),e.metal,-1+M*.4,2.305,-1.15);i(o(d*2-.1,2.42,2,2),e.trainPanel,0,1.21,-2.94),i(o(2.95,2.42,2,2),e.trainPanel,-3.75,1.21,-1.5,0,Math.PI/2),i(o(2.95,2.42,2,2),e.trainPanel,3.75,1.21,-1.5,0,-Math.PI/2);for(let M of[-2.25,2.25])i(new Ce(2.3,1),f,M,1.72,-2.9),i(new $(2.42,.07,.05),e.metalDark,M,1.19,-2.88),i(new $(2.42,.07,.05),e.metalDark,M,2.25,-2.88),i(new $(.07,1.06,.05),e.metalDark,M-1.19,1.72,-2.88),i(new $(.07,1.06,.05),e.metalDark,M+1.19,1.72,-2.88);i(o(d-.95,2.42,2,2),e.trainPanel,-(.95+d)/2,1.21,-.06,0,Math.PI),i(o(d-.95,2.42,2,2),e.trainPanel,(.95+d)/2,1.21,-.06,0,Math.PI),i(o(1.9,.37,1,1),e.trainPanel,0,2.235,-.06,0,Math.PI);for(let M of[-2.42,2.42])i(new Ce(1.85,1.05),f,M,1.66,-.075,0,Math.PI),i(new $(1.97,.075,.05),e.metalDark,M,1.1,-.082),i(new $(1.97,.075,.05),e.metalDark,M,2.22,-.082),i(new $(.075,1.12,.05),e.metalDark,M-.95,1.66,-.082),i(new $(.075,1.12,.05),e.metalDark,M+.95,1.66,-.082),i(new Fe(.022,.022,1.8,8),e.metal,M,1.02,-.12,0,0,Math.PI/2);i(new $(.1,2.1,.12),e.metalDark,-.98,1.05,-.05),i(new $(.1,2.1,.12),e.metalDark,.98,1.05,-.05),i(new $(2.06,.1,.12),e.metalDark,0,2.1,-.05);let x=new pe({map:t.single.poster_train,roughness:.5,emissive:1381653});i(new Ce(1.9,.44),x,-2.25,.86,-2.91),i(new Ce(1.9,.44),x,2.25,.86,-2.91),i(new Ce(1.6,.22),l(Ot(512,72,(M,b,U)=>{M.fillStyle="#e9e7df",M.fillRect(0,0,b,U),M.strokeStyle="#1f9a5c",M.lineWidth=8,M.beginPath(),M.moveTo(16,U/2),M.lineTo(b-16,U/2),M.stroke();for(let E=0;E<9;E++){let R=24+E*(b-48)/8;M.fillStyle=E===7?"#c83030":"#f4f4f0",M.beginPath(),M.arc(R,U/2,E===7?10:7,0,6.3),M.fill(),M.strokeStyle="#1a1a1a",M.lineWidth=2,M.stroke(),M.fillStyle="#222",M.font=`600 12px ${ht}`,M.textAlign="center",M.fillText(["\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uCD94\uC624","\uBBF8\uB098\uBBF8","\uC544\uC624\uBC14","\uC885\uC810"][E],R,E%2?14:U-5)}})),0,2.34,-.068,0,Math.PI);let _=(M,b,U,E,R)=>{i(a(M,.12,b,1),e.seat,U,.46,E),i(a(M,.55,.08,1),e.seat,U,.78,R),i(a(M,.4,b*.85,1),e.metalDark,U,.2,E)};_(6.6,.55,0,-2.55,-2.8),_(2.5,.55,-2.45,-.48,-.2),_(2.5,.55,2.45,-.48,-.2),i(new Ce(.34,.2),l(Ot(128,76,(M,b,U)=>{M.fillStyle="#e7e5dd",M.fillRect(0,0,b,U),M.fillStyle="#1f6fc8",M.font=`900 22px ${ht}`,M.textAlign="center",M.textBaseline="middle",M.fillText("\u512A\u5148\u5E2D",b/2,26),M.fillStyle="#333",M.font="600 14px sans-serif",M.fillText("PRIORITY SEAT",b/2,56)})),1.2,1.22,-2.8);for(let M of[-1.25,1.25,-3.2,3.2])i(new Fe(.028,.028,2.4,8),e.metal,M,1.21,-.72);i(new Fe(.025,.025,7.2,8),e.metal,0,2.22,-1.55,0,0,Math.PI/2);let T=new pe({color:14473416,roughness:.7});for(let M=0;M<10;M++){let b=-3.3+M*.73;i(new Kn(.07,.013,6,12),T,b,2.04,-1.55),i(new Fe(.008,.008,.12,5),T,b,2.13,-1.55)}let A=new pe({color:16777215,emissive:16182488,emissiveIntensity:1.9,roughness:.4});i(new $(1.7,.04,.2),A,-1.7,2.39,-1.5),i(new $(1.7,.04,.2),A,1.7,2.39,-1.5),n.lamps.push({mat:A,light:null,baseIntensity:0,baseEmissive:1.9,group:"train",name:"trainStrip"}),r(-29/2,-1,0,3.4,-.25,.1,"train"),r(1,29/2,0,3.4,-.25,.1,"train"),r(-29/2-.2,-29/2+.1,0,3.4,-3.2,.1,"train"),r(29/2-.1,29/2+.2,0,3.4,-3.2,.1,"train"),r(-4.15,-3.7,0,2.6,-3,0,"trainInner"),r(3.7,4.15,0,2.6,-3,0,"trainInner"),r(-3.4,3.4,0,.6,-2.9,-2.25,"bench"),r(-3.7,-1.2,0,.6,-.8,-.2,"bench"),r(1.2,3.7,0,.6,-.8,-.2,"bench")}function jf(s,e,t,n,i,r,o,a){let f=.16666666666666666,p=8/30,g=[],y=[];for(let x=0;x<30;x++){let _=(x+1)*f,T=8+(x+.5)*p;g.push({geo:o(7.5,_,p+.01,1.4),x:a,y:_/2,z:T}),y.push({geo:new $(7.5-.1,.03,.07),x:a,y:_+.016,z:T-p/2+.035})}Mn(s,g,e.concrete),Mn(s,y,e.yellowLine);let m=10.2;n(r(8,m,2.4,2.4),e.wallWhite,a-7.5/2,m/2,12,0,Math.PI/2),n(r(8,m,2.4,2.4),e.wallWhite,a+7.5/2,m/2,12,0,-Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a-7.5/2+.02,.65,12,0,Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a+7.5/2-.02,.65,12,0,-Math.PI/2),i(a-7.5/2-.35,a-7.5/2,0,m,8,16),i(a+7.5/2,a+7.5/2+.35,0,m,8,16);for(let x of[-1,1]){let _=n(new Fe(.032,.032,9.6,8),e.metal,a+x*3.61,4.4,12);_.rotation.x=Math.atan2(5,8)*-1;for(let T=0;T<5;T++){let A=T/4,M=8+A*8,b=A*5+.95;n(new $(.05,.9,.05),e.metalDark,a+x*(7.5/2-.1),b-.4,M)}}let d=new pe({color:16777215,emissive:16772552,emissiveIntensity:1.15,roughness:.5});for(let x of[10,14])for(let _ of[-1,1])n(new $(.1,.06,.9),d,a+_*(7.5/2-.06),(x-8)/8*5+1.5,x);t.lamps.push({mat:d,light:null,baseIntensity:0,baseEmissive:1.15,group:"stair",name:"stairStrip"})}function O_(s,e,t,n,i,r,o,a,l,c){i(o(8.8,12.9,1.4,1.4),e.restroomTile,-25.5,5+.02,36.55,-Math.PI/2);for(let[b,U,E,R]of[[-24.5,36.8,2.4,1.5],[-27,33.2,1.6,1],[-24,39.6,1.8,1.2]])i(new Ri(1,18),e.puddle,b,5+.028,U,-Math.PI/2).scale.set(E/2,R/2,1);let d=e.wallWhite;i(a(.22,3,4,1.9),d,-21.1,5+3/2,32),i(a(.22,3,6,1.9),d,-21.1,5+3/2,40),i(a(.22,.7,3,1.9),d,-21.1,8-.35,35.5),i(a(8.9,3,.22,1.9),d,-25.55,5+3/2,30.1),i(o(4,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,32,0,Math.PI/2),i(o(6,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,40,0,Math.PI/2),i(o(8.9,1.1,1.4,1.1),e.wallWainscot,-25.55,5+.55,30.24),i(o(8.9,3,2,2),e.restroomTile,-25.55,5+1.5,42.9,0,Math.PI),i(o(8.9,3,2,2),e.restroomTile,-29.9,5+1.5,36.55,0,Math.PI/2),i(o(13,3,2,2),e.restroomTile,-25.5,5+1.5,30.24,0,0),i(o(8.9,13,2,2),e.ceiling,-25.5,8,36.55,Math.PI/2),r(-21.3,-20.9,5,8,30,34,"restroom"),r(-21.3,-20.9,5,8,37,43,"restroom"),r(-21.3,-20.9,8-.7,8,34,37,"restroom"),r(-30,-21,5,8,29.99,30.22,"restroom"),i(new $(.14,2.3,.12),e.frame,-21.1,5+1.15,34),i(new $(.14,2.3,.12),e.frame,-21.1,5+1.15,37),i(new $(.14,.12,3.1),e.frame,-21.1,5+2.3,35.5),i(new Ce(2.4,.66),l(Ot(512,140,(b,U,E)=>{b.fillStyle="#0e1a2c",b.fillRect(0,0,U,E),b.fillStyle="#4aa3ff",b.fillRect(0,0,150,E),b.fillStyle="#ff7c8a",b.fillRect(U-150,0,150,E),b.fillStyle="#fff",b.font=`900 54px ${ht}`,b.textAlign="center",b.textBaseline="middle",b.fillText("WC",75,74),b.fillText("WC",U-75,74),b.font=`900 46px ${ht}`,b.fillText("\uD654\uC7A5\uC2E4 \u304A\u624B\u6D17\u3044",U/2,48),b.font=`600 28px ${ht}`,b.fillText("RESTROOM",U/2,98)})),-20.96,5+2.75,35.5,0,Math.PI/2),i(a(.75,.82,6.2,1.2),e.metal,-29.5,5+.41,36.5),i(a(.85,.07,6.4,1.2),e.ceramic,-29.5,5+.85,36.5),r(-29.95,-29.05,5,5+.95,33.3,39.7,"sink");for(let b of[34.4,36.5,38.6])i(new $(.46,.14,.52),e.ceramic,-29.45,5+.94,b),i(new $(.36,.05,.4),e.dark,-29.45,5+1.01,b),i(new Fe(.025,.025,.26,8),e.metal,-29.78,5+1.1,b),i(new $(.2,.035,.035),e.metal,-29.68,5+1.22,b);i(new $(.1,.22,.14),e.white,-29.78,5+1.42,35.45),i(new $(.18,.32,.26),new pe({color:12567236,roughness:.4,metalness:.5}),-29.7,5+1.55,37.55),i(new $(.16,.2,.36),new pe({color:13159116,roughness:.4,metalness:.5}),-29.72,5+1.45,33.1);let x=5,_=1.32,T={name:_a.name,uniforms:Ys.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader},A=new Ks(new Ce(x,_),{clipBias:.003,textureWidth:Ni?256:384,textureHeight:Ni?160:240,color:16777215,shader:T,multisample:0});A.visible=!1,A.material.uniforms.color.value.set(13949396),A.position.set(-29.83,5+1.64,36.5),A.rotation.y=Math.PI/2,s.add(A),n.mirror=A,i(new $(.08,_+.18,x+.18),e.frame,-29.88,5+1.64,36.5),i(new $(.06,.12,x+.3),e.metal,-29.82,5+1.64+_/2+.09,36.5);let M=new pe({color:16777215,emissive:14349055,emissiveIntensity:1,roughness:.5});i(new $(.07,.055,x),M,-29.75,5+2.54,36.5),n.lamps.push({mat:M,light:null,baseIntensity:0,baseEmissive:1,group:"restroom",name:"mirrorBar",flickerProne:!0}),i(new Ce(2.4,1.2),new ct({map:c(),transparent:!0,depthWrite:!1,toneMapped:!1}),-25.2,5+1.75,30.26);for(let b of[-28.6,-26.6,-24.6,-22.6])i(a(.08,2,1.5,1.2),e.shutter,b,6,42.2);i(a(6.4,2,.08,1.2),e.shutter,-25.6,6,41.45);for(let b of[-27.6,-25.6,-23.6])i(a(1,1.9,.05,1),e.shutterRust,b,5+.98,41.4,0,b===-25.6?.45:.04,0);r(-28.9,-22.3,5,7,41.4,43,"stall"),i(new Fe(.16,.13,.34,12),e.yellowLine,-22.2,5+.17,30.8),i(new Fe(.02,.02,1.3,6),e.rust,-22.1,6,30.85,0,0,.14)}function B_(s,e,t,n,i,r,o,a,l){let f=n.axis==="z"?n.c:n.dir<0?-30:30,p=n.axis==="z"?44:n.c,g=n.dir,y=8,m=(L,C,D)=>n.axis==="z"?[n.c+L,D,44+g*C]:[(n.dir<0?-30:30)+g*C,D,n.c+L];if(n.axis==="z"){i(o(4.4,y,1.6,1.6),e.concrete,n.c,5+.01,44+g*y/2,-Math.PI/2),i(o(4.4,y,1.6,1.6),e.concreteDark,n.c,8.4,44+g*y/2,Math.PI/2);for(let L of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.concrete,n.c+L,5+3.4/2,44+g*y/2,0,L<0?Math.PI/2:-Math.PI/2),i(o(y,1,1.4,1),e.wallWainscot,n.c+L*.985,5+.5,44+g*y/2,0,L<0?Math.PI/2:-Math.PI/2),r(n.c+L-.25,n.c+L+.25,5,8.4+2,Math.min(44,44+g*y),Math.max(44,44+g*y),"exitWall")}else{i(o(y,4.4,1.6,1.6),e.concrete,(n.dir<0?-30:30)+g*y/2,5+.01,n.c,-Math.PI/2),i(o(y,4.4,1.6,1.6),e.concreteDark,(n.dir<0?-30:30)+g*y/2,8.4,n.c,Math.PI/2);let L=n.dir<0?-30:30;for(let C of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.concrete,L+g*y/2,5+3.4/2,n.c+C,0,C<0?0:Math.PI),i(o(y,1,1.4,1),e.wallWainscot,L+g*y/2,5+.5,n.c+C*.985,0,C<0?0:Math.PI),r(Math.min(L,L+g*y),Math.max(L,L+g*y),5,8.4+2,n.c+C-.25,n.c+C+.25,"exitWall")}if(n.axis==="z")i(o(4,10.2-8.4,2,2),e.wallWhite,n.c,(8.4+10.2)/2,43.9,0,Math.PI);else{let L=n.dir<0?-29.9:29.9;i(o(4,10.2-8.4,2,2),e.concrete,L,(8.4+10.2)/2,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let d=22,x=5/d,_=7/d;for(let L=0;L<d;L++){let C=1+(L+.5)*_,D=5+(L+1)*x,[N,,F]=m(0,C,0);i(a(4.1,.2,_+.02,1.4),e.concrete,N,D-.1,F,0,n.axis==="x"?Math.PI/2:0);let[z,,B]=m(0,C,0);i(new $(n.axis==="z"?4:.07,.03,n.axis==="z"?.07:4),e.yellowLine,z,D+.002,B,0,0,0)}for(let L of[-2,2])if(n.axis==="z"){let C=i(new Fe(.03,.03,8.6,8),e.metal,m(L,4,7.85)[0],7.85,m(L,4,0)[2]);C.rotation.x=Math.PI/2-Math.atan2(5,7)*g}else{let C=i(new Fe(.03,.03,8.6,8),e.metal,m(L,4,7.85)[0],7.85,m(L,4,0)[2]);C.rotation.z=Math.PI/2+Math.atan2(5,7)*g}let T=new ct({color:13623538,toneMapped:!1,side:Ht});t.exitPortalMats.push(T);{let[L,,C]=m(0,4.35,0);i(new Ce(3.95,1.78),T,L,5+2.54,C,0,n.axis==="z"?Math.PI:n.dir<0?Math.PI/2:-Math.PI/2)}n.axis==="z"?r(n.c-2.2,n.c+2.2,5,8.4+2,44+g*5.2,44+g*5.6,"exitStop"):r((n.dir<0?-30:30)+g*5.2,(n.dir<0?-30:30)+g*5.6,5,8.4+2,n.c-2.2,n.c+2.2,"exitStop");let A=e.metalDark;if(n.axis==="z"){for(let L of[-1.85,1.85])i(new $(.35,3.4,.4),A,n.c+L,5+3.4/2,44);i(new $(4.05,.3,.4),A,n.c,8.4-.15,44)}else{let L=n.dir<0?-30:30;for(let C of[-1.85,1.85])i(new $(.4,3.4,.35),A,L,5+3.4/2,n.c+C);i(new $(.4,.3,4.05),A,L,8.4-.15,n.c)}{let[L,,C]=m(0,.55,0);i(new Ce(3.6,.34),new pe({map:$c(),roughness:.8}),L,5+.03,C,-Math.PI/2,n.axis==="z"?0:Math.PI/2,0)}let M=Jf(n.id,"green"),b=Jf(n.id,"red"),U=new ct({map:M,toneMapped:!1}),E=3.4,R=1.06,H=8.4+.66;if(n.axis==="z")i(new $(E+.12,R+.12,.12),e.frame,n.c,H,43.86),i(new Ce(E,R),U,n.c,H,43.78,0,Math.PI),i(new $(1.9,.34,.06),e.frame,n.c,8.4+.02,43.74);else{let L=n.dir<0?-29.86:29.86;i(new $(.12,R+.12,E+.12),e.frame,L,H,n.c),i(new Ce(E,R),U,n.dir<0?L+.08:L-.08,H,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let X=new pe({color:16777215,emissive:13172696,emissiveIntensity:1.7,roughness:.5});{let[L,,C]=m(0,1.7,0);i(new $(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),X,L,8.4-.06,C);let[D,,N]=m(0,3.1,0);i(new $(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),X,D,8.4-.06,N)}let te;return n.axis==="z"?te={minX:n.c-1.75,maxX:n.c+1.75,minZ:Math.min(44.55,44+g*1.3),maxZ:Math.max(44.55,44+g*1.3)}:te={minX:Math.min((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.4),maxX:Math.max((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.3),minZ:n.c-1.75,maxZ:n.c+1.75},{id:n.id,axis:n.axis,dir:n.dir,c:n.c,cx:n.axis==="z"?n.c:n.dir<0?-30:30,cz:n.axis==="z"?44:n.c,guard:n.guard,trigger:te,signMat:U,texGreen:M,texRed:b,lampMat:X,portalMat:T,lampBaseEmissive:1.7,hasMonster:!1,blocked:!1,discovered:!1}}var va=null;function F_(){return va||(va=Kc.map((s,e)=>{let t=nd(e);return new pe({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.5,roughness:.32,metalness:.35,color:16777215})}),va)}function z_(s,e){let t=s.single[e?"vending_red":"vending_blue"]&&s.single[e?"vending_red":"vending_blue"].image,n=document.createElement("canvas");n.width=600,n.height=420;let i=n.getContext("2d");try{if(t&&t.width)i.drawImage(t,0,t.height*.762,t.width,t.height*.238,0,0,600,420);else throw new Error("no image")}catch{i.fillStyle=e?"#a91f1a":"#1c3f9e",i.fillRect(0,0,600,420)}i.fillStyle=e?"#8f1a16":"#17337f",i.fillRect(0,358,600,62),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(0,358,600,4);let r=new Dn(n);return r.colorSpace=at,r.anisotropy=4,r.generateMipmaps=!1,r.minFilter=Ct,r}function k_(s,e,t,n,i,r,o,a,l){let c=new Ge;c.position.set(n.x,n.y,n.z),c.rotation.y=n.ry,s.add(c);let h=n.variant==="red",u=h?11542554:1851294,f=new pe({map:t.tex.metal_plate.diff,normalMap:t.tex.metal_plate.nor,roughnessMap:t.tex.metal_plate.rough,color:u,metalness:.5,roughness:.42}),p=new k(o(1.02,1.86,.66,1),f);p.position.set(0,.93,0),c.add(p);let g=new k(new $(1.06,.06,.7),e.metalDark);g.position.set(0,.03,0),c.add(g);for(let J of[-.5,.5]){let ue=new k(new $(.03,1.8,.05),new pe({color:15000798,roughness:.4,metalness:.4}));ue.position.set(J,.95,.325),c.add(ue)}let y=.86,m=1.79,d=0,x=.9,_=new pe({color:1316378,roughness:.6,metalness:.3}),T=x,A=m-y,M=new ct({color:9675956,toneMapped:!1}),b=new k(new Ce(T-.03,A-.04),M);b.position.set(0,(y+m)/2,.337),c.add(b);for(let J of[-1,1]){let ue=new k(new $(.02,A,.08),_);ue.position.set(J*(T/2),(y+m)/2,.374),c.add(ue)}let U=new k(new $(T,.02,.08),_);U.position.set(0,m,.374),c.add(U);let E=new k(new $(T,.02,.08),_);E.position.set(0,y,.374),c.add(E);let R=F_(),H=A/3,X=new Fe(.04,.04,.125,12),te=[],L=[],C=[],D=new Map;for(let J=0;J<3;J++){let ue=y+.045+J*H;L.push({geo:new $(T-.02,.016,.075),x:0,y:ue,z:.373});for(let se=0;se<6;se++){let fe=-.375+se*.15,Pe=(J*3+se*5+(h?0:3))%R.length;D.has(Pe)||D.set(Pe,[]),D.get(Pe).push({geo:X.clone(),x:fe+(J%2?.02:0),y:ue+.07,z:.377,ry:se*.7+J*1.3})}C.push({geo:new $(T-.02,.02,.012),x:0,y:ue-.005,z:.414})}Mn(c,L,new pe({color:8291724,roughness:.4,metalness:.55})),Mn(c,C,new ct({color:14411502,toneMapped:!1}));for(let[J,ue]of D)te.push(Mn(c,ue,R[J]));X.dispose();let N=new pe({color:13625074,transparent:!0,opacity:.1,roughness:.04,metalness:.4,depthWrite:!1}),F=new k(new Ce(T,A),N);F.position.set(0,(y+m)/2,.424),c.add(F);let z=new k(new Ce(.18,A*1.1),new ct({color:16777215,transparent:!0,opacity:.07,depthWrite:!1}));z.position.set(-.2,(y+m)/2,.426),z.rotation.z=-.38,c.add(z);let B=e.frame,Q=[[T+.06,.035,.09,0,m+.015,.395],[T+.06,.035,.09,0,y-.015,.395],[.035,A+.06,.09,-(T/2+.015),(y+m)/2,.395],[.035,A+.06,.09,T/2+.015,(y+m)/2,.395]];Mn(c,Q.map(([J,ue,se,fe,Pe,Ue])=>({geo:new $(J,ue,se),x:fe,y:Pe,z:Ue})),B);let re=new pe({color:16777215,emissive:h?16768208:13624575,emissiveIntensity:2,roughness:.4}),W=new k(new $(.94,.045,.07),re);W.position.set(0,1.845,.36),c.add(W);let ee=new Ai({map:a(h?"rgba(255,190,150,0.5)":"rgba(150,200,255,0.5)"),blending:fi,transparent:!0,depthWrite:!1,opacity:.42}),de=new Qi(ee);de.scale.set(2.4,2.7,1),de.position.set(0,1.1,.62),c.add(de);let Ee=new k(new $(.94,.34,.02),new pe({color:1842980,roughness:.45,metalness:.5}));Ee.position.set(0,.64,.339),c.add(Ee);{let J=[],ue=[];for(let se=0;se<2;se++)for(let fe=0;fe<8;fe++)((fe+se)%3!==0?J:ue).push({geo:new $(.052,.036,.012),x:-.36+fe*.072,y:.72-se*.07,z:.352});Mn(c,J,new ct({color:14674158,toneMapped:!1})),Mn(c,ue,new ct({color:5264988,toneMapped:!1}))}let Te=new k(new $(.14,.14,.02),new pe({color:10133670,roughness:.3,metalness:.8}));Te.position.set(.31,.62,.352),c.add(Te);let ze=new k(new $(.014,.06,.012),e.dark);ze.position.set(.31,.63,.363),c.add(ze);let ke=new k(new $(.2,.05,.015),new pe({color:3817284,roughness:.4,metalness:.5}));ke.position.set(.31,.51,.352),c.add(ke);let Le=new k(new Ce(.13,.05),new ct({map:Ot(128,48,(J,ue,se)=>{J.fillStyle="#120c04",J.fillRect(0,0,ue,se),J.fillStyle="#ffb648",J.font="700 26px monospace",J.textAlign="center",J.textBaseline="middle",J.fillText("\xA5130",ue/2,se/2+1)}),toneMapped:!1}));Le.position.set(-.31,.55,.353),c.add(Le);let Ke=z_(t,h),Y=new pe({map:Ke,emissiveMap:Ke,emissive:16777215,emissiveIntensity:.16,roughness:.5,metalness:.15}),Ut=new k(new Ce(1,.44),Y);Ut.position.set(0,.25,.336),c.add(Ut);let Ie=new k(new $(.74,.2,.06),e.dark);Ie.position.set(0,.3,.36),c.add(Ie),Mn(c,[{geo:new $(.76,.025,.16),x:0,y:.2,z:.415},{geo:new $(.03,.2,.16),x:-.375,y:.3,z:.415},{geo:new $(.03,.2,.16),x:.375,y:.3,z:.415},{geo:new $(.78,.025,.17),x:0,y:.41,z:.41}],e.metalDark);let Oe=new Ge;Oe.position.set(0,.405,.485),c.add(Oe);let Ae=new k(new Ce(.7,.17),new pe({color:1184792,roughness:.5,metalness:.3,side:Ht,transparent:!0,opacity:.92}));Ae.rotation.x=-Math.PI/2,Ae.position.z=-.08,Oe.add(Ae);let he=R[h?0:4],ne=new k(new Fe(.036,.036,.12,12),he);ne.position.set(0,.78,.4),ne.visible=!1,c.add(ne);let w=Math.abs(Math.sin(n.ry))>.5,S=w?.4:.56,G=w?.56:.4;r(n.x-S,n.x+S,n.y,n.y+1.9,n.z-G,n.z+G,"vending");let ie=Math.sin(n.ry),j=Math.cos(n.ry);return{x:n.x,z:n.z,y:n.y,ry:n.ry,frontX:n.x+ie*.74,frontZ:n.z+j*.74,frontDirX:ie,frontDirZ:j,group:c,frontMat:Y,glowMat:ee,glow:de,can:ne,topMat:re,lightPanelMat:M,flap:Oe,showcaseCans:te,cooldownUntil:0,canTimer:0,dispenseAnim:0,variant:n.variant}}function G_(s,e,t,n){t.hemi=new sa(8360877,790034,.3),s.add(t.hemi),t.ambient=new oa(3818576,.3),s.add(t.ambient);let i=(f,p=2)=>new pe({color:16777215,emissive:f,emissiveIntensity:p,roughness:.4,metalness:.1}),r=e.metalDark,o=(f,p,g,y=1.9,m="concourse",d=null,x=0,_=16773590,T=!1)=>{let A=new Ge;A.position.set(f,p,g),A.rotation.y=x,s.add(A);let M=new k(new $(y+.15,.09,.36),r);M.position.y=.03,A.add(M);let b=i(_,T?.08:2),U=new k(new $(y,.05,.28),b);U.position.y=-.035,A.add(U);for(let R of[-y/2+.15,y/2-.15]){let H=new k(new Fe(.012,.012,.28,5),r);H.position.set(R,.16,0),A.add(H)}let E=null;return d&&!T&&(E=new jn(d.color||16771268,d.intensity,d.distance||22,2),E.position.set(f,p-.35,g),s.add(E),t.gatedLights.push({light:E,zone:m})),t.lamps.push({mat:b,light:E,baseIntensity:d?d.intensity:0,baseEmissive:T?.08:2,group:m,name:`${m}@${f},${g}`,flicker:0,flickerProne:d?!!d.prone:!1}),{mat:b,light:E}};for(let f of[-26,-15.5,-5.2,5.2,15.5,26])o(f,4.82,4,2.2,"platform",f===-15.5?{intensity:17,distance:18,color:16771528,prone:!0}:f===5.2?{intensity:19,distance:19,color:16770754}:null);let a=new Set(["-24,21","24,21","0,21","-12,39","12,39"]),l=new Set(["-24,21","0,21","12,30","24,39"]);for(let f of[21,30,39])for(let p of[-24,-12,0,12,24]){let g=`${p},${f}`,y=a.has(g),m=p===-12&&f===21||p===12&&f===21||p===-12&&f===39||p===12&&f===39,d=y?{intensity:34,distance:28,color:16771270,prone:l.has(g)}:null;o(p,10.02,f,2.4,"concourse",d,0,16773590,m)}o(-25.5,7.84,36.5,1.6,"restroom",{intensity:12.5,distance:11,color:13822207,prone:!0},Math.PI/2,14676735);for(let f of[-23.75,23.75])o(f,8.9,10.6,1.8,"stair",f<0?{intensity:11,distance:13,color:16772559,prone:!0}:null,0);let c=new pe({color:14673646,emissive:13623538,emissiveIntensity:1.25,roughness:.5}),h=[[-20.2,9.2,16.3,0],[20.2,9.2,16.3,0],[-24,9.3,43.6,Math.PI],[0,9.4,43.6,Math.PI],[24,9.3,43.6,Math.PI],[-29.5,9.2,24,Math.PI/2],[29.5,9.2,34,-Math.PI/2],[-24,4.4,7.8,Math.PI],[24,4.4,7.8,Math.PI],[-14.5,4.4,7.8,Math.PI],[14.5,4.4,7.8,Math.PI]];for(let[f,p,g,y]of h){let m=n(new $(.5,.16,.14),e.metalDark,f,p,g,0,y);n(new $(.36,.07,.05),c,f+Math.sin(y)*.07,p-.02,g+Math.cos(y)*.07,0,y)}t.lamps.push({mat:c,light:null,baseIntensity:0,baseEmissive:1.25,group:"emergency",name:"emergencyLamps"}),t.emergencyLights=[];for(let[f,p,g,y,m]of[[0,8.4,27,5,24]]){let d=new jn(12571882,y,m,2);d.position.set(f,p,g),s.add(d),t.emergencyLights.push({light:d,base:y}),t.gatedLights.push({light:d,zone:"emergency"})}let u=new jn(16773592,5.5,6.5,2);u.position.set(0,2.1,-1.45),s.add(u),t.trainLight=u,t.gatedLights.push({light:u,zone:"train"})}function V_(s,e,t,n,i,r,o,a,l,c){let h=l(c.stationSignTex());n.stationSignMat=h,i(new Ce(4.4,.95),h,-7.5,3.95,4.2),i(new Ce(4.4,.95),h,7.5,3.95,4.2);for(let C of[-7.5,7.5])i(new Fe(.02,.02,1,6),e.metalDark,C-1.6,4.45,4.2),i(new Fe(.02,.02,1,6),e.metalDark,C+1.6,4.45,4.2);i(new Ce(4.2,.9),h,0,4.15,7.82,0,Math.PI),i(new Ce(4.2,.9),h,12,8.5,16.12),i(new Ce(4.2,.9),h,-16,8.5,16.12);let u=l(c.dirSignTex("\u2190 1\uBC88 \uCD9C\uAD6C \xB7 2\uBC88 \uCD9C\uAD6C \u2193","\u51FA\u53E3 1 / \u51FA\u53E3 2  |  \uC548\uC804\uAD6C\uC5ED\uC740 \uC911\uC559"));i(new Ce(4.6,.68),u,-9,9.2,30);let f=l(c.dirSignTex("3\uBC88 \uCD9C\uAD6C \u2193 \xB7 4\uBC88 \uCD9C\uAD6C \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5  |  \uD654\uC7A5\uC2E4 \u2192"));i(new Ce(4.6,.68),f,9,9.2,30);for(let C of[-9,9])i(new Fe(.018,.018,1,6),e.metalDark,C-1.8,9.75,30),i(new Fe(.018,.018,1,6),e.metalDark,C+1.8,9.75,30);let p=l(c.dirSignTex("\uB300\uD569\uC2E4 CONCOURSE \u2191  \u51FA\u53E3 1~5","\u5168\u51FA\u53E3\u306F\u4E0A\u306E\u968E"));i(new Ce(3.6,.55),p,-23.75,4.3,7.82,0,Math.PI),i(new Ce(3.6,.55),p,23.75,4.3,7.82,0,Math.PI);let g=l(c.dirSignTex("\u2190 1 \xB7 2\uBC88 \uCD9C\uAD6C      \uB300\uD569\uC2E4 CONCOURSE \u2191      3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 1 / \u51FA\u53E3 2                    STAIRS                   \u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5"));i(new Ce(4.8,.66),g,0,3,7.86,0,Math.PI);let y=C=>Ot(512,160,(D,N,F)=>{D.clearRect(0,0,N,F),D.fillStyle="rgba(216,178,32,0.92)",D.strokeStyle="rgba(216,178,32,0.92)",D.lineWidth=14,D.lineCap="square",D.font=`900 64px ${ht}`,D.textAlign="center",D.textBaseline="middle",C<0?(D.beginPath(),D.moveTo(150,80),D.lineTo(48,80),D.moveTo(86,40),D.lineTo(44,80),D.lineTo(86,120),D.stroke(),D.fillText("1 \xB7 2\uBC88 \uCD9C\uAD6C",330,82)):(D.beginPath(),D.moveTo(N-150,80),D.lineTo(N-48,80),D.moveTo(N-86,40),D.lineTo(N-44,80),D.lineTo(N-86,120),D.stroke(),D.fillText("3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C",N-330,82))}),m=i(new Ce(2.4,.75),new ct({map:y(-1),transparent:!0,depthWrite:!1,opacity:.85}),-4.2,.03,2.1,-Math.PI/2,0,0),d=i(new Ce(2.4,.75),new ct({map:y(1),transparent:!0,depthWrite:!1,opacity:.85}),4.2,.03,2.1,-Math.PI/2,0,0);m.renderOrder=2,d.renderOrder=2;let x=(C,D,N,F,z,B,Q=0,re=.26)=>{let W=t.single[C],ee=new pe({map:W,emissiveMap:W,emissive:16777215,emissiveIntensity:re,roughness:.45});i(new $(D+.14,N+.14,.07),e.frame,F,z,B,0,Q);let de=Math.sin(Q)*.048,Ee=Math.cos(Q)*.048;i(new Ce(D,N),ee,F+de,z,B+Ee,0,Q)};x("poster_platform",1.7,1,-15.5,1.72,7.86,Math.PI,.3),x("poster_lasttrain",1.5,1.05,15.5,1.72,7.86,Math.PI,.3),x("poster_train",1.6,1.15,3,1.8,7.87,Math.PI,.24),x("poster_platform",1.5,.95,-25.2,1.7,7.86,Math.PI,.3),x("poster_train",1.6,1.15,25.2,1.75,7.86,Math.PI,.3),x("poster_train",1.9,1.4,29.9,7.35,19.1,-Math.PI/2,.28),x("poster_platform",1.9,1.1,29.9,7.3,40.8,-Math.PI/2,.28);let _=(C,D,N,F,z,B,Q)=>{let re=new Ge;re.position.set(C,5,D),re.rotation.y=N,s.add(re);let W=new k(a(F,z,.08,1.6),B);W.position.set(0,z/2,0),re.add(W);let ee=new k(new $(F+.2,.34,.24),e.metalDark);ee.position.set(0,z+.17,.08),re.add(ee);for(let Ee of[-F/2-.05,F/2+.05]){let Te=new k(new $(.12,z+.2,.14),e.metalDark);Te.position.set(Ee,(z+.2)/2,.07),re.add(Te)}if(Q){let Ee=new k(new Ce(Math.min(F,2.8),Math.min(F,2.8)*.25),l(Q));Ee.position.set(0,z+.62,.106),re.add(Ee);let Te=new k(new $(Math.min(F,2.8)+.1,Math.min(F,2.8)*.25+.1,.05),e.frame);Te.position.set(0,z+.62,.075),re.add(Te)}let de=new k(new $(F,.14,.1),e.dark);de.position.set(0,.07,.02),re.add(de)};_(-23.2,43.84,Math.PI,4.6,2.9,e.shutterRust,c.shutterSignTex("\u58F2\u5E97 KIOSK","\u55B6\u696D\u7D42\u4E86 \xB7 CLOSED","#8a6a52")),_(-6.4,43.84,Math.PI,3.6,2.9,e.shutter,c.shutterSignTex("\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC","COIN LOCKERS \xB7 \u5229\u7528\u505C\u6B62","#6b8a9a")),_(6.4,43.84,Math.PI,3.6,2.9,e.shutterRust,c.shutterSignTex("\u30E9\u30FC\u30E1\u30F3 \u9752\u8449","CLOSED \xB7 \u6DF1\u591C\u55B6\u696D\u4E2D\u6B62","#a07050")),_(21.5,43.84,Math.PI,4.6,2.9,e.shutter,c.shutterSignTex("\u4E0D\u52D5\u7523 \u99C5\u524D\u6848\u5185","CLOSED \xB7 00:00 \u9589\u5E97","#6b7a84")),_(-18.2,16.12,0,2.6,2.9,e.shutterRust,c.shutterSignTex("\u5B9A\u671F\u5238\u3046\u308A\u3070","TICKETS \xB7 \u55B6\u696D\u7D42\u4E86","#8a6a52")),_(24.4,16.12,0,2.4,2.9,e.shutter,c.shutterSignTex("\u5FD8\u308C\u7269\u9810\u304B\u308A\u6240","LOST & FOUND \xB7 CLOSED","#6b8a9a"));{let C=new Ge;C.position.set(10.6,5,16.1),s.add(C);let D=new k(new $(1.1,2.2,.08),new pe({color:5067864,roughness:.5,metalness:.45}));D.position.set(0,1.1,0),C.add(D);let N=new k(new $(1.26,2.32,.05),e.frame);N.position.set(0,1.14,-.03),C.add(N);let F=new k(new Fe(.035,.035,.1,8),e.metal);F.position.set(.4,1.05,.07),F.rotation.x=Math.PI/2,C.add(F);let z=new k(new Ce(.7,.24),l(c.shutterSignTex("\uAD00\uACC4\uC790 \uC678 \uCD9C\uC785\uAE08\uC9C0","STAFF ONLY","#9aa6ae")));z.position.set(0,1.75,.05),C.add(z)}for(let C=0;C<3;C++){let D=5.35+C*1.12,N=16.42,F=new Ge;F.position.set(D,5,N),s.add(F);let z=new k(new $(1,1.78,.6),new pe({color:3949385,roughness:.45,metalness:.5}));z.position.set(0,.89,0),F.add(z);let B=new k(new Ce(.92,1.68),new pe({map:c.ticketFrontTex(C),emissiveMap:c.ticketFrontTex(C),emissive:16777215,emissiveIntensity:.55,roughness:.4}));B.position.set(0,.9,.306),F.add(B);let Q=new k(new $(.9,.05,.06),new pe({color:16777215,emissive:14216447,emissiveIntensity:1.8}));Q.position.set(0,1.82,.3),F.add(Q),r(D-.52,D+.52,5,6.8,16.1,16.74,"ticket")}{let C=new Ge;C.position.set(23.9,7.3,16.14),s.add(C);let D=new k(new $(3.4,1.75,.08),e.frame);D.position.set(0,0,0),C.add(D);let N=new k(new Ce(3.24,1.6),new pe({map:c.routeMapTex(),emissiveMap:c.routeMapTex(),emissive:16777215,emissiveIntensity:.45,roughness:.5}));N.position.set(0,0,.05),C.add(N);let F=new k(new $(2.4,.05,.1),new pe({color:16777215,emissive:16773848,emissiveIntensity:1.4}));F.position.set(0,1.02,.14),C.add(F)}{let C=new Ge;C.position.set(-22.6,2.25,7.85),C.rotation.y=Math.PI,s.add(C);let D=new k(new $(2.8,1.45,.08),e.frame);C.add(D);let N=new k(new Ce(2.66,1.32),new pe({map:c.routeMapTex(),emissive:16777215,emissiveIntensity:.35,roughness:.5}));N.material.emissiveMap=N.material.map,N.position.set(0,0,.05),C.add(N)}let T=[{x:-2,z:17.35,yaw:0},{x:28.1,z:18.6,yaw:0},{x:9.4,z:42.45,yaw:Math.PI}],A=new pe({color:12574936,transparent:!0,opacity:.16,roughness:.08,metalness:.2,side:Ht,depthWrite:!1}),M={};T.forEach((C,D)=>{let{x:N,z:F,yaw:z}=C,B=new Ge;B.position.set(N,5,F),B.rotation.y=z,s.add(B);let Q=new $(.07,2.3,.07),re=Mn(B,[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]].map(([ue,se])=>({geo:Q.clone(),x:ue,y:1.15,z:se})),e.metalDark),W=new k(new $(.96,.05,.96),new pe({color:3883078,roughness:.7,metalness:.4}));W.position.y=.03,B.add(W);let ee=new k(new $(1.06,.14,1.06),e.greenPaint);ee.position.set(0,2.36,0),B.add(ee);let de=new k(new $(1.14,.06,1.14),e.metalDark);de.position.set(0,2.46,0),B.add(de);let Ee=new k(new Ce(.86,1.9),A);Ee.rotation.y=Math.PI/2,Ee.position.set(-.44,1.25,0),B.add(Ee);let Te=Ee.clone();Te.position.x=.44,B.add(Te);let ze=new k(new $(.86,2,.05),e.greenPaint);ze.position.set(0,1.2,-.45),B.add(ze);let ke=new k(new Ce(.82,1.5),A);ke.position.set(0,1.62,.45),B.add(ke);let Le=new k(new $(.92,.07,.06),e.metalDark);Le.position.set(0,.86,.45),B.add(Le);let Ke=new k(new $(.05,.86,.05),e.metal);Ke.position.set(-.44,.44,.45),B.add(Ke);let Y=Ke.clone();Y.position.x=.44,B.add(Y);let Ut=new pe({color:10133668,roughness:.4,metalness:.6}),Ie=new k(new $(.36,.5,.16),Ut);Ie.position.set(0,1.35,-.34),B.add(Ie);let Oe=new k(new $(.08,.26,.08),e.frame);Oe.position.set(-.24,1.4,-.28),B.add(Oe);let Ae=new k(new Fe(.012,.012,.32,5),e.frame);Ae.position.set(-.24,1.2,-.3),Ae.rotation.z=.15,B.add(Ae);let he=new k(new Ce(.1,.14),new pe({color:7304312,roughness:.55,metalness:.3}));he.position.set(.02,1.28,-.255),B.add(he);let ne=new k(new $(.8,.04,.2),e.metalDark);ne.position.set(0,.98,-.32),B.add(ne);let w=new k(new $(.7,.035,.1),new pe({color:16777215,emissive:14674404,emissiveIntensity:1.5,roughness:.5}));w.position.set(0,2.24,.05),B.add(w);let S=M.t||(M.t=l(c.shutterSignTex("\u516C\u8846\u96FB\u8A71","PUBLIC TELEPHONE \xB7 2004","#7aa89a"))),G=new k(new Ce(.9,.2),S);G.position.set(0,2.05,.47),B.add(G);let ie=r(N-.52,N+.52,5,7.5,F-.52,F+.52,"payphone"),j=Math.sin(z),J=Math.cos(z);n.phoneBooths.push({id:D,x:N,z:F,yaw:z,frontX:N+j*.95,frontZ:F+J*.95,standX:N+j*.86,standZ:F+J*.86,insideX:N-j*.1,insideZ:F-J*.1,insideYaw:z+Math.PI,collider:ie})});let b=(C,D,N=0,F=e.seat)=>{let z=new Ge;z.position.set(C,0,D),z.rotation.y=N,s.add(z);let B=new k(a(2.6,.1,.46,1),F);B.position.y=.46,z.add(B);let Q=new k(a(2.6,.5,.08,1),F);Q.position.set(0,.8,-.22),z.add(Q);for(let re of[-1.05,1.05]){let W=new k(new $(.08,.44,.4),e.metalDark);W.position.set(re,.22,0),z.add(W)}};b(-4.2,7.5),b(4.2,7.5),r(-5.6,-2.8,0,.9,7.15,7.85,"bench"),r(2.8,5.6,0,.9,7.15,7.85,"bench");let U=(C,D,N,F,z)=>{let B=new Ge;B.position.set(C,D,N),B.rotation.y=F,s.add(B);let Q=new k(a(2.6,.1,.46,1),z);Q.position.y=.46,B.add(Q);let re=new k(a(2.6,.5,.08,1),z);re.position.set(0,.8,.22),B.add(re);for(let W of[-1.05,1.05]){let ee=new k(new $(.08,.44,.4),e.metalDark);ee.position.set(W,.22,0),B.add(ee)}};U(-8.4,5,16.55,0,e.seat),r(-9.75,-7.05,5,5.9,16.3,16.85,"bench"),U(8.4,5,16.55,0,e.seatRed),r(7.05,9.75,5,5.9,16.3,16.85,"bench"),U(-6.4,5,43.1,Math.PI,e.seat),r(-7.75,-5.05,5,5.9,42.8,43.4,"bench"),U(6.4,5,43.1,Math.PI,e.seatRed),r(5.05,7.75,5,5.9,42.8,43.4,"bench");for(let[C,D,N]of[[-9.3,0,7.5],[7.8,0,7.5],[-17.6,5,16.5],[12.6,5,16.5],[-20.3,5,43.2],[20.3,5,43.2]])i(new Fe(.24,.2,.78,12),e.metal,C,D+.39,N),i(new Fe(.26,.26,.06,12),e.metalDark,C,D+.8,N),i(new Fe(.19,.19,.02,12),e.dark,C,D+.84,N),r(C-.28,C+.28,D,D+.85,N-.28,N+.28,"bin");let E=new pe({map:c.wetFloorSignTex(),roughness:.6,emissive:16777215,emissiveIntensity:.12}),R=(C,D,N,F)=>{let z=new Ge;z.position.set(C,D,N),z.rotation.y=F,s.add(z);let B=new k(new Ce(.44,.66),E);B.position.set(0,.34,.1),B.rotation.x=-.2,z.add(B);let Q=new k(new Ce(.44,.66),E);Q.position.set(0,.34,-.1),Q.rotation.x=.2,Q.rotation.y=Math.PI,z.add(Q);for(let re of[-1,1]){let W=new k(new Ce(.2,.66),new pe({color:13215258,roughness:.6,side:Ht}));W.rotation.y=Math.PI/2,W.position.set(re*.21,.34,0),z.add(W)}};R(-20.2,5,35.5,Math.PI/2),R(-19.6,5,36.9,Math.PI/2),R(1.4,0,4.6,.4);let H=new pe({color:9071688,roughness:.95}),X=new pe({color:7099448,roughness:.95}),te=(C,D,N,F,z,B,Q,re)=>{i(new $(F,z,B),re,C,D+z/2,N,0,Q,0),r(C-Math.max(F,B)/2,C+Math.max(F,B)/2,D,D+z,N-Math.max(F,B)/2,N+Math.max(F,B)/2,"boxes")};te(-29,5,27.2,.8,.7,.7,.2,H),te(-28.6,5.7,27.3,.6,.5,.55,-.15,X),te(28.9,0,2,.9,.8,.7,.1,H),te(29,5,30.3,.7,.6,.7,.3,X),te(-20.4,5,31,.6,.55,.6,.5,H);{i(new $(.7,.5,.9),e.yellowLine,-20.2,5.55,38.2,0,.1,0),i(new $(.72,.06,.92),new pe({color:2763823,roughness:.6}),-20.2,5.82,38.2,0,.1,0);for(let[N,F]of[[-.28,-.36],[.28,-.36],[-.28,.36],[.28,.36]])i(new Fe(.04,.04,.05,8),e.dark,-20.2+N,5.05,38.2+F),i(new Fe(.015,.015,.9,6),e.metal,-20.2+N,5.5,38.2+F);i(new Fe(.02,.02,1.4,6),e.rust,-20.2+.1,6.45,38.2-.2,0,0,.2),r(-20.2-.45,-20.2+.45,5,6.2,38.2-.55,38.2+.55,"cart")}let L=new ct({map:c.clockTex(),transparent:!0,toneMapped:!1,side:Ht});i(new Ri(.42,32),L,0,9.35,33.5),i(new Fe(.012,.012,.8,6),e.metalDark,0,9.85,33.5),i(new Ri(.42,32),L,0,4.05,6),i(new Fe(.012,.012,.6,6),e.metalDark,0,4.55,6);for(let[C,D,N,F]of[[-19.4,.75,7.82,Math.PI],[25,5.75,16.6,0],[-20.92,5.75,40.5,Math.PI/2],[29.82,5.75,21.2,-Math.PI/2]])i(new $(.7,.9,.22),e.redPaint,C,D,N,0,F),i(new Ce(.5,.66),l(Ot(128,160,(z,B,Q)=>{z.fillStyle="#b32420",z.fillRect(0,0,B,Q),z.strokeStyle="#f2f2ec",z.lineWidth=4,z.strokeRect(6,6,B-12,Q-12),z.fillStyle="#f2f2ec",z.font=`900 26px ${ht}`,z.textAlign="center",z.fillText("\u6D88\u706B\u5668",B/2,62),z.font=`700 20px ${ht}`,z.fillText("FIRE",B/2,100)})),C+Math.sin(F)*.115,D,N+Math.cos(F)*.115,0,F);for(let[C,D,N]of[[-12,4.6,2.2],[12,4.6,6.5],[-10,9.9,26],[10,9.9,38],[0,9.9,20],[-27,9.9,34]])i(new pt(.14,10,8),e.dark,C,D,N),i(new Fe(.06,.06,.1,8),e.metalDark,C,D+.12,N);i(new Fe(.2,.18,.55,12),e.metal,-9.9,.3,7.55),r(-10.15,-9.65,0,.9,7.3,7.8,"bin")}function W_(s,e){let t=new Ge,n=new pe({color:3818317,roughness:.8,emissive:1975598,emissiveIntensity:1}),i=new pe({color:2435891,roughness:.86,emissive:1185307,emissiveIntensity:.85}),r=new pe({color:14074540,roughness:.6,emissive:4865844,emissiveIntensity:.75}),o=new pe({color:1709844,roughness:.75,emissive:789e3,emissiveIntensity:.6}),a=new ct({color:16774098,toneMapped:!1}),l=new ct({color:5929620,transparent:!0,opacity:.35,side:jt,blending:fi,depthWrite:!1});for(let H of[-.11,.11]){let X=new k(new vn(.085,.62,4,8),i);X.position.set(H,.42,0),t.add(X);let te=new k(new $(.14,.09,.28),o);te.position.set(H,.05,.04),t.add(te)}let c=new k(new vn(.21,.42,4,10),n);c.scale.set(1.08,1,.72),c.position.y=1.1,t.add(c);let h=new k(new vn(.225,.44,4,10),l);h.scale.set(1.1,1,.75),h.position.y=1.1,t.add(h);let u=new k(new Fe(.13,.17,.1,10),new pe({color:2896440,roughness:.8}));u.position.y=1.44,t.add(u);let f=new Ge;f.position.set(-.27,1.36,0);let p=new k(new vn(.062,.46,4,8),n);p.position.y=-.28,f.add(p);let g=new k(new pt(.05,8,6),r);g.position.y=-.56,f.add(g),t.add(f);let y=new Ge;y.position.set(.27,1.36,0);let m=new k(new vn(.062,.46,4,8),n);m.position.set(0,-.24,.06),m.rotation.x=.9,y.add(m);let d=new k(new vn(.05,.34,4,8),n);d.position.set(-.02,-.26,.34),d.rotation.x=1.5,y.add(d);let x=new k(new pt(.05,8,6),r);x.position.set(-.03,-.26,.54),y.add(x);let _=new k(new Fe(.028,.034,.22,10),o);_.rotation.x=Math.PI/2,_.position.set(-.03,-.24,.68),y.add(_);let T=new k(new Ri(.036,12),a);T.position.set(-.03,-.24,.795),y.add(T);let A=new Ai({map:ed("rgba(255,238,200,0.95)"),blending:fi,transparent:!0,depthWrite:!1,opacity:.85}),M=new Qi(A);M.scale.set(.55,.55,1),M.position.set(-.03,-.24,.82),y.add(M),t.add(y);let b=new Ge;b.position.y=1.6;let U=new k(new pt(.115,14,12),r);U.scale.set(.92,1.08,.96),b.add(U);let E=new k(new pt(.122,14,10,0,Math.PI*2,0,Math.PI*.58),o);E.position.y=.012,E.rotation.x=-.16,b.add(E);let R=new k(new pt(.127,14,10),l);R.scale.set(.94,1.1,.98),b.add(R),t.add(b),t.traverse(H=>{H.layers.set(1)}),t.position.set(0,0,-1.5),s.add(t),e.proxy={group:t,armL:f,armR:y,head:b,torso:c,torchGlow:M}}function X_(s){let e=[[-25,4],[-15,4],[-5,4],[5,4],[15,4],[25,4],[-23.7,6.5],[-23.7,10.5],[-23.7,14.5],[-23.7,18.2],[23.7,6.5],[23.7,10.5],[23.7,14.5],[23.7,18.2],[-15,19.5],[-8,19.5],[8,19.5],[15,19.5],[-15,26],[-8,26],[0,26.6],[8,26],[15,26],[25,26],[-17,31],[-8,31],[0,31],[8,31],[15,31],[25,31],[-17,37],[-8,37],[0,37.5],[8,37],[15,37],[25,37],[-15,41.3],[-8,41.3],[0,42.2],[8,41.3],[15,41.3],[-23,24.5],[27.2,34],[-13,41.9],[0,43],[13,41.9]],t=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[8,9],[5,10],[10,11],[11,12],[12,13],[9,14],[13,17],[14,15],[15,16],[16,17],[18,19],[19,20],[20,21],[21,22],[22,23],[24,25],[25,26],[26,27],[27,28],[28,29],[30,31],[31,32],[32,33],[33,34],[34,35],[36,37],[37,38],[38,39],[39,40],[14,18],[15,19],[16,21],[17,22],[18,24],[19,25],[20,26],[21,27],[22,28],[23,29],[24,30],[25,31],[26,32],[27,33],[28,34],[29,35],[30,36],[31,37],[32,38],[33,39],[34,40],[41,18],[42,29],[42,35],[43,36],[43,37],[44,38],[45,40],[45,39]];s.waypoints=e.map(([n,i])=>({x:n,z:i})),s.graph=e.map(()=>[]);for(let[n,i]of t)s.graph[n].push(i),s.graph[i].push(n)}function Qn(s,e,t){return t<8?t<-.1&&(e<-14.6||e>14.6)?-1.15:0:t<16?e>=-27.6&&e<=-19.9||e>=19.9&&e<=27.6?Math.max(0,Math.min(5,(t-8)/8*5)):0:5}function Ma(s,e,t,n,i,r,o){let a=e.x+t;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||a+i>c.minX&&a-i<c.maxX&&e.z+i>c.minZ&&e.z-i<c.maxZ&&(t>0?a=c.minX-i:t<0&&(a=c.maxX+i)));e.x=a;let l=e.z+n;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||e.x+i>c.minX&&e.x-i<c.maxX&&l+i>c.minZ&&l-i<c.maxZ&&(n>0?l=c.minZ-i:n<0&&(l=c.maxZ+i)));e.z=l}function Jc(s,e,t,n,i,r,o){let a=i-e,l=r-t,c=o-n,h=Math.hypot(a,c),u=Math.max(2,Math.ceil(h/.8));for(let f=1;f<u;f++){let p=f/u,g=e+a*p,y=t+l*p,m=n+c*p;for(let d of s.colliders)if(d.enabled&&!(d.tag==="edge"||d.tag==="vending"||d.tag==="bench"||d.tag==="bin"||d.tag==="counter"||d.tag==="ticket"||d.tag==="boxes"||d.tag==="cart")&&g>d.minX&&g<d.maxX&&y>d.minY&&y<d.maxY&&m>d.minZ&&m<d.maxZ)return!1}return!0}function sd(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,s),n.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Dn(e);return i.colorSpace=at,i}function rd(s){let e=s==="guardian",t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle=e?"#382327":"#a6aa9c",n.fillRect(0,0,128,128);let i=e?1337:4242,r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<300;a++){let l=r()*128,c=r()*128,h=2+r()*11,u=.05+r()*.15;n.fillStyle=e?r()<.5?`rgba(14,8,9,${u})`:r()<.55?`rgba(96,22,24,${u})`:`rgba(120,104,98,${u*.7})`:r()<.48?`rgba(74,82,72,${u})`:r()<.5?`rgba(205,200,180,${u})`:`rgba(120,84,84,${u*.8})`,n.beginPath(),n.arc(l,c,h,0,7),n.fill()}for(let a=0;a<30;a++){n.strokeStyle=e?`rgba(128,20,22,${.2+r()*.25})`:`rgba(66,84,76,${.16+r()*.2})`,n.lineWidth=.6+r()*1.4,n.beginPath();let l=r()*128,c=r()*128;n.moveTo(l,c);for(let h=0;h<5;h++)l+=(r()-.5)*30,c+=(r()-.5)*30,n.lineTo(l,c);n.stroke()}let o=new Dn(t);return o.wrapS=o.wrapT=yn,o.colorSpace=at,o}function od(s){let e=s==="guardian",t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),i=64,r=64,o=e?777:991,a=()=>(o=o*16807%2147483647,o/2147483647);if(e){let c=n.createRadialGradient(i,r,4,i,r,64);c.addColorStop(0,"#ffe7ac"),c.addColorStop(.42,"#e2a24c"),c.addColorStop(.78,"#9c3418"),c.addColorStop(1,"#330807"),n.fillStyle=c,n.fillRect(0,0,128,128),n.strokeStyle="rgba(150,8,8,0.8)",n.lineWidth=1.7;for(let h=0;h<26;h++){let u=a()*6.283,f=i+Math.cos(u)*60,p=r+Math.sin(u)*60;n.beginPath(),n.moveTo(f,p);for(let g=0;g<4;g++){let y=u+Math.PI+(a()-.5)*.8;f+=Math.cos(y)*(9+a()*8),p+=Math.sin(y)*(9+a()*8),n.lineTo(f,p)}n.stroke()}n.fillStyle="#150000",n.beginPath(),n.arc(i,r,8,0,7),n.fill(),n.fillStyle="rgba(255,255,255,0.55)",n.beginPath(),n.arc(i-3,r-3,2,0,7),n.fill()}else{let c=n.createRadialGradient(i,r,2,i,r,64);c.addColorStop(0,"#ffffff"),c.addColorStop(.5,"#e6f3e5"),c.addColorStop(.82,"#9db1a2"),c.addColorStop(1,"#46554e"),n.fillStyle=c,n.fillRect(0,0,128,128),n.strokeStyle="rgba(56,78,70,0.55)",n.lineWidth=1.2;for(let h=0;h<20;h++){let u=a()*6.283;n.beginPath(),n.moveTo(i+Math.cos(u)*60,r+Math.sin(u)*60),n.lineTo(i+Math.cos(u)*25,r+Math.sin(u)*25),n.stroke()}n.fillStyle="#040807",n.beginPath(),n.arc(i+2,r,7,0,7),n.fill()}let l=new Dn(t);return l.colorSpace=at,l}var jc=null,Qc=null,eh=null,Gr={},Vr={};function Ta(s){let e=[],t=new qe,n=new pn,i=new wi,r=new I,o=new I;for(let l of s){let c=l.geo;i.set(l.rx||0,l.ry||0,l.rz||0),n.setFromEuler(i),r.set(l.x||0,l.y||0,l.z||0),o.set(l.sx||1,l.sy||1,l.sz||1),t.compose(r,n,o),c.applyMatrix4(t),e.push(c)}let a=Fr(e,!1);for(let l of e)l.dispose();return a}function Ea({count:s,halfSpan:e,z0:t,arcDrop:n,gumY:i,dir:r,lenMin:o,lenMax:a,radMin:l,radMax:c,seed:h=1,tiltOut:u=.3}){let f=[],p=(h*7919+104729)%2147483647,g=()=>(p=p*16807%2147483647,p/2147483647);for(let y=0;y<s;y++){let d=((s===1?.5:y/(s-1))*2-1)*e+(g()-.5)*(e/s)*.7,x=d/e,_=t-n*x*x,T=o+g()*(a-o),A=l+g()*(c-l);f.push({geo:new nn(A,T,4),x:d,y:i+r*T*.42,z:_,rx:(r<0?Math.PI:0)+(g()-.5)*.3,rz:(g()-.5)*.3+x*u,ry:g()*1.6})}return Ta(f)}function Y_(s){let e=s==="guardian";jc||(jc=sd("rgba(255,70,45,0.95)")),Qc||(Qc=sd("rgba(215,255,232,0.92)")),eh||(eh=new ct({color:1582644,transparent:!0,opacity:.3,side:jt,blending:fi,depthWrite:!1})),Gr.guardian||(Gr.guardian=rd("guardian")),Gr.roamer||(Gr.roamer=rd("roamer")),Vr.guardian||(Vr.guardian=od("guardian")),Vr.roamer||(Vr.roamer=od("roamer"));let t=new pe({map:Gr[s],color:e?11576998:9146500,roughness:e?.5:.68,metalness:e?.2:.04,emissive:e?1180164:461321,emissiveIntensity:.5}),n=new pe({color:e?11774101:11709854,roughness:.56,metalness:.03,emissive:1052171,emissiveIntensity:.35}),i=new pe({color:12103320,roughness:.46,metalness:.05,emissive:1446671,emissiveIntensity:.38}),r=new pe({color:14208950,roughness:.36,metalness:.02,emissive:2104342,emissiveIntensity:.55}),o=new pe({color:197637,roughness:.55}),a=new pe({color:3802891,roughness:.45,emissive:3278090,emissiveIntensity:.9}),l=new pe({color:5902872,roughness:.5,emissive:2753543,emissiveIntensity:.5}),c=new pe({color:8133154,roughness:.32,metalness:.05,emissive:3802636,emissiveIntensity:.55}),h=new ct({map:Vr[s],toneMapped:!1}),u=(he,ne,w,S,G)=>{let ie=new k(ne,eh);return ie.position.copy(w),S&&ie.rotation.set(S[0],S[1],S[2]),G&&ie.scale.set(G[0],G[1],G[2]),ie.layers.set(0),he.add(ie),ie},f=new Ge,p=he=>{let ne=new Ge;ne.position.set(he*.125,1.02,0);let w=e?1.14:.86,S=.5,G=.48,ie=new k(new Fe(.074*w,.054*w,S,8),t);ie.position.y=-S/2,ne.add(ie);let j=new Ge;j.position.y=-S;let J=new k(new pt(.062*w,8,6),t);if(j.add(J),e){let Ue=new k(new nn(.026,.14,5),i);Ue.position.set(0,0,.075),Ue.rotation.x=Math.PI/2,j.add(Ue)}let ue=new k(new Fe(.048*w,.034*w,G,8),t);ue.position.y=-G/2,j.add(ue);let se=new Ge;se.position.y=-G;let fe=new k(new $(.095,.045,.25),o);fe.position.set(0,-.02,.07),se.add(fe);for(let Ue=-1;Ue<=1;Ue++){let oe=new k(new nn(Ue===0?.019:.016,Ue===0?.09:.07,5),i);oe.position.set(Ue*.03,-.025,.2+(Ue===0?.015:0)),oe.rotation.x=Math.PI/2,se.add(oe)}let Pe=new k(new nn(.016,.08,5),i);return Pe.position.set(0,.005,-.075),Pe.rotation.x=-Math.PI/2,se.add(Pe),j.add(se),ne.add(j),f.add(ne),{hip:ne,knee:j,ankle:se}},g=p(-1),y=p(1),m=new Ge;m.position.y=1.02,f.add(m);let d=new k(new pt(.17,10,8),t);d.scale.set(1.15,.72,.78),d.position.y=.02,m.add(d);let x=new Ge;x.position.y=.08,m.add(x);let _=new k(new Fe(e?.115:.095,e?.135:.115,.3,10),t);_.position.y=.14,_.scale.z=.7,x.add(_);let T=new vn(e?.205:.185,.3,5,12),A=new k(T,t);A.scale.set(e?1.24:1.08,1,.72),A.position.y=.44,x.add(A),u(x,new vn(e?.23:.208,.32,5,12),new I(0,.44,0),null,[e?1.24:1.08,1,.74]);let M=new k(new vn(.075,e?.5:.42,4,8),t);M.rotation.z=Math.PI/2,M.position.set(0,.64,.01),M.scale.z=.85,x.add(M);{let he=[];if(e){for(let S=0;S<4;S++)he.push({geo:new Kn(.215-S*.01,.014,5,14,Math.PI*.62),x:0,y:.55-S*.095,z:.005,rx:Math.PI/2,ry:Math.PI*.72,rz:0,sy:.72});x.add(new k(Ta(he),i));let ne=new k(new pt(1,10,8),a);ne.scale.set(.045,.16,.14),ne.position.set(-.165,.43,.02),x.add(ne);let w=new k(new Kn(.135,.014,5,12),n);w.scale.set(.32,1,.85),w.rotation.y=Math.PI/2,w.position.set(-.185,.43,.02),x.add(w)}else{for(let w=0;w<4;w++)he.push({geo:new Kn(.19-w*.011,.011,5,16,Math.PI*2),x:0,y:.56-w*.095,z:.02,rx:Math.PI/2,ry:0,rz:0,sx:1.08,sy:.74});x.add(new k(Ta(he),i));let ne=new k(new pt(1,8,6),a);ne.scale.set(.055,.09,.02),ne.position.set(.105,.4,.14),ne.rotation.y=.5,x.add(ne)}}{let he=[],ne=e?7:6;for(let w=0;w<ne;w++){let S=e?.25-w*.02:.13-w*.007,G=e?.038-w*.002:.02;he.push({geo:new nn(G,S,5),x:e?w%2?.014:-.014:.004*Math.sin(w*2.1),y:.66-w*.095,z:-.15-(e?.02+.008*Math.sin(w*1.7):.004*w),rx:-1.32-w*.05,rz:e?w%2?.2:-.16:.06})}x.add(new k(Ta(he),e?i:n))}if(e){let he=new k(new pt(.085,8,6),n);he.scale.set(1,.8,.9),he.position.set(-.34,.72,-.03),x.add(he);for(let ne=0;ne<2;ne++){let w=new k(new nn(.024,.17-ne*.04,5),i);w.position.set(-.38-ne*.035,.76+ne*.02,-.03),w.rotation.z=.75+ne*.3,x.add(w)}}else for(let he of[-1,1]){let ne=new k(new nn(.032,.17,4),n);ne.position.set(he*.16,.66,-.115),ne.rotation.set(-2.2,0,he*-.35),ne.scale.z=.5,x.add(ne)}let b=new k(new vn(.028,e?.4:.34,4,8),n);b.rotation.z=Math.PI/2,b.position.set(0,.615,.117),b.scale.z=.55,x.add(b);let U=new Ge;U.position.set(0,.665,.02),x.add(U);let E=new k(new pt(e?.082:.068,10,8),t);U.add(E);let R=new k(new Fe(e?.05:.04,e?.066:.054,.22,10),t);R.position.y=.1,R.rotation.x=.16,U.add(R),u(U,new Fe(e?.064:.052,e?.08:.066,.22,8),new I(0,.1,0),[.16,0,0]);for(let he of[-1,1]){let ne=new k(new Fe(.008,.01,.2,5),n);ne.position.set(he*.024,.1,.042),ne.rotation.x=.22,ne.rotation.z=he*.14,U.add(ne)}let H=new Ge;H.position.set(0,.2,.03),U.add(H);let X=new k(new pt(.145,16,14),t);X.scale.set(.84,1.18,.98),X.position.set(0,.095,-.015),H.add(X),u(H,new pt(.16,14,12),new I(0,.095,-.015),null,[.86,1.18,.98]);let te=new k(new $(e?.2:.185,.036,.07),t);te.position.set(0,.16,.102),te.rotation.set(.22,0,e?.06:.14),H.add(te);for(let he of[-1,1]){let ne=new k(new pt(.062,8,6),n);ne.position.set(he*.08,.032,.085),ne.scale.set(.72,.86,.46),H.add(ne)}let L=new Ge;H.add(L);let C=(he,ne,w,S,G,ie,j,J,ue,se)=>{let fe=new k(new pt(1,12,10),se||a);return fe.scale.set(he,ne,w),fe.position.set(S,G,ie),fe.rotation.set(j||0,J||0,ue||0),L.add(fe),fe};C(e?.13:.118,.064,.046,0,-.006,.088),C(.078,.038,.036,-.112,.008,.062,0,-.5,.42),C(.072,.034,.034,.11,0,.064,0,.5,-.32),C(.09,.021,.026,-.158,.062,.004,0,-.72,.98),C(.052,.016,.022,.152,.028,.012,0,.8,-.22);{let he=new k(new $(.1,.011,.014),n);he.position.set(-.148,.084,0),he.rotation.set(0,-.72,.98),H.add(he);let ne=new k(new $(.1,.011,.014),n);ne.position.set(-.164,.046,.016),ne.rotation.set(0,-.72,.9),H.add(ne);let w=new k(new $(.06,.01,.014),n);w.position.set(.146,.046,.01),w.rotation.set(0,.8,-.34),H.add(w)}C(.1,.022,.03,0,.034,.11,0,0,0,l),H.add(new k(Ea({count:e?15:17,halfSpan:e?.122:.112,z0:.158,arcDrop:.075,gumY:.012,dir:-1,lenMin:e?.046:.034,lenMax:e?.078:.058,radMin:.008,radMax:.012,seed:11,tiltOut:.35}),r)),H.add(new k(Ea({count:e?11:13,halfSpan:.098,z0:.14,arcDrop:.05,gumY:.006,dir:-1,lenMin:.026,lenMax:.044,radMin:.006,radMax:.009,seed:23,tiltOut:.25}),r));let D=e?-.062:.06,N=new k(new Kn(.045,.011,5,14),n);N.position.set(D,.108,.122),N.rotation.y=0,N.scale.set(1,1.12,.8),H.add(N);let F=new k(new pt(.04,16,12),h),z=new I(1,1.1,.82);F.scale.copy(z),F.position.set(D,.108,.106),H.add(F);let B=new k(new pt(1,10,8),o);if(e){B.scale.set(.043,.052,.024),B.position.set(.062,.105,.108),B.rotation.z=.18,H.add(B);let he=new k(new pt(.011,8,6),h);he.position.set(.06,.103,.13),H.add(he)}else{B.scale.set(.026,.06,.022),B.position.set(-.06,.104,.108),B.rotation.z=-.12,H.add(B);let he=new k(new pt(.009,8,6),h);he.position.set(-.06,.104,.13),H.add(he);for(let ne=0;ne<3;ne++){let w=new k(new $(.05,.006,.008),n);w.position.set(-.06,.076+ne*.028,.122),w.rotation.z=.18-ne*.2,H.add(w)}}let Q=[F],re=new Ai({map:e?jc:Qc,blending:fi,transparent:!0,depthWrite:!1,opacity:.55}),W=new Qi(re);W.scale.set(e?.5:.42,e?.25:.2,1),W.position.set(D,.108,.17),H.add(W);let ee=new Ge;ee.position.set(0,.012,.008),H.add(ee);let de=ee.position.y,Ee=ee.position.z;for(let he of[-1,1]){let ne=new k(new pt(.024,8,6),t);ne.position.set(he*.1,.012,.012),H.add(ne)}let Te=new k(new pt(1,12,10),e?n:t);Te.scale.set(e?.12:.108,.042,.086),Te.position.set(0,-.064,.05),ee.add(Te);let ze=new k(new pt(1,10,8),a);ze.scale.set(.094,.026,.068),ze.position.set(0,-.046,.056),ee.add(ze);let ke=new k(new nn(.042,.095,6),t);ke.rotation.x=Math.PI/2,ke.position.set(0,-.068,.132),ke.scale.set(.9,1,.62),ee.add(ke),ee.add(new k(Ea({count:e?14:16,halfSpan:e?.112:.104,z0:.152,arcDrop:.06,gumY:-.032,dir:1,lenMin:e?.04:.028,lenMax:e?.066:.048,radMin:.0075,radMax:.0115,seed:37,tiltOut:.3}),r)),ee.add(new k(Ea({count:e?10:12,halfSpan:.09,z0:.134,arcDrop:.045,gumY:-.04,dir:1,lenMin:.022,lenMax:.04,radMin:.0055,radMax:.0085,seed:41,tiltOut:.22}),r));let Le=new Ge;Le.position.set(0,-.036,.05),ee.add(Le);let Ke=[];{let he=Le,ne=0,w=[[.036,.014,.09],[.031,.012,.085],[.025,.01,.075],[.017,.008,.06]];for(let[S,G,ie]of w){let j=new Ge;j.position.z=ne,he.add(j);let J=new k(new pt(1,8,6),c);J.scale.set(S,G,ie*.62),J.position.z=ie*.5,j.add(J),Ke.push(j),he=j,ne=ie*.86}}if(e){let he=(ne,w,S,G,ie,j,J,ue)=>{let se=new k(new nn(ne,w,6),ue);return se.position.set(S,G,ie),se.rotation.set(J,0,j),H.add(se),se};he(.048,.17,-.105,.235,-.01,.5,-.1,o),he(.036,.17,-.175,.315,-.02,.95,-.15,i),he(.024,.16,-.2,.42,-.03,1.5,-.2,i),he(.044,.09,.1,.225,-.01,-.5,-.1,o),he(.02,.05,.125,.262,-.016,-.8,-.12,n)}else{for(let he=0;he<6;he++){let ne=new k(new nn(.014,.24+he%2*.1,4),o);ne.position.set(-.075+he*.03,.02-he%2*.02,-.115),ne.rotation.x=.7+he%2*.12,H.add(ne)}for(let he of[-1,1]){let ne=new k(new nn(.018,.09,5),n);ne.position.set(he*.085,.225,0),ne.rotation.z=he*-.35,H.add(ne)}}let Y=(he,ne)=>{let w=new Ge;w.position.set(he*(e?.36:.325),.615,.02),x.add(w);let S=new k(new pt(e?.1:.075,10,8),t);w.add(S);let G=(e?.46:.5)*ne,ie=new k(new Fe(e?.06:.04,e?.046:.031,G,8),t);ie.position.y=-G/2,w.add(ie);let j=new Ge;j.position.y=-G,w.add(j);let J=new k(new pt(e?.058:.04,8,6),t);if(j.add(J),e){let Xe=new k(new nn(.024,.17,5),i);Xe.position.set(0,0,-.095),Xe.rotation.x=-2.3,j.add(Xe)}let ue=(e?.52:.58)*ne,se=new k(new Fe(e?.05:.032,e?.034:.024,ue,8),t);se.position.y=-ue/2,j.add(se);let fe=new Ge;fe.position.y=-ue,j.add(fe);let Pe=new k(new pt(e?.04:.028,8,6),t);fe.add(Pe);let Ue=new k(new $(e?.086:.064,.095,.038),t);Ue.position.y=-.05,fe.add(Ue);let oe=[],ft=4;for(let Xe=0;Xe<ft;Xe++){let ut=Xe-(ft-1)/2,gt=new Ge;gt.position.set(ut*.026,-.095,.006),gt.rotation.z=ut*.14,fe.add(gt);let Je=e?.14:.16,me=new k(new Fe(.013,.01,Je,5),t);me.position.y=-Je/2,gt.add(me);let O=new Ge;O.position.y=-Je,gt.add(O);let _e=e?.13:.15,ve=new k(new Fe(.011,.007,_e,5),t);ve.position.y=-_e/2,O.add(ve);let We=e?.17:.14,Be=new k(new nn(.014,We,5),i);Be.position.y=-_e-We/2+.012,Be.rotation.x=Math.PI,O.add(Be),gt.userData.knuckle=O,oe.push(gt)}let $e=new Ge;$e.position.set(-he*.05,-.032,.015),$e.rotation.z=-he*.95,fe.add($e);let Ve=e?.14:.13,He=new k(new Fe(.013,.009,Ve,5),t);He.position.y=-Ve/2,$e.add(He);let Re=new k(new nn(.013,Ve*.85,5),i);return Re.position.y=-Ve-Ve*.35,Re.rotation.x=Math.PI,$e.add(Re),{shoulder:w,elbow:j,wrist:fe,fingers:oe,thumb:$e,side:he}},Ut=Y(-1,e?1.12:1.04),Ie=Y(1,1),Oe=e?1.18:1;return f.scale.setScalar(Oe),{group:f,hips:m,torso:x,neckG:U,head:H,jaw:ee,jawBaseY:de,jawBaseZ:Ee,eyeMat:h,eyeGlow:W,glowMat:re,eyes:Q,bigEye:F,bigEyeBase:z,legL:g,legR:y,armL:Ut,armR:Ie,tongueRoot:Le,tSegs:Ke,scale:Oe,headAim:e?{fwd:.54,y:2.28}:{fwd:.44,y:1.95}}}var Js=class{constructor(e,t,n={}){if(this.world=t,this.kind=n.kind||"roamer",this.guardian=this.kind==="guardian",this.exit=n.exit||null,this.rig=Y_(this.kind),this.mesh=this.rig.group,this.eyeMat=this.rig.eyeMat,this.eyeGlow=this.rig.eyeGlow,this.glowMat=this.rig.glowMat,e.add(this.mesh),this.time=Math.random()*100,this.search=null,this.seed=Math.random()*6.283,this.phase=Math.random()*6,this.jawCur=.08,this.armReach=0,this.scareT=0,this.twitchT=0,this.nextTwitch=1.2+Math.random()*3.5,this.dark=0,this.eyeTarget=1,this.eyeBase=this.guardian?1:.8,this.guardian)this.x=this.exit.guard.x,this.z=this.exit.guard.z,this.y=5,this.homeX=this.x,this.homeZ=this.z,this.homeYaw=this.exit.guard.yaw,this.yaw=this.homeYaw,this.state="guard",this.alerted=!1,this.lungeCd=0,this.lungeT=0,this.attackCd=0,this.exhausted=!1,this.radius=.45,this.speed=0,this.aggro=0;else{let i=n.start||t.waypoints[n.startNode||0];this.node=n.startNode||0,this.x=i.x+(Math.random()-.5)*.6,this.z=i.z+(Math.random()-.5)*.6,this.y=Qn(t,this.x,this.z),this.yaw=Math.random()*Math.PI*2,this.targetNode=t.graph[this.node][Math.floor(Math.random()*t.graph[this.node].length)]||this.node,this.prevNode=this.node,this.state="wander",this.radius=.4,this.speed=0,this.growlT=2+Math.random()*6,this.footT=0,this.detectT=0,this.lostT=0,this.stuckT=0,this.lastX=this.x,this.lastZ=this.z,this.attackCd=0,this.lungeAnim=0,this.returnNode=null}this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}_face(e,t,n,i=8){if(Math.abs(e)+Math.abs(t)<1e-4)return;let o=Math.atan2(e,t)-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,n*i)}_moveToward(e,t,n,i){let r=e-this.x,o=t-this.z,a=Math.hypot(r,o);if(a<.001)return this.speed=0,a;let l=r/a,c=o/a,h=Math.min(a,n*i),u={x:this.x,z:this.z};Ma(this.world,u,l*h,c*h,this.radius,1.8,this.y);let f=Math.hypot(u.x-this.x,u.z-this.z);return this.x=u.x,this.z=u.z,this.y=Qn(this.world,this.x,this.z),this._face(r,o,i,this.state==="chase"?10:5),this.speed=i>0?f/i:0,a}scare(){this.scareT=1,this.jawCur=.85,this._applyPose(.016)}beginSearch(e){this.search={booth:e,phase:"approach",t:0,soundT:.6},this.state="search",this.speed=2.4,this.attackCd=0,this.lostT=0}endSearch(e){this.search&&(this.search.phase="leave",this.search.t=0,this.search.success=!!e,this.speed=0,e&&(this.state="return",this.returnNode=null,this.lostT=0,this.growlT=1.5))}_updateSearch(e,t){let n=this.search;if(!n)return;let i=n.booth;if(n.t+=e,n.soundT-=e,n.phase==="approach")this._moveToward(i.standX,i.standZ,2.6,e)<.24&&(n.phase="inspect",n.t=0,this.speed=0,this._face(i.x-this.x,i.z-this.z,e,14),t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="inspect")this.speed=0,this._face(i.x-this.x,i.z-this.z,e,7),n.soundT<=0&&(n.soundT=1.8+Math.random()*1.6,t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="leave")if(this.speed=0,n.success){let o=Math.atan2(i.x-this.x,i.z-this.z)+Math.PI+Math.sin(n.t*1.4)*.5-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,e*2.2),n.t>1.3&&(this.search=null,this.state="return",this.returnNode=null,this.lostT=0)}else n.t>.45&&(this.search=null)}_applyPose(e){let t=this.rig,n=this.guardian,i=this.state==="chase"||this.state==="lunge"||this.state==="retreat",r=this.scareT>0,o=this.phase;this.time+=e;let a=this.time,l=this.seed||0,c=Math.sin(o),h=Math.cos(o),u=Math.min(1.4,this.speed/1.5),f=this.search,p=!!(f&&f.phase==="inspect"),g=!!(f&&f.phase==="leave"),y=i?n?.8:.88:n?.42:.52,m=n?.3:.62;t.legL.hip.rotation.x=c*y*u-(i?.22:.02),t.legR.hip.rotation.x=-c*y*(1-m*.55)*u-(i?.16:.07),t.legL.hip.rotation.z=-.05,t.legR.hip.rotation.z=.08,t.legL.knee.rotation.x=Math.max(0,-c)*.95*u+.08+(i?.22:0),t.legR.knee.rotation.x=Math.max(0,c)*(i?.85:.45)*u+.2+(i?.22:0),t.legL.ankle.rotation.x=-Math.max(0,c)*.32*u-(i?.05:0),t.legR.ankle.rotation.x=.26-Math.max(0,-c)*.08*u;let d=Math.abs(h)*(i?.085:.045)*u,x=Math.sin(a*1.4+l)*(n?.014:.01);t.hips.position.y=1.02+d+x-(i?n?.04:.07:n?0:.02),t.hips.rotation.z=c*(n?.05:.12)*u+(n?0:.055)+Math.sin(a*.7+l)*.025,t.hips.rotation.y=-c*.1*u,t.hips.rotation.x=i?.1:.02;let _=(n?.22:.2)+Math.sin(a*.9+l)*.04+u*.1*(n?1:.8);i&&(_+=n?.34:.44),r&&(_=.34),p&&(_=.34+Math.sin(a*1.2)*.04),t.torso.rotation.x=_,t.torso.rotation.z=(n?0:.12)+c*(n?.08:.14)*u+Math.sin(a*.6+l)*.04,t.torso.rotation.y=c*(i?.2:.12)*u,p&&(t.torso.rotation.z=Math.sin(a*.7+l)*.07,t.torso.rotation.y=Math.sin(a*.9)*.1),this.nextTwitch-=e,this.nextTwitch<=0&&(this.nextTwitch=1+Math.random()*4,this.twitchT=.14+Math.random()*.24),this.twitchT>0&&(this.twitchT-=e);let T=this.twitchT>0,A,M,b,U,E,R;if(p)A=.42+Math.sin(a*1.1)*.06,b=Math.sin(a*.9+l)*.34+(T?Math.cos(a*55)*.16:0),M=Math.sin(a*1.4+l)*.22,U=-.28+Math.sin(a*.8)*.08,R=-.3+Math.sin(a*1.6+l)*.3+(T?Math.sin(a*70)*.22:0),E=Math.sin(a*2.1+l)*.3;else if(g)A=.14,b=f&&f.success?.4:.1,M=Math.sin(a*2.4)*.5,U=0,R=f&&f.success?.35:.2,E=Math.sin(a*3.1)*.5;else if(r)A=-.12+Math.sin(a*62)*.03,b=(n?.05:-.16)+Math.sin(a*62)*.04,M=Math.sin(a*51)*.08,U=-.26+Math.sin(a*73)*.04,R=(n?.05:-.12)+Math.cos(a*67)*.07,E=Math.sin(a*88)*.1;else if(i)A=.6+Math.sin(a*9)*.06,b=(n?.12:-.22)+Math.sin(o)*.12,M=Math.sin(o*.5)*.14,U=-.58+Math.sin(a*21)*.07,R=(n?.1:-.24)+Math.sin(a*13)*.16+(T?Math.sin(a*80)*.2:0),E=Math.sin(a*17)*.12;else{let B=n?.14:.46;A=(n?.12:.3)+Math.sin(a*.8+l)*.12+(T?Math.sin(a*70)*.1:0),b=-(B+Math.sin(a*.47+l)*(n?.08:.16))+(T?Math.cos(a*60)*.18:0),M=Math.sin(a*.6+l)*(n?.25:.35),U=(n?-.06:.2)+Math.sin(a*1.1)*.06,R=(n?.05:-.5)+Math.sin(a*.43+l)*.14+(T?Math.cos(a*75)*.3:0),E=Math.sin(a*.63+l)*(n?.22:.3)+(this.alerted&&n?.22:0)}t.neckG.rotation.set(A,M,b),t.head.rotation.set(U,E,R);let H=r?1:i?.95:this.alerted&&n?.45:0;this.armReach+=(H-this.armReach)*Math.min(1,e*7);let X=this.armReach;if(p){let B=Math.sin(a*2.6+l)*.07;t.armL.shoulder.rotation.x=-1.08+B,t.armR.shoulder.rotation.x=-1.02-B,t.armL.shoulder.rotation.z=-(.36+Math.sin(a*1.7)*.08),t.armR.shoulder.rotation.z=.36-Math.sin(a*1.7)*.08,t.armL.elbow.rotation.x=-.82+Math.sin(a*1.9)*.12,t.armR.elbow.rotation.x=-.78+Math.cos(a*2.1)*.12,t.armL.elbow.rotation.z=-.16,t.armR.elbow.rotation.z=.16,t.armL.wrist.rotation.x=-.3+Math.sin(a*5.2)*.2,t.armR.wrist.rotation.x=-.3+Math.cos(a*4.7)*.2,t.armL.wrist.rotation.z=Math.sin(a*2.3)*.18,t.armR.wrist.rotation.z=Math.cos(a*2.1)*.18}else if(r){let B=Math.sin(a*55)*.07;t.armL.shoulder.rotation.x=-1.55+B,t.armR.shoulder.rotation.x=-1.45-B,t.armL.shoulder.rotation.z=-.72,t.armR.shoulder.rotation.z=.78,t.armL.elbow.rotation.x=-.5,t.armR.elbow.rotation.x=-.42,t.armL.elbow.rotation.z=-.2,t.armR.elbow.rotation.z=.22,t.armL.wrist.rotation.x=-.5,t.armR.wrist.rotation.x=-.55,t.armL.wrist.rotation.z=0,t.armR.wrist.rotation.z=0}else if(i){let B=Math.sin(o);t.armL.shoulder.rotation.x=-1.25+B*.62,t.armR.shoulder.rotation.x=-1.25-B*.62,t.armL.shoulder.rotation.z=-(.34+Math.abs(B)*.2),t.armR.shoulder.rotation.z=.34+Math.abs(B)*.2,t.armL.elbow.rotation.x=-.55-(1-B)*.2,t.armR.elbow.rotation.x=-.55-(1+B)*.2,t.armL.elbow.rotation.z=-.18,t.armR.elbow.rotation.z=.18,t.armL.wrist.rotation.x=-.45+Math.sin(a*17)*.12,t.armR.wrist.rotation.x=-.45+Math.cos(a*15)*.12,t.armL.wrist.rotation.z=0,t.armR.wrist.rotation.z=0}else{let B=Math.sin(o-.7)*.42*u,Q=Math.sin(a*1.25+l)*.05,re=(n?-.16:-.08)+Q+B*(X>.3?.25:1),W=-1.2-Math.sin(o*2)*.1;t.armL.shoulder.rotation.x=re*(1-X)+W*X,t.armR.shoulder.rotation.x=(re+Math.sin(a*.9)*.04)*(1-X)+(W-.08)*X;let ee=(n?.2:.1)+X*.3+Math.sin(a*.8+l)*.04;t.armL.shoulder.rotation.z=-(ee+.04),t.armR.shoulder.rotation.z=ee,t.armL.elbow.rotation.x=-.12-X*.55+Math.sin(o*.5)*.05,t.armR.elbow.rotation.x=-.18-X*.5+Math.sin(o*.5+1.2)*.05,t.armL.elbow.rotation.z=-.06,t.armR.elbow.rotation.z=.06,t.armL.wrist.rotation.x=-.15-X*.3+Math.sin(a*1.7)*.1,t.armR.wrist.rotation.x=-.19-X*.3+Math.cos(a*1.5)*.1,t.armL.wrist.rotation.z=Math.sin(a*1.1)*.1,t.armR.wrist.rotation.z=Math.cos(a*1.3)*.1}let te=p?-.34+Math.sin(a*4.2)*.26:r?-.72+Math.sin(a*47)*.08:i?-.42+Math.sin(a*19)*.22:n&&this.alerted?-.5+Math.sin(a*3.4)*.18:-.14+Math.sin(a*2.1)*.15,L=p?.16:r?.22:i?.12:.02;for(let[B,Q]of[[t.armL,-1],[t.armR,1]]){for(let re=0;re<B.fingers.length;re++){let W=B.fingers[re];W.rotation.x=te+Math.sin(a*3.1+re*1.7)*.09,W.rotation.z=(re-(B.fingers.length-1)/2)*L+Q*.04,W.userData.knuckle.rotation.x=te*.95-.08}B.thumb.rotation.x=te*.7}let C=.1+Math.sin(a*1.1)*.03;p&&(C=.32+Math.sin(a*2.6)*.1),g&&(C=.16),this.alerted&&n&&!i&&(C=.3+Math.sin(a*3.4)*.08),i&&(C=.62+Math.sin(a*11)*.16),this.state==="lunge"&&(C=.85+Math.sin(a*24)*.1),r&&(C=1.14+Math.sin(a*38)*.07),this.jawCur+=(C-this.jawCur)*Math.min(1,e*12),t.jaw.rotation.x=this.jawCur,t.jaw.position.y=t.jawBaseY-this.jawCur*.035,t.jaw.position.z=t.jawBaseZ+this.jawCur*.02;let D=Math.max(0,Math.min(.75,(this.jawCur-.2)*.9));t.tongueRoot.rotation.x=.75-D*.95+Math.sin(a*5.3)*.12,t.tongueRoot.rotation.y=Math.sin(a*3.1)*.25;for(let B=0;B<t.tSegs.length;B++)t.tSegs[B].rotation.x=(B===0?.1:-.16)+Math.sin(a*(4.2+B*.9)+B)*.14+D*.08;let N=(this.alerted?1:0)*(n?1:0)+(i?1:0)+(r?1:0)+(p?1:0),F=this.dark||0,z=n?.5:.42;if(this.glowMat){this.glowMat.opacity=Math.min(1,z+N*.32+F*.32+Math.sin(a*5)*.05);let B=1+F*.7+N*.35+(r?.3:0);this.eyeGlow.scale.set((n?.5:.42)*B,(n?.25:.2)*B*(1+(r?.35:0)),1)}if(this.eyeMat)if(n){let B=this.alerted||i||r?1:.55;this.eyeMat.color.setRGB(1,.72+.28*B,.66+.34*B)}else this.eyeMat.color.setRGB(.86+F*.1+N*.04,1,.9);if(t.bigEye){let B=1+(r?.18:0)+(i?.06:0)+Math.sin(a*7)*.02;t.bigEye.scale.set(t.bigEyeBase.x*B,t.bigEyeBase.y*B,t.bigEyeBase.z*B)}}_animate(e){let t=this.speed>.15,n=this.state==="chase"||this.state==="lunge";this.phase+=e*(t?(n?10.5:6.2)*Math.min(1.4,.55+this.speed*.24):1.35),this._applyPose(e)}update(e,t){let n=t.player,i=t.cb,r=n.x,o=n.y,a=n.z;this.dark=t.dark||0;let l=Math.hypot(r-this.x,a-this.z);if(this.lungeAnim=Math.max(0,this.lungeAnim-e),this.attackCd>0&&(this.attackCd-=e),this.frozen){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.scareT>0){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.search){this._updateSearch(e,t),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.guardian){let g=l<25&&Jc(this.world,this.x,7.1,this.z,r,o+1.5,a);if(this.lungeCd>0&&(this.lungeCd-=e),this.state==="guard")if(l<9.6&&g)this.alerted||(this.alerted=!0,this.eyeTarget=3,i.onBlocked(this.exit),i.onGrowl(this,!0)),this._face(r-this.x,a-this.z,e,4),l<6.4&&this.lungeCd<=0?(this.state="lunge",this.lungeT=1.25,this.lungeCd=2.6,this.lungeAnim=1,i.onGrowl(this,!1)):l>14&&(this.alerted=!1),this.speed=0;else{let y=this.homeX-this.x,m=this.homeZ-this.z;Math.hypot(y,m)>.15?this._moveToward(this.homeX,this.homeZ,2.6,e):(this.speed=0,this._face(Math.sin(this.homeYaw),Math.cos(this.homeYaw),e,3)),this.alerted&&l>14&&(this.alerted=!1)}else if(this.state==="lunge"){this.lungeT-=e;let y=this._moveToward(r,a,5.4,e);if(y<1.55&&this.attackCd<=0){let m=(r-this.x)/(y||1),d=(a-this.z)/(y||1);i.onAttack(38,m,d,"guardian",this),this.attackCd=1.5,this.lungeT=.2}(this.lungeT<=0||y<1)&&(this.state="retreat")}else this.state==="retreat"&&this._moveToward(this.homeX,this.homeZ,3.4,e)<.4&&(this.state="guard",this.eyeTarget=this.alerted?3:1);this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}let c=this.y+1.65;this.detectT-=e,this.growlT-=e,this.footT-=e,this.detectT<=0&&(this.detectT=.18,this._los=l<26?Jc(this.world,this.x,c,this.z,r,o+1.4,a):!1,this._distP=l);let h=this._distP!==void 0?this._distP:l,u=10.5+(n.sprinting?3.2:0)+(n.exhausted?1.5:0),f=h<u&&this._los;if(this.state==="wander"||this.state==="return"?(f||h<2.4)&&(this.state="chase",this.lostT=0,i.onGrowl(this,!1)):this.state==="chase"&&(f?this.lostT=0:this.lostT+=e,(h>24||this.lostT>4.5)&&(this.state="return",this.returnNode=null,this.lostT=0)),this.state==="wander"||this.state==="return"){let p;if(this.state==="return"&&this.returnNode===null){let g=0,y=1e9;for(let m=0;m<this.world.waypoints.length;m++){let d=this.world.waypoints[m];if(d.z<16&&this.y>2.5)continue;let x=(d.x-this.x)**2+(d.z-this.z)**2;x<y&&(y=x,g=m)}this.returnNode=g,this.targetNode=g}if(this.state==="wander"){if(this.targetNode===void 0||this.targetNode===null){let y=this.world.graph[this.node]||[0];this.targetNode=y[Math.floor(Math.random()*y.length)]}if(p=this.world.waypoints[this.targetNode],this._moveToward(p.x,p.z,1.55,e)<.65){this.prevNode=this.node,this.node=this.targetNode;let y=this.world.graph[this.node]||[0],m=y.filter(x=>x!==this.prevNode),d=m.length?m:y;this.targetNode=d[Math.floor(Math.random()*d.length)]}}else p=this.world.waypoints[this.returnNode],this._moveToward(p.x,p.z,2.4,e)<.8&&(this.node=this.returnNode,this.targetNode=null,this.returnNode=null,this.state="wander")}else if(this.state==="chase"){let p=this._moveToward(r,a,3.85,e);if(l<1.55&&this.attackCd<=0){let g=(r-this.x)/(l||1),y=(a-this.z)/(l||1);i.onAttack(26,g,y,"roamer",this),this.attackCd=1.6,this.lungeAnim=.6,this.speed=0}}if(this.stuckT+=e,this.stuckT>1.2){if(Math.hypot(this.x-this.lastX,this.z-this.lastZ)<.25)if(this.state==="wander"){let g=this.world.graph[this.node]||[0];this.targetNode=g[Math.floor(Math.random()*g.length)]}else this.state==="return"&&this.returnNode!==null&&(this.returnNode=null);this.lastX=this.x,this.lastZ=this.z,this.stuckT=0}this.growlT<=0&&l<20&&(this.growlT=5+Math.random()*6,i.onGrowl(this,!1)),this.footT<=0&&this.speed>.4&&(this.footT=this.state==="chase"?.32:.52,l<16&&i.onFootstep(this)),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}};var it=(s,e,t)=>Math.max(e,Math.min(t,s));var Lt=(s,e,t,n)=>s+(e-s)*Math.min(1,n*t),At=(s,e)=>s+Math.random()*(e-s),ce=s=>document.getElementById(s),q_=s=>1-Math.pow(1-it(s,0,1),3);function ud(s){s=Math.max(0,Math.floor(s));let e=Math.floor(s/60),t=s%60;return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}var Z_=3.35,$_=6.7,oh=1.5,K_=20,J_=6.3,Yr=1.65,j_=.36,Q_=1.8,sr=100,e1=19,t1=27,rr=100,uh=60,fd=10,ba=74,n1=84,i1=.46,dd=Ni?1.5:2,s1=Ni?{minShort:540,maxLong:1080,taps:3}:{minShort:720,maxLong:1560,taps:6},ss=ba;function pd(s){if(s>=1)return ba;let e=it((1-s)/(1-i1),0,1);return ba+(n1-ba)*e}var _t={BRAKE:5.25,STOP:6.45,CHIME:6.75,DOOR:7.65,UNLOCK:8.15,TIMEOUT:26},or=ce("gl");or.addEventListener("webglcontextlost",s=>{s.preventDefault()});or.addEventListener("webglcontextrestored",()=>{try{sn.traverse(s=>{let e=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let t of e)for(let n of["map","emissiveMap"]){let i=t[n];i&&i.image&&typeof i.image.getContext=="function"&&(i.needsUpdate=!0)}})}catch{}});var Dt=new Pr({canvas:or,antialias:!1,powerPreference:"high-performance",stencil:!1});Dt.setPixelRatio(Math.min(window.devicePixelRatio||1,dd));Dt.outputColorSpace=at;Dt.toneMapping=Zn;Dt.autoClear=!0;var sn=new ks;sn.background=new De(131844);sn.fog=new Xo(263690,.017);var lt=new Ft(pd(window.innerWidth/Math.max(1,window.innerHeight)),window.innerWidth/Math.max(1,window.innerHeight),.05,110);lt.rotation.order="YXZ";sn.add(lt);var rs=new Xs(16771528,30,28,Math.PI/5.6,.62,1.45);rs.position.set(.22,-.16,.05);rs.target.position.set(0,-.1,-6);lt.add(rs);lt.add(rs.target);var Pa=new jn(16770764,.55,4.5,2);Pa.position.set(0,0,.1);lt.add(Pa);var ei=new ya(Dt,s1),ad=new ma(Dt),Se=new ga;function ar(){let s=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),t=s/e;lt.aspect=t,ss=pd(t),lt.fov=ss,lt.updateProjectionMatrix();let n=Math.min(window.devicePixelRatio||1,dd);Dt.getPixelRatio()!==n&&Dt.setPixelRatio(n),ei.setSize(s,e),ei.resetHistory()}window.addEventListener("resize",ar);window.addEventListener("orientationchange",()=>{ar(),setTimeout(ar,180)});window.addEventListener("pageshow",()=>ar());ar();var Me="loading",Wn=!1,we=0,Qt=0,ah=performance.now()/1e3,ae=null,xt=[],lh=new Set,fh={},ti=!1,md=!1,Qs=[],zt={startTime:0,blockedFound:0,vendUses:0,escapeTime:0,escapeExit:0,escapeHp:100,escapeMaxHp:100},Vn={active:!1,monster:null,t:0},Cn={active:!1,exit:null,fromX:0,fromY:0,fromZ:0,yaw:0,dirX:0,dirZ:0},v={x:0,y:0,z:-1.5,vx:0,vz:0,vy:0,yaw:Math.PI,pitch:0,onGround:!0,hp:rr,maxHp:rr,stamina:sr,maxStamina:sr,exhausted:!1,buffUntil:0,sprinting:!1,bob:0,bobAmt:0,dmgFlash:0,shake:0,lastDamageT:-100,footT:0,yawVel:0,pitchVel:0,prevYaw:Math.PI,prevPitch:0,exhaustFx:0,speedCur:0,rollZ:0,fallV:0,deadT:0,winT:0,introT:0,introSway:1,deadYaw:0,deadPitch:0},le={mode:"on",nextOutage:24,flickerSeq:[],flickerIdx:0,flickerTimer:0,flickerOn:!0,offT:0,restoreT:0,restoreDur:2.6,factor:{platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},lampRestoreDelay:new Map,blackoutSmoothed:0,restoreTick:0},nt={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:0,power:0,exposure:1},Hi=0,Et=0,wa=0,is=0,er=0,Aa=0,qr={need:4,period:.82,winStart:.84},xe={active:!1,booth:null,baseYaw:0,search:null,mini:null,safeUntil:0,cooldownUntil:0,uiMode:"idle"},tr=null,en={},js={x:0,y:0},ch=!1,hh=!1,ld=.0022;window.addEventListener("keydown",s=>{if(s.code==="Space"&&s.preventDefault(),s.code==="Space"&&xe.mini&&xe.mini.active){xh();return}en[s.code]=!0,s.code==="KeyE"&&_h()});window.addEventListener("pointerdown",s=>{xe.mini&&xe.mini.active&&(s.preventDefault(),xh())},!0);window.addEventListener("keyup",s=>{en[s.code]=!1});window.addEventListener("blur",()=>{for(let s in en)en[s]=!1});document.addEventListener("pointerlockchange",()=>{hh=document.pointerLockElement===or,!ti&&Me==="playing"&&Wr(!hh)});document.addEventListener("mousemove",s=>{hh&&(Me!=="playing"&&Me!=="intro"||(v.yaw-=s.movementX*ld,v.pitch-=s.movementY*ld,v.pitch=it(v.pitch,-1.45,1.45)))});function dh(){if(!ti&&!window.__SE_NOLOCK__)try{or.requestPointerLock&&or.requestPointerLock()}catch{}}function En(s,e){Qs.push({t:we+s,fn:e})}var r1=0;function nr(s,e=3.2,t=""){let n=ce("toast-wrap");if(!n)return;let i=document.createElement("div");for(i.className="toast "+t,i.textContent=s,n.appendChild(i),r1++;n.children.length>4;)n.removeChild(n.firstChild);Qs.push({t:we+e,fn:()=>{i.classList.add("out"),setTimeout(()=>i.remove(),500)}})}function gd(s,e){let t=ce(s);t&&(t.innerHTML=e.map(([n,i])=>`<div class="row"><span>${n}</span><b>${i}</b></div>`).join(""))}function Da(){lh=new Set;for(let e of ae.exits)e.hasMonster=!1,e.blocked=!1,e.discovered=!1,e.signMat.map=e.texGreen,e.signMat.needsUpdate=!0,e.lampMat.emissive.setHex(13172696),e.lampMat.emissiveIntensity=e.lampBaseEmissive;let s=[1,2,3,4,5];for(let e=s.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}for(let e=0;e<3;e++){lh.add(s[e]);let t=fh[s[e]];t.hasMonster=!0}}function Ua(){for(let e of xt)sn.remove(e.mesh);xt=[];for(let e of ae.exits){if(!e.hasMonster)continue;let t=new Js(sn,ae,{kind:"guardian",exit:e});t.exitIndex=e.id,e.guardian=t,xt.push(t)}let s=[1,4,20,25,29];for(let e of s){let t=new Js(sn,ae,{kind:"roamer",startNode:e});xt.push(t)}}function ph(){ce("death").classList.remove("on"),ce("win").classList.remove("on"),ce("pause").classList.remove("on"),ce("title").classList.remove("on");let s=ce("exit-tracker");if(s){s.innerHTML="";for(let t=1;t<=5;t++){let n=document.createElement("span");n.className="exit-chip",n.id="exit-chip-"+t,n.textContent=t,s.appendChild(n)}}let e=ce("letterbox");e&&e.classList.remove("on")}function mh(s){Se.stopTrainRumble(),Se.stopWind(),v.hp=rr,v.maxHp=rr,v.stamina=sr,v.maxStamina=sr,v.exhausted=!1,v.buffUntil=0,v.sprinting=!1,v.vx=v.vz=v.vy=0,v.onGround=!0,v.dmgFlash=0,v.shake=0,v.lastDamageT=-100,v.exhaustFx=0,v.deadT=0,v.winT=0,v.introT=0,v.introSway=1,v.pitch=0,v.rollZ=0,s||(v.x=0,v.y=0,v.z=-1.5,v.yaw=Math.PI),lt.fov=ss,lt.updateProjectionMatrix(),Qs=[],le.mode="on",le.nextOutage=we+24,le.flickerSeq=[],le.flickerIdx=0,le.flickerTimer=0,le.flickerOn=!0,le.offT=0,le.restoreT=0,le.factor={platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},le.blackoutSmoothed=0,Hi=0,Et=0,wa=0,is=0,er=0,Aa=0,nt.chase=0,nt.heart=0,Vn={active:!1,monster:null,t:0},Cn.active=!1,zt.startTime=0,zt.blockedFound=0,zt.vendUses=0;for(let i of ae.vending)i.cooldownUntil=0,i.can.visible=!1,i.dispenseAnim=0,i.flap&&(i.flap.rotation.x=0);if(gh=null,ae.doorCollider.enabled=!0,ae.trainDoor.open=0,ae.trainDoor.target=0,ae.trainDoor.openAmount=0,ae.trainDoor.left.position.x=-.475,ae.trainDoor.right.position.x=.475,ae.tunnel){ae.tunnel.tex.offset.x=0,ae.tunnel.mat.color.setScalar(.18);for(let i of ae.tunnel.doorMats||[])i.color.setScalar(.18)}ae.mirror&&(ae.mirror.visible=!0),ce("toast-wrap").innerHTML="",xd();let e=ce("letterbox");e&&e.classList.remove("on"),ce("buff-bar").classList.remove("on"),ce("vend-bar").classList.remove("on"),ce("prompt").classList.remove("on"),xe.active&&o1(),xe.search=null,xe.mini=null,xe.safeUntil=0,xe.cooldownUntil=0,xe.uiMode="idle";let t=ce("hide-ui");t&&(t.classList.remove("on"),t.classList.remove("rhythm-on")),document.body.classList.remove("hiding");let n=ce("stamina-box");n&&(n.classList.add("is-full"),n.classList.remove("exhausted"))}function o1(){xe.active=!1,xe.booth=null,xe.mini=null,xe.search=null,document.body.classList.remove("hiding");let s=ce("hide-ui");s&&(s.classList.remove("on"),s.classList.remove("rhythm-on"));let e=ce("btn-use");e&&(e.textContent="\uC0AC\uC6A9",e.classList.remove("ready"))}function a1(){Me="title",ce("loading").classList.remove("on"),ce("title").classList.add("on"),ce("hud").classList.remove("on"),ce("touch-ui").classList.remove("on"),ae.mirror&&(ae.mirror.visible=!0),ei.resetHistory()}function yd(){Se.unlock(),Se.uiBeep(660,.1),ph(),mh(!1),Da(),Ua(),Me="intro",v.introT=0,is=1,ce("title").classList.remove("on"),ce("hud").classList.add("on"),ti&&ce("touch-ui").classList.add("on"),dh();let s=ce("letterbox");s&&s.classList.add("on"),Se.play("train_arrive",{volume:.55}),(window.__SE_DBG__||{}).noAudio||Se.startTrainRumble(),ae.trainLight&&(ae.trainLight.intensity=3.4),Sa("2004.08.17  00:17 \u2014 \uC544\uC624\uBC14\uD589 \uB9C9\uCC28","\uC5B4\uB450\uC6B4 \uD130\uB110\uC744 \uB2EC\uB9AC\uACE0 \uC788\uB2E4. \uAC1D\uCC28\uAC00 \uB35C\uCEF9\uAC70\uB9B0\uB2E4...",2.7),En(2.9,()=>Sa("\xAB\uB2E4\uC74C \uC5ED\uC740 \uC544\uC624\uBC14\uC5ED. \uC544\uC624\uBC14\uC5ED \uC885\uCC29\uC5ED\uC785\uB2C8\uB2E4.\xBB","\uC18D\uB3C4\uAC00 \uC904\uC5B4\uB4E4\uBA70 \uBC14\uAE65 \uBD88\uBE5B\uC774 \uB290\uB824\uC9C4\uB2E4...",2.4)),En(_t.BRAKE,()=>Se.play("brake",{volume:.6})),En(_t.STOP,()=>{Se.stopTrainRumble(),Se.play("chime",{volume:.8}),Sa("\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5 \u2014 00:17 AM","\uCD5C\uC885 \uC5F4\uCC28\uAC00 \uB9C9 \uB3C4\uCC29\uD588\uB2E4. \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uC788\uB2E4...",1.9)}),En(_t.DOOR,()=>{ae.trainDoor.setOpen(1),ae.doorCollider.enabled=!1,Se.play("train_door",{volume:.95}),Et=.22,s&&s.classList.remove("on"),Sa("\uBB38\uC774 \uC5F4\uB838\uB2E4 \u2014 \uC2B9\uAC15\uC7A5\uC73C\uB85C \uB0B4\uB824\uAC00\uB77C","\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C",4.2)})}function Sa(s,e,t){let n=ce("intro-main"),i=ce("intro-sub"),r=ce("intro-text");n&&(n.textContent=s,i.textContent=e||"",r.classList.add("on"),En(t||3,()=>{r.classList.contains("on")&&r.classList.remove("on")}))}function xd(){let s=ce("intro-text");s&&s.classList.remove("on")}function l1(){if(Se.unlock(),ph(),mh(!1),Da(),Ua(),Me="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,ae.doorCollider.enabled=!1,ae.trainDoor.open=1,ae.trainDoor.target=1,ae.trainDoor.openAmount=1,ae.trainDoor.left.position.x=-.475-.95,ae.trainDoor.right.position.x=.475+.95,is=0,ae.tunnel){ae.tunnel.mat.color.setScalar(.18);for(let s of ae.tunnel.doorMats||[])s.color.setScalar(.18)}ce("title").classList.remove("on"),ce("hud").classList.add("on"),ti&&ce("touch-ui").classList.add("on")}function Ra(){if(Se.unlock(),ph(),mh(!1),Da(),Ua(),Me="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,ae.doorCollider.enabled=!1,ae.trainDoor.open=1,ae.trainDoor.target=1,ae.trainDoor.openAmount=1,ae.trainDoor.left.position.x=-.475-.95,ae.trainDoor.right.position.x=.475+.95,ae.tunnel){ae.tunnel.mat.color.setScalar(.18);for(let s of ae.tunnel.doorMats||[])s.color.setScalar(.18)}is=.8,zt.startTime=we,ce("hud").classList.add("on"),ti&&ce("touch-ui").classList.add("on"),dh(),bd("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),nr("\uB2E4\uC2DC \uB3C4\uC804 \u2014 \uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544\uB77C",4)}function Wr(s){if(Me!=="playing"&&Me!=="intro"){Wn=!1;return}Wn=s,ce("pause").classList.toggle("on",s)}function _d(s,e){if(Me!=="playing"&&Me!=="intro")return;Me="dead",v.deadT=0,ce("hud").classList.remove("on"),Et=.6,v.dmgFlash=1,Se.play("jumpscare",{volume:1}),Se.play("power_down",{volume:.55});try{document.exitPointerLock&&document.exitPointerLock()}catch{}let t=we-(zt.startTime||we);if(gd("stats-death",[["\uC0DD\uC874 \uC2DC\uAC04",ud(t)],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${zt.blockedFound}\uACF3`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${zt.vendUses}\uD68C`]]),Vn={active:!1,monster:null,t:0},e&&e.mesh){let n=v.x-e.x,i=v.z-e.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r,l=1.22*(e.guardian?1.16:1);e.x=v.x-o*l,e.z=v.z-a*l,e.y=v.y,e.yaw=Math.atan2(o,a),e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.yaw;let c=e.rig&&e.rig.headAim||{fwd:e.guardian?.56:.42,y:e.guardian?2.2:1.86},h=c.fwd,u=e.y+c.y,f=e.x+o*h,p=e.z+a*h,g=f-v.x,y=p-v.z,m=Math.hypot(g,y)||.3;v.deadYaw=Math.atan2(-g,-y),v.deadPitch=Math.atan2(u-(v.y+Yr),m),e.scare(),Vn={active:!0,monster:e,t:0}}else v.deadYaw=v.yaw,v.deadPitch=v.pitch;ce("death").classList.remove("on")}function c1(s){v.deadT+=s;let e=Vn;if(e.active&&e.monster){e.t+=s;let o=e.monster,a=it(e.t/.5,0,1),l=v.x-o.x,c=v.z-o.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;if(e.t<1.05){o.x+=u*s*.35,o.z+=f*s*.35,o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(u,f);let p=o.rig&&o.rig.headAim||{fwd:o.guardian?.56:.42,y:o.guardian?2.2:1.86},g=p.fwd,y=o.y+p.y,m=o.x+u*g,d=o.z+f*g,x=m-v.x,_=d-v.z,T=Math.hypot(x,_)||.3;v.deadYaw=Math.atan2(-x,-_),v.deadPitch=Math.atan2(y-(v.y+Yr),T),o.yaw=Math.atan2(-x,-_),o.update(s,{player:{x:v.x,y:v.y,z:v.z},cb:{}}),o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(u,f),Et=Math.max(Et,.55+.35*Math.sin(e.t*31)),v.dmgFlash=Math.max(v.dmgFlash,e.t<.14?1:.25+.2*Math.sin(e.t*27))}else o.mesh.visible=!1}let t=v.y+Yr-Math.min(1.25,Math.max(0,v.deadT-1)*1.9),n=0,i=0,r=0;if(Vn.active&&Vn.t<1.1){let o=1-Math.max(0,Vn.t-.7)/.4;n=(Math.random()-.5)*.16*o,i=(Math.random()-.5)*.14*o,r=(Math.random()-.5)*.12*o;let a=it(Vn.t*7,0,1);lt.fov=ss-16*a}else lt.fov=ss;lt.updateProjectionMatrix(),lt.position.set(v.x+n,t+i,v.z),lt.rotation.set(v.deadPitch,v.deadYaw+(Vn.active&&Vn.t<1.1?(Math.random()-.5)*.08:0),r),v.deadT>1.55&&!ce("death").classList.contains("on")&&ce("death").classList.add("on")}function vd(s){if(Me!=="playing")return;Me="win",v.winT=0,ce("hud").classList.remove("on"),Et=.25;try{document.exitPointerLock&&document.exitPointerLock()}catch{}let e=fh[s];zt.escapeTime=we-(zt.startTime||we),zt.escapeExit=s,zt.escapeHp=Math.ceil(v.hp),zt.escapeMaxHp=Math.round(v.maxHp);let t=e.cx+(e.axis==="x"?e.dir*1:0),n=e.cz+(e.axis==="z"?e.dir*1:0);Cn={active:!0,exit:e,fromX:t,fromY:5,fromZ:n,yaw:v.yaw,dirX:e.axis==="x"?e.dir:0,dirZ:e.axis==="z"?e.dir:0},Se.play("chime",{volume:.85}),Se.play("metal_creak",{volume:.22,rate:1.45}),Se.startWind(),v.yaw=Math.atan2(-Cn.dirX,-Cn.dirZ),Cn.yaw=v.yaw,v.pitch=.1,gd("stats-win",[["\uD0C8\uCD9C \uC2DC\uAC04",ud(zt.escapeTime)],["\uD0C8\uCD9C\uD55C \uCD9C\uAD6C",`${s}\uBC88 \uCD9C\uAD6C`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${zt.vendUses}\uD68C`],["\uB0A8\uC740 \uCCB4\uB825",`${zt.escapeHp} / ${zt.escapeMaxHp}`],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${zt.blockedFound}\uACF3`]]),ce("win").classList.remove("on")}function h1(s){v.winT+=s;let e=v.winT,t=Cn.exit;if(Cn.active&&t){let n=q_(it(e/2.1,0,1)),i=1.55*n,r=Math.min(5,i/7*5),o=Cn.fromX+Cn.dirX*i,a=Cn.fromZ+Cn.dirZ*i,l=Math.sin(e*13.5)*.035*(1-.5*n);lt.position.set(o,5+Yr+r+l,a),lt.rotation.set(.06+.3*n+Math.sin(e*2.2)*.025,Cn.yaw,Math.sin(e*7.5)*.018*(1-n)),lt.fov=ss+9*n,lt.updateProjectionMatrix(),e<2.1&&Math.floor((e-s)/.3)!==Math.floor(e/.3)&&Se.play("footsteps",{volume:.42,rate:At(.88,1.04)}),e>1.3&&Math.floor((e-s)*3.5)!==Math.floor(e*3.5)&&Se.play("chime",{volume:.14,rate:1.5})}e>2.35&&!ce("win").classList.contains("on")&&ce("win").classList.add("on")}function Md(){if(le.mode!=="on")return;le.mode="flicker";let s=[],e=0,t=0;for(;e<1.5&&t++<30;){let n=At(.035,.13)+(s.length>4?.02:.05),i=At(.045,.16)+(s.length>8?.08:0);s.push({on:!0,d:n},{on:!1,d:i}),e+=n+i}le.flickerSeq=s,le.flickerIdx=0,le.flickerTimer=s[0].d,le.flickerOn=!0,Se.play("flicker_on",{volume:.55}),Se.play("flicker",{volume:.8})}function cd(s){let e=le.factor;if(Me==="playing"||Me==="intro"){if(le.mode==="on")Me==="playing"&&we>le.nextOutage&&Md();else if(le.mode==="flicker"){if(le.flickerTimer-=s,le.flickerTimer<=0)if(le.flickerIdx++,le.flickerIdx>=le.flickerSeq.length)le.mode="off",le.offT=At(8.5,13.5),le.flickerOn=!1,Se.play("power_cut",{volume:1}),Se.play("power_down",{volume:.65}),Et=.4,er=Math.max(er,.35);else{let i=le.flickerSeq[le.flickerIdx];le.flickerOn=i.on,le.flickerTimer=i.d,i.on?Se.play("switch_click",{volume:At(.32,.52),rate:At(.86,1.15)}):Se.play("flicker",{volume:At(.42,.78),rate:At(.9,1.3)}),Et=Math.max(Et,.08)}}else if(le.mode==="off"){if(le.offT-=s,le.offT<=0){le.mode="restore",le.restoreT=0,le.restoreDur=2.7,le.restoreTick=0,le.lampRestoreDelay=new Map;for(let i of ae.lamps)le.lampRestoreDelay.set(i,At(0,1.9));Se.play("flicker_on",{volume:.7})}}else if(le.mode==="restore"){if(le.restoreT+=s,le.restoreTick-=s,le.restoreTick<=0){le.restoreTick=.16;let i=0;for(let r of ae.lamps){let o=le.lampRestoreDelay.get(r)??.5;le.restoreT>=o&&le.restoreT<o+.18&&i++}i>0&&Math.random()<.8&&Se.play("switch_click",{volume:.28,rate:At(.9,1.1)})}le.restoreT>le.restoreDur&&(le.mode="on",le.nextOutage=we+At(20,36))}}if(le.mode==="off")e.platform=e.concourse=e.restroom=e.stair=e.booth=0;else if(le.mode==="flicker"){let i=le.flickerOn?1:.012;e.platform=e.concourse=e.restroom=e.stair=e.booth=i}else le.mode==="restore"?e.platform=e.concourse=e.restroom=e.stair=e.booth=0:e.platform=e.concourse=e.restroom=e.stair=e.booth=1;e.train=1,e.emergency=1;for(let i of ae.lamps){let r;if(i.group==="emergency")r=le.mode==="flicker"?le.flickerOn?1:.35:1;else if(i.group==="train")r=1;else if(le.mode==="restore"){let o=le.lampRestoreDelay.get(i)??.5;le.restoreT<o?r=0:r=Math.sin(we*83+o*31)>.15||le.restoreT>o+.55?1:.08}else le.mode==="flicker"?(r=le.flickerOn?1:.012,r>.5&&Math.random()<.05&&(r*=.35),le.flickerOn&&Math.sin(we*47+i.name.length*2.3)<-.86&&(r=.25)):r=e[i.group]??1;i.localFlicker>0?(i.localFlicker-=s,Math.random()>.55&&(r*=.15)):le.mode==="on"&&i.flickerProne&&Math.random()<s*.32&&(i.localFlicker=At(.15,.5),Se.play3d("switch_click",{x:0,y:0,z:0},{volume:.16,range:18})),i.light&&(i.light.intensity=i.baseIntensity*r),i.mat.emissiveIntensity=Math.max(.03,i.baseEmissive*r)}for(let i of ae.exits)i.blocked?(i.lampMat.emissive.setHex(16726560),i.lampMat.emissiveIntensity=1.6+(le.mode==="off"?-.4:0),i.portalMat&&i.portalMat.color.setHex(8003864)):(i.lampMat.emissiveIntensity=i.lampBaseEmissive*Math.max(.08,e.concourse),i.portalMat&&i.portalMat.color.setHex(13623538));let t=le.mode==="off"?1:le.mode==="flicker"?.55:le.mode==="restore"?Math.max(0,.6-le.restoreT*.35):0;le.blackoutSmoothed=Lt(le.blackoutSmoothed,t,8,s);let n=le.blackoutSmoothed;for(let i of ae.emergencyLights||[]){let r=.3+n*1;le.mode==="flicker"&&(r*=le.flickerOn?1:.45),i.light.intensity=i.base*r}rs.intensity=(30+n*20)*(Me==="dead"?.45:Me==="intro"||Me==="title"?.55:1),Pa.intensity=.6+n*.3,rs.visible=!xe.active,Pa.visible=!0}function Ca(s,e,t,n){if(!ae||!ae.gatedLights)return;let i=n==="playing"||n==="dead",r=n==="title"||n==="intro";for(let o of ae.gatedLights){let a=!0;switch(o.zone){case"platform":a=r||i&&t<14;break;case"concourse":a=i&&t>11;break;case"restroom":a=i&&s<-18&&t>27;break;case"stair":a=r||i&&t<17;break;case"emergency":a=le.blackoutSmoothed>.15&&i;break;case"train":a=r;break;default:a=!0}o.light.visible=a}}function u1(){Ca(v.x,v.y,v.z,Me)}function f1(s){if(Me!=="intro")return;let e=v.introT,t;if(e<_t.BRAKE)t=27;else if(e<_t.STOP){let r=1-(e-_t.BRAKE)/(_t.STOP-_t.BRAKE);t=27*r*r}else t=0;let n=ae.tunnel,i=window.__SE_DBG__||{};if(i.noAudio||Se.setTrainSpeed(t/27),n&&!i.noScroll&&(n.tex.offset.x=(n.tex.offset.x+t*s*.052)%1),n&&!i.noColor){let r=e<_t.STOP?.72+.28*Math.min(1,t/27):.17;n.bright=Lt(n.bright===void 0?r:n.bright,r,4,s),n.mat.color.setScalar(n.bright);for(let o of n.doorMats||[])o.color.setScalar(n.bright)}if(!i.noLamp)for(let r of ae.lamps){if(r.group!=="train")continue;let o=1;e<_t.STOP?(o=.78+.22*Math.sin(we*31)*Math.sin(we*7.3),Math.random()<s*2.4&&(o=.18),e>_t.BRAKE+.3&&e<_t.STOP&&(o*=Math.random()>.45?1:.28)):e<_t.DOOR+.8&&(o=.9+.1*Math.sin(we*9)),r.mat.emissiveIntensity=r.baseEmissive*Math.max(.1,o),ae.trainLight&&(ae.trainLight.intensity=(Me==="intro"?3.3:2.8)*(.6+.4*o))}}var ir=null,gh=null;function d1(s){let e=le.mode==="off"||le.mode==="flicker"&&!le.flickerOn||le.mode==="restore"&&le.restoreT<1;for(let l of ae.vending){let c=we<v.buffUntil;if(l.showcaseLight&&(l.showcaseLight.intensity=(e?.9:2.3)+Math.sin(we*2.1+l.x)*.16+(c?.35*Math.sin(we*7):0)),l.lightPanelMat&&l.lightPanelMat.color.setScalar(e?.28:.66),l.topMat&&(l.topMat.emissiveIntensity=(e?.9:2)+(c?.4*Math.sin(we*9):0)),l.glowMat&&(l.glowMat.opacity=(e?.26:.4)+(c?.14*Math.sin(we*7):0)+Math.sin(we*2.3+l.x)*.04),l.frontMat&&(l.frontMat.emissiveIntensity=e?.05:.16),l.dispenseAnim>0){l.dispenseAnim=Math.max(0,l.dispenseAnim-s);let h=2.7-l.dispenseAnim;if(h>=.38)if(l.can.visible=!0,h<.8){let u=(h-.38)/.42;l.can.position.set(0,.8-.52*u*u,.4),l.can.rotation.set(u*.25,0,Math.sin(h*42)*.07)}else if(h<1.08){let u=(h-.8)/.28;l.can.position.set(0,.285+Math.sin(u*Math.PI)*.048,.425),l.can.rotation.set(.15*Math.sin(u*Math.PI)*(1-u),0,.2*(1-u))}else l.can.position.set(0,.285,.435),l.can.rotation.set(0,0,.16);if(l.flap){let u=it(1-Math.abs(h-.62)/.36,0,1);l.flap.rotation.x=u*1.15}l.dispenseAnim<=0&&(l.can.visible=!1,l.flap&&(l.flap.rotation.x=0))}else l.flap&&l.flap.rotation.x!==0&&(l.flap.rotation.x=0)}ir=null,tr=null;let t=ce("prompt"),n=ce("btn-use");if(Me!=="playing"||!v.onGround){t.classList.remove("on"),n&&n.classList.remove("ready"),th();return}if(xe.active){lr(),th();return}let i=-Math.sin(v.yaw),r=-Math.cos(v.yaw),o=null,a=2.7;for(let l of ae.vending){if(Math.abs(v.y-l.y)>1.2)continue;let c=l.frontX-v.x,h=l.frontZ-v.z,u=Math.hypot(c,h);u<a&&(c/(u||1)*i+h/(u||1)*r>.2||u<1.15)&&(o=l,a=u)}if(ir=o,!o){let l=null,c=1.7;if(we>=xe.cooldownUntil)for(let h of ae.phoneBooths){if(Math.abs(v.y-5)>1.2)continue;let u=h.frontX-v.x,f=h.frontZ-v.z,p=Math.hypot(u,f);p<c&&(u/(p||1)*i+f/(p||1)*r>-.1||p<1)&&(l=h,c=p)}tr=l}if(o){let l=o.cooldownUntil-we;t.classList.add("on"),l>0?(t.innerHTML=`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804 \uC911 \xB7 <b>${Math.ceil(l)}\uCD08</b><span class="cdwrap"><i style="width:${it(l/uh*100,0,100)}%"></i></span>`,t.classList.remove("ready")):(t.innerHTML=`<kbd>E</kbd> \uC790\uD310\uAE30\uC5D0\uC11C \uC74C\uB8CC \uBF51\uAE30 <span class="hint">${o.variant==="red"?"\u3064\u3081\u305F\u301C\u3044":"DRINK"} \xB7 \xA5130</span>`,t.classList.add("ready")),n&&n.classList.toggle("ready",l<=0)}else tr?(t.innerHTML='<kbd>E</kbd> \uACF5\uC911\uC804\uD654 \uBD80\uC2A4\uC5D0 \uC228\uAE30 <span class="hint">HIDE \xB7 \u516C\u8846\u96FB\u8A71</span>',t.classList.add("on","ready"),n&&n.classList.add("ready")):(t.classList.remove("on"),n&&n.classList.remove("ready"));th()}function lr(){let s=ce("prompt"),e=ce("btn-use");s&&(xe.mini&&xe.mini.active?(s.classList.remove("on"),e&&(e.textContent="\uC228 \uCC38\uAE30",e.classList.add("ready"))):xe.search?(s.innerHTML='\uC228\uC744 \uC8FD\uC5EC\uB77C\u2026 <span class="hint">\uADF8\uAC00 \uAC00\uAE4C\uC774 \uC628\uB2E4</span>',s.classList.add("on"),s.classList.remove("ready"),e&&(e.textContent="\uC0AC\uC6A9",e.classList.remove("ready"))):(s.innerHTML='<kbd>E</kbd> \uBD80\uC2A4\uC5D0\uC11C \uB098\uC624\uAE30 <span class="hint">LEAVE</span>',s.classList.add("on","ready"),e&&(e.textContent="\uB098\uC624\uAE30",e.classList.add("ready"))))}function p1(s){xe.active=!0,xe.booth=s,xe.baseYaw=s.insideYaw,xe.search=null,xe.mini=null,xe.uiMode="hidden",v.x=s.insideX,v.z=s.insideZ,v.y=5,v.yaw=xe.baseYaw,v.pitch=0,v.vx=v.vz=v.vy=0,v.onGround=!0,v.sprinting=!1;let e=null,t=99;for(let r of xt){if(r.guardian)continue;let o=Math.hypot(r.x-s.x,r.z-s.z),a=(r.state==="chase"||r.state==="search")&&o<22,l=o<8.5&&Math.abs((r.y||5)-5)<2.5;(a||l)&&o<t&&(t=o,e=r)}e?(xe.search={monster:e,started:!1},e.beginSearch(s),Se.play("monster_growl",{volume:.9,rate:.82})):xe.safeUntil=we+5,Se.play("booth_door",{volume:.85,rate:1}),Et=Math.max(Et,.16),document.body.classList.add("hiding");let n=ce("hide-ui");n&&(n.classList.add("on"),n.classList.remove("rhythm-on"));let i=ce("btn-use");i&&(i.textContent="\uB098\uC624\uAE30"),lr()}function m1(){if(!xe.active)return;let s=xe.booth;xe.active=!1,xe.booth=null,xe.mini=null,xe.search=null,xe.cooldownUntil=we+1.2;let e=Math.sin(s.yaw),t=Math.cos(s.yaw);v.x=s.frontX+e*.28,v.z=s.frontZ+t*.28,v.y=5,v.yaw=s.yaw+Math.PI,v.pitch=0,document.body.classList.remove("hiding");let n=ce("hide-ui");n&&(n.classList.remove("on"),n.classList.remove("rhythm-on"));let i=ce("btn-use");i&&(i.textContent="\uC0AC\uC6A9"),Se.play("booth_door",{volume:.75,rate:.92}),Et=Math.max(Et,.1)}function g1(){xe.mini={hits:0,phase:0,active:!0,resultT:0,result:""},xe.search.started=!0,Se.play("heart_thump",{volume:1,rate:.92});let s=ce("hide-ui");s&&(s.classList.add("rhythm-on"),s.classList.remove("fail"));let e=ce("btn-use");e&&(e.textContent="\uC228 \uCC38\uAE30",e.classList.add("ready")),lr(),yh()}function yh(){let s=xe.mini;if(!s)return;let e=ce("rhythm-ring");if(e){let o=1.78-.78*Math.min(1,s.phase);e.style.transform=`translate(-50%,-50%) scale(${o.toFixed(3)})`,e.classList.toggle("hot",s.phase>=qr.winStart)}let t=document.querySelectorAll("#rhythm-dots i");for(let r=0;r<t.length;r++)t[r].classList.toggle("on",r<s.hits);let n=ce("rhythm-fill");n&&(n.style.width=s.hits/qr.need*100+"%");let i=ce("rhythm-core");i&&i.classList.toggle("beat",s.phase<.16||s.resultT>0)}function xh(){let s=xe.mini;if(!(!s||!s.active))if(s.phase>=qr.winStart){if(s.hits++,s.phase=0,s.resultT=.2,s.result="hit",Se.play("heart_thump",{volume:.95,rate:1.08}),s.hits>=qr.need){y1();return}yh()}else Ed()}function y1(){let s=xe.mini;if(!s||!s.active)return;s.active=!1,xe.mini=null;let e=xe.search;xe.search=null,e&&e.monster&&e.monster.endSearch(!0),xe.safeUntil=we+10,xe.cooldownUntil=we+7,Se.play("breath_heavy",{volume:.55,rate:.95});let t=ce("hide-ui");t&&(t.classList.remove("rhythm-on"),t.classList.add("safe"));let n=ce("btn-use");n&&(n.textContent="\uB098\uC624\uAE30",n.classList.remove("ready")),lr()}function Ed(){let s=xe.mini;if(!s||!s.active)return;s.active=!1,xe.mini=null;let e=xe.search,t=e&&e.monster;xe.search=null;let n=xe.booth;Se.play("breath_gasp",{volume:1,rate:1.05}),xe.active=!1,xe.booth=null,document.body.classList.remove("hiding");let i=ce("hide-ui");i&&(i.classList.remove("on"),i.classList.remove("rhythm-on"),i.classList.add("fail"),setTimeout(()=>i.classList.remove("fail"),700));let r=ce("btn-use");if(r&&(r.textContent="\uC0AC\uC6A9",r.classList.remove("ready")),t&&t.endSearch(!1),n){let c=Math.sin(n.yaw),h=Math.cos(n.yaw);v.x=n.frontX+c*.6,v.z=n.frontZ+h*.6,v.y=5,v.onGround=!0,v.yaw=n.yaw,v.vx=-c*3.5,v.vz=-h*3.5}Et=1;let o=t?v.x-t.x:0,a=t?v.z-t.z:1,l=Math.hypot(o,a)||1;t&&(t.state="lunge",t.lungeT=1.3,t.lungeCd=2,t.alerted=!0),xe.cooldownUntil=we+2,Td(60,o/l,a/l,"roamer",t),Me==="playing"&&t&&(t.state="chase",t.lostT=0)}function x1(s){let e=xe.search;if(!e)return;let t=e.monster;if(!t||!t.search){xe.search=null,lr();return}let n=t.search.phase;n==="inspect"&&!e.started&&!xe.mini&&g1(),n==="leave"&&(xe.search=null,xe.safeUntil=we+10,xe.cooldownUntil=we+7,lr())}function th(){let s=ce("vend-bar");if(!s)return;let e=ir||gh,t=e?e.cooldownUntil-we:0;t>0?(s.classList.add("on"),ce("vend-fill").style.width=it(t/uh*100,0,100)+"%",ce("vend-text").textContent=`${Math.ceil(t)}s`):s.classList.remove("on")}function _h(){if(Me!=="playing"||Wn)return;if(xe.active){if(xe.mini&&xe.mini.active){xh();return}if(xe.search)return;m1();return}if(tr&&!ir){p1(tr);return}if(!ir)return;let s=ir;if(we<s.cooldownUntil){Se.uiBeep(180,.14,.18),nr(`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804\uAE4C\uC9C0 ${Math.ceil(s.cooldownUntil-we)}\uCD08 \uB0A8\uC74C`,1.4);return}s.cooldownUntil=we+uh,gh=s,zt.vendUses++;let e={x:s.frontX,y:s.y+1.2,z:s.frontZ};Se.play3d("vend_coin",e,{volume:.95,range:14}),Se.uiBeep(980,.07,.12),En(.32,()=>Se.play3d("vend_coins",e,{volume:.5,range:14,rate:1.2})),En(.58,()=>Se.play3d("switch_click",e,{volume:.5,range:10,rate:.8})),En(.72,()=>{Se.play3d("vending_drop",e,{volume:1,range:18}),Et=Math.max(Et,.1)}),En(1.02,()=>Se.play3d("thud_low",e,{volume:.78,range:12})),s.can.visible=!0,s.can.position.set(0,.8,.375),s.can.rotation.set(0,0,0),s.dispenseAnim=2.7,v.buffUntil=we+fd,v.maxHp=rr*oh,v.maxStamina=sr*oh,v.hp=Math.min(v.maxHp,v.hp+32),v.stamina=v.maxStamina,v.exhausted=!1,v.exhaustFx=0,nr("\uC5D0\uB108\uC9C0 \uB4DC\uB9C1\uD06C \uD68D\uB4DD \u2014 10\uCD08\uAC04 \uCCB4\uB825\xB7\uC2A4\uD504\uB9B0\uD2B8\xB7\uD68C\uBCF5 \xD71.5",3.2,"buff"),Se.uiBeep(1320,.16,.14),En(.12,()=>Se.uiBeep(1760,.2,.14))}function Td(s,e,t,n,i){if(Me!=="playing"||md)return;v.hp-=s,v.lastDamageT=we,v.dmgFlash=1,v.shake=1,Et=Math.max(Et,.36),v.exhaustFx=Math.max(v.exhaustFx,.7);let r=n==="guardian"?9.5:6.2;v.vx=e*r,v.vz=t*r,v.onGround&&(v.vy=2.4,v.onGround=!1),Se.play(n==="guardian"?"gate_hit":"thud_low",{volume:1}),Se.play("thud_low",{volume:.85}),v.hp<=0&&(v.hp=0,_d(n,i))}function _1(s,e,t,n,i){Td(s,e,t,n,i)}function Sd(s){if(s.blocked)return;s.blocked=!0,s.discovered=!0,s.signMat.map=s.texRed,s.signMat.needsUpdate=!0,s.lampMat.emissive.setHex(16726560),s.lampMat.emissiveIntensity=1.8;let e=ce("exit-chip-"+s.id);e&&(e.classList.add("blocked"),e.textContent=s.id+"\u2715"),zt.blockedFound++,Et=Math.max(Et,.3)}function v1(s,e){if(Me!=="playing")return;let t=Math.hypot(s.x-v.x,s.z-v.z);if(e)Se.play3d("monster_growl_long",{x:s.x,y:s.y+1.6,z:s.z},{volume:1,range:26});else{let n=["monster_growl","monster_growl2","monster_growl3"][Math.floor(Math.random()*3)];Se.play3d(n,{x:s.x,y:s.y+1.6,z:s.z},{volume:.85,range:22,rate:At(.85,1.1)})}t<9&&(Et=Math.max(Et,e?.3:.14))}function M1(s){Se.play3d("thud_low",{x:s.x,y:s.y,z:s.z},{volume:s.guardian?1:.8,range:15,rate:At(.75,1)})}function E1(s){Se.play3d("door_bang",{x:s.x,y:s.y+1,z:s.z},{volume:.8,range:18,rate:At(.8,1.1)}),v.shake=Math.max(v.shake,.25)}var nh=8,ih=4;function T1(s){if(Me==="playing"){if(nh-=s,nh<=0){nh=At(7,15);let e=["creak","knock","bang","dada"][Math.floor(Math.random()*4)],t=Math.random()*Math.PI*2,n=At(8,20),i=v.x+Math.cos(t)*n,r=v.z+Math.sin(t)*n,o=r<8?0:r<16?Qn(ae,it(i,-27,-20),12):5,a={x:i,y:o+1.2,z:r};if(e==="creak"){let l=["metal_creak","metal_creak2","metal_scrape"][Math.floor(Math.random()*3)];Se.play3d(l,a,{volume:.95,range:28,rate:At(.8,1.15)})}else if(e==="knock"){for(let l=0;l<3;l++)En(l*.26,()=>Se.play3d("thud_knock",a,{volume:1,range:30,rate:At(.75,.95)}));En(.02,()=>Se.play3d("pipe_thud",a,{volume:.55,range:26,rate:At(.7,.9)}))}else if(e==="bang"){let l=["metal_bang","door_bang","bang_echo","gate_hit"][Math.floor(Math.random()*4)];for(let c=0;c<2;c++)En(c*.34,()=>Se.play3d(l,a,{volume:1,range:30,rate:At(.8,1.05)}))}else{let l=["flicker","flicker_on"][Math.floor(Math.random()*2)];Se.play3d(l,a,{volume:.9,range:24,rate:At(.9,1.3)}),En(.3,()=>Se.play3d("fluorescent_hum",a,{volume:.4,range:20}));for(let c of ae.lamps)c.group==="train"||c.group==="emergency"||Math.hypot(c.light?c.light.position.x-v.x:999,c.light?c.light.position.z-v.z:999)<12&&Math.random()<.6&&(c.localFlicker=At(.4,1.1))}}if(ih-=s,ih<=0){ih=At(2.5,5.5);let e=null,t=11;for(let n of xt){let i=Math.hypot(n.x-v.x,n.z-v.z);i<t&&(t=i,e=n)}e&&Se.play3d("monster_breath",{x:e.x,y:e.y+1.5,z:e.z},{volume:.8,range:13})}}}var sh=!1;function S1(){return Me==="playing"||Me==="intro"&&v.introT>_t.UNLOCK}function b1(s){let e=S1()&&!Wn&&!xe.active,t=0,n=0;e&&(t=(en.KeyW||en.ArrowUp?1:0)-(en.KeyS||en.ArrowDown?1:0),n=(en.KeyD||en.ArrowRight?1:0)-(en.KeyA||en.ArrowLeft?1:0),ti&&(t+=-js.y,n+=js.x));let i=Math.hypot(t,n);i>1&&(t/=i,n/=i);let r=e&&(en.ShiftLeft||en.ShiftRight||ch)&&i>.15,o=we<v.buffUntil,a=o?oh:1;v.maxStamina=sr*a,v.maxHp=rr*a,v.hp>v.maxHp&&(v.hp=v.maxHp),v.exhausted&&v.stamina>=v.maxStamina-.01&&(v.exhausted=!1,nr("\uC228\uC744 \uB3CC\uB838\uB2E4 \u2014 \uB2E4\uC2DC \uB2EC\uB9B4 \uC218 \uC788\uB2E4",1.6)),v.sprinting=r&&!v.exhausted&&v.stamina>0,v.sprinting?(v.stamina-=e1*s,v.stamina<=0&&(v.stamina=0,v.exhausted=!0,v.sprinting=!1,v.exhaustFx=1,Et=Math.max(Et,.55),Se.play("breath_panic",{volume:.9}),nr("\uD0C8\uC9C4 \u2014 \uC644\uC804\uD788 \uD68C\uBCF5\uB420 \uB54C\uAE4C\uC9C0 \uB2EC\uB9B4 \uC218 \uC5C6\uB2E4",2.6,"danger"))):v.stamina=Math.min(v.maxStamina,v.stamina+t1*a*s),v.stamina=it(v.stamina,0,v.maxStamina),v.hp<v.maxHp&&we-v.lastDamageT>8&&Me==="playing"&&(v.hp=Math.min(v.maxHp,v.hp+1.1*a*s));let l=v.sprinting?$_*a:Z_*(o?1.15:1),c=-Math.sin(v.yaw),h=-Math.cos(v.yaw),u=Math.cos(v.yaw),f=-Math.sin(v.yaw),p=c*t+u*n,g=h*t+f*n,y=Math.hypot(p,g);y>1e-4?(p/=y,g/=y):(p=0,g=0);let m=v.onGround?13:3.5;v.vx=Lt(v.vx,p*l,m,s),v.vz=Lt(v.vz,g*l,m,s),y<.01&&v.onGround&&(v.vx=Lt(v.vx,0,6,s),v.vz=Lt(v.vz,0,6,s)),e&&v.onGround&&(en.Space||en.KeyJ)&&(v.vy=J_,v.onGround=!1,Se.play("jump",{volume:.5,rate:At(.95,1.08)}),en.Space=!1);let d=Qn(ae,v.x,v.z);if(v.onGround){let N=Qn(ae,v.x,v.z);Math.abs(N-v.y)<1.2&&(v.y=N)}else if(v.vy-=K_*s,v.y+=v.vy*s,v.y<=d){let N=Math.abs(v.vy);v.y=d,v.vy=0,v.onGround=!0,Se.play("land",{volume:it(N/9,.25,.8)}),N>5&&(Se.play("thud_low",{volume:.35}),v.shake=Math.max(v.shake,.2))}let x={x:v.x,z:v.z};Ma(ae,x,v.vx*s,v.vz*s,j_,Q_,v.y),v.x=it(x.x,-37.5,37.5),v.z=it(x.z,-2.85,53.5),v.onGround&&(v.y=Qn(ae,v.x,v.z));let _=Math.hypot(v.vx,v.vz);v.speedCur=_;let T=_>.6&&v.onGround;if(v.bobAmt=Lt(v.bobAmt,T?1:0,8,s),T){if(v.bob+=s*(v.sprinting?11.5:7.6)*it(_/3.3,.5,1.6),v.footT-=s,v.footT<=0){v.footT=v.sprinting?.305:.5,sh=!sh;let N=v.z<.05,F=(v.sprinting?.62:.4)*(N?.7:1);Se.play(sh?"footsteps":"footsteps_alt",{volume:F,rate:At(.86,1.15)*(v.sprinting?1.06:1)})}}else v.footT=0;if(xe.active){let N=xe.booth;v.x=N.insideX,v.z=N.insideZ,v.y=5,v.vx=0,v.vz=0,v.vy=0,v.onGround=!0,v.sprinting=!1;let F=hd(v.yaw-xe.baseYaw);F=it(F,-.56,.56),v.yaw=xe.baseYaw+F,v.pitch=it(v.pitch,-.32,.36),xe.mini&&xe.mini.active&&(xe.mini.phase+=s/qr.period,xe.mini.resultT=Math.max(0,xe.mini.resultT-s),xe.mini.phase>=1?Ed():yh())}Me==="intro"&&(v.introT+=s,v.introT<_t.UNLOCK&&((window.__SE_DBG__||{}).noLock||(v.yaw=Lt(v.yaw,Math.PI,2.2,s),v.pitch=Lt(v.pitch,.02,2.2,s))),v.introT>_t.UNLOCK&&(v.z>1.6||v.introT>_t.TIMEOUT)&&(Me="playing",zt.startTime=we,xd(),v.z<=1.6&&(v.z=2.2,v.x=0,v.y=0),bd("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),nr("\uCD9C\uAD6C 1~5 \xB7 \uAD34\uBB3C\uC774 \uB9C9\uC740 \uCD9C\uAD6C\uB294 \uBD09\uC1C4 \xB7 \uACF5\uC911\uC804\uD654 \uBD80\uC2A4(E)\uC5D0 \uC228\uAE30 \xB7 \uC790\uD310\uAE30(E) \uAC15\uD654",4.8)));let A=hd(v.yaw-v.prevYaw),M=v.pitch-v.prevPitch;v.yawVel=Lt(v.yawVel,A/Math.max(s,.001),12,s),v.pitchVel=Lt(v.pitchVel,M/Math.max(s,.001),12,s),v.prevYaw=v.yaw,v.prevPitch=v.pitch;let b=Math.sin(v.bob*2)*.032*v.bobAmt,U=Math.cos(v.bob)*.022*v.bobAmt,E=v.x+u*U,R=v.z+f*U,H=v.y+Yr+b,X=-n*.012-(v.sprinting?Math.sin(v.bob)*.004:0);if(Me==="intro"&&!(window.__SE_DBG__||{}).noRattle){let N=v.introT,F=N<_t.STOP?1-Math.pow(it((N-_t.BRAKE)/(_t.STOP-_t.BRAKE),0,1),1.7):0,z=N>=_t.STOP?Math.max(0,1-(N-_t.STOP)/1.3):0;E+=Math.sin(we*41)*.01*F+(Math.random()-.5)*.007*F+Math.sin(we*2.1)*.014*z,H+=Math.sin(we*33.5)*.015*F+Math.sin(we*2.8)*.02*z,X+=Math.sin(we*19.3)*.011*F+Math.sin(we*3.3)*.006*z}let te=Me==="playing"&&nt.chase||0,L=Me==="playing"?Math.min(1.25,nt.heart||0):0;if(te>.04){let N=Math.sin(we*37.3)*.6+Math.sin(we*23.1+1.3)*.4;E+=N*.009*te+(Math.random()-.5)*.0075*te,H+=(Math.sin(we*21.7)*.007+L*.03)*te,X+=(Math.sin(we*13.9)*.007+Math.sin(we*31.1+.6)*.004*L)*te}let C=Me==="playing"||Me==="intro"?it((v.sprinting?.55:0)+(v.exhausted?1:Math.max(0,v.exhaustFx||0)*.5),0,1):0;if(C>.01){let N=we*(v.exhausted?8.4:11.2);H+=Math.sin(N)*.017*C,E+=Math.sin(N*.5+.7)*.008*C,X+=Math.sin(N*.5)*.007*C}if(v.shake>0){v.shake=Math.max(0,v.shake-s*2.8);let N=v.shake*v.shake;E+=(Math.random()-.5)*.13*N,H+=(Math.random()-.5)*.11*N,X+=(Math.random()-.5)*.055*N}lt.position.set(E,H,R),lt.rotation.set(v.pitch,v.yaw,X);let D=ss+(v.sprinting?3.5:0)-(xe.active?3.5:0)-(Me==="playing"?(nt.chase||0)*(.8+1.6*Math.min(1,nt.heart||0)):0);if(Math.abs(lt.fov-D)>.05&&(lt.fov=Lt(lt.fov,D,6,s),lt.updateProjectionMatrix()),rs.target.position.set(Math.sin(v.bob)*.08,-.1+Math.sin(we*1.3)*.03,-6),ae.proxy){let N=ae.proxy;N.group.position.set(v.x,v.y,v.z),N.group.rotation.y=v.yaw+Math.PI,N.armL.rotation.x=Math.sin(v.bob)*.35*v.bobAmt,N.armR.rotation.x=-Math.sin(v.bob)*.12*v.bobAmt,N.head.rotation.x=v.pitch*.6,N.torso.rotation.x=v.sprinting?.12:.03+Math.sin(v.bob*2)*.02*v.bobAmt,N.group.visible=!xe.active}}function hd(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function w1(s){let e=ae.trainDoor;if(e.open<e.target){e.open=Math.min(e.target,e.open+s/2.2);let t=e.open<.5?2*e.open*e.open:1-Math.pow(-2*e.open+2,2)/2;e.left.position.x=-.475-t*.95,e.right.position.x=.475+t*.95}}function A1(s){if(Me==="playing")for(let e of ae.exits){let t=e.trigger;if(v.x>t.minX&&v.x<t.maxX&&v.z>t.minZ&&v.z<t.maxZ&&v.y>4)if(e.hasMonster){let n=e.guardian;n&&n.lungeCd<=0&&n.attackCd<=.5&&(n.alerted=!0,Sd(e),n.state!=="lunge"&&(n.state="lunge",n.lungeT=1.2,n.lungeCd=2.4,n.lungeAnim=1))}else vd(e.id)}}function R1(s){if(Me!=="playing"&&!(Me==="intro"&&v.introT>_t.UNLOCK)||Wn)return;let e={player:{x:v.x,y:v.y,z:v.z,sprinting:v.sprinting,exhausted:v.exhausted},dark:le.blackoutSmoothed,cb:{onAttack:_1,onBlocked:Sd,onGrowl:v1,onFootstep:M1,onBang:E1}};for(let t of xt)t.update(s,e)}function C1(){let s=999;for(let e of xt){let t=Math.hypot(e.x-v.x,e.z-v.z);t<s&&(s=t)}return s}var Xr=null,La=null,Ia=null;function P1(){Xr=Se.makeLoop("ambience_station",{volume:.3}),La=Se.makeLoop("heartbeat",{volume:0}),Ia=Se.makeLoop("breath_panic",{volume:0}),Xr.start(),La.start(),Ia.start()}function L1(s){let e=C1(),t=it(1-(e-1.8)/11.5,0,1);Me==="title"&&(t=0),xt.some(l=>!l.guardian&&(l.state==="chase"||l.state==="search"))&&(t=Math.max(t,.75)),Hi=Lt(Hi,t,3.5,s);let i=v.exhausted?1:it((1-v.stamina/v.maxStamina)*.7,0,.55);nt.exhaust=Lt(nt.exhaust,i,5,s);let r=it(1-v.hp/(v.maxHp*.45),0,1),o=Me==="playing"?it(Math.max(Hi*1,v.exhausted?.85:0,r*.65),0,1):0;La.setVolume(o),La.setRate(.85+Hi*.75+(v.exhausted?.35:0));let a=Me==="playing"?v.exhausted?1:v.stamina<v.maxStamina*.4?.42:Hi>.6?.35:0:0;Ia.setVolume(a),Ia.setRate(.95+(v.exhausted?.2:0)),Xr&&(Xr.setVolume(le.mode==="off"?.5:.3),Xr.setRate(le.mode==="off"?.86:1))}var I1="\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C";function bd(s){I1=s;let e=ce("objective");e&&(e.textContent=s)}var rh=0;function D1(s){if(rh+=s,rh<.05)return;rh=0;let e=17*60+Math.floor(Me==="title"?0:we%3600),t=String(Math.floor(e/3600)%24).padStart(2,"0"),n=String(Math.floor(e/60)%60).padStart(2,"0"),i=String(e%60).padStart(2,"0"),r=ce("rec-time");r&&(r.textContent=`2004.08.17  ${t}:${n}:${i}`);let o=it(v.hp/v.maxHp*100,0,100),a=it(v.stamina/v.maxStamina*100,0,100),l=ce("hp-fill");l&&(l.style.width=o+"%");let c=ce("hp-text");c&&(c.textContent=`${Math.ceil(v.hp)} / ${Math.round(v.maxHp)}`);let h=ce("st-fill");h&&(h.style.width=a+"%",h.classList.toggle("low",v.exhausted||a<25),h.classList.toggle("buff",we<v.buffUntil));let u=ce("st-text");u&&(u.textContent=v.exhausted?"\uD0C8\uC9C4 \u2014 \uD68C\uBCF5 \uC911":v.sprinting?"\uC2A4\uD504\uB9B0\uD2B8":`${Math.round(v.stamina)} / ${Math.round(v.maxStamina)}`);let f=ce("stamina-box");f&&(f.classList.toggle("exhausted",v.exhausted),f.classList.toggle("is-full",!v.exhausted&&v.stamina>=v.maxStamina-.01));let p=ce("buff-bar");if(p){let y=v.buffUntil-we;y>0?(p.classList.add("on"),ce("buff-fill").style.width=it(y/fd*100,0,100)+"%",ce("buff-text").textContent=`${y.toFixed(1)}s`):p.classList.remove("on")}if(Me==="playing"){let y=0,m=999;for(let d of ae.exits){let x=Math.hypot(d.cx-v.x,d.cz-v.z);x<m&&(m=x,y=d.id)}for(let d=1;d<=5;d++){let x=ce("exit-chip-"+d);x&&x.classList.toggle("near",d===y&&m<9&&!x.classList.contains("blocked"))}}let g=ce("crosshair");g&&g.classList.toggle("on",Me==="playing")}function U1(s){let e=we<v.buffUntil,t=!1,n=99;if(Me==="playing")for(let T of xt)(!T.guardian&&(T.state==="chase"||T.state==="search")||T.guardian&&(T.state==="lunge"||T.state==="guard"&&T.alerted))&&(t=!0,n=Math.min(n,Math.hypot(T.x-v.x,T.z-v.z)));let i=Me!=="playing"?0:it(Math.max(Hi*1.05,t?.72+(1-it(n/12,0,1))*.28:0,le.blackoutSmoothed*.3),0,1);er=Lt(er,i,4.5,s);let r=er;Me==="playing"&&(Aa+=s*(.95+r*.85+(v.exhausted?.3:0)+(v.sprinting?.22:0)));let o=Aa-Math.floor(Aa),a=Math.exp(-(o*o)/.0026)+.55*Math.exp(-((o-.23)*(o-.23))/.0032);nt.chase=r,nt.heart=it(a*it(r*1.25+(v.exhausted?.3:0)+(v.sprinting?.22:0),0,1),0,1.3);let l=nt.exhaust,h=(v.exhausted?1:it(v.exhaustFx,0,1))*(.0062+.0026*Math.sin(we*9.5))+(v.exhaustFx>0?v.exhaustFx*.0045:0)+r*(.0014+.002*nt.heart);nt.chroma=Lt(nt.chroma,Math.max(h,0),10,s),v.exhaustFx=Math.max(0,v.exhaustFx-s*.9);let u=Math.hypot(v.yawVel,v.pitchVel),f=it(-v.yawVel*.0075,-.05,.05),p=it(v.pitchVel*.0075,-.04,.04);nt.blurX=Lt(nt.blurX,f,14,s),nt.blurY=Lt(nt.blurY,p,14,s);let g=v.speedCur||0,y=it(v.sprinting?(g-2)*.005:Math.max(0,(g-1.5)*.003),0,.032)+r*nt.heart*.011;nt.radial=Lt(nt.radial,Math.max(0,y),10,s);let m=it(u*.05+(v.sprinting?.12:Math.max(0,g-2)*.028),0,.46);nt.trail=Lt(nt.trail,m,m>nt.trail?18:7,s),Et=Math.max(0,Et-s*1.8);let d=0;for(let T of xt)if(!T.guardian&&(T.state==="chase"||T.state==="search")){let A=Math.hypot(T.x-v.x,T.z-v.z);A<7&&(d=Math.max(d,(1-A/7)*.22))}nt.glitch=it(Et+d+r*nt.heart*.07+(le.mode==="flicker"?.1*Math.random():0),0,1),v.dmgFlash=Math.max(0,v.dmgFlash-s*3.6),nt.flash=Lt(nt.flash,v.dmgFlash,20,s),nt.buff=Lt(nt.buff,e?.75:0,6,s),nt.danger=Hi,nt.power=le.blackoutSmoothed,nt.time=we;let x=0,_=0;Me==="title"?x=0:Me==="intro"?x=(window.__SE_DBG__||{}).noBlack?0:v.introT<1?1-v.introT/1:0:Me==="dead"?x=it((v.deadT-1.15)*1.1,0,.82):Me==="win"&&(_=it((v.winT-.95)/1,0,1)),is=Lt(is,x,Me==="dead"?9:10,s),wa=Lt(wa,_,5,s),nt.black=is,nt.white=wa,nt.exposure=1.05+nt.power*.05}function N1(){ti=("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.matchMedia("(pointer: coarse)").matches,window.addEventListener("touchstart",()=>{!ti&&Me!=="loading"&&(ti=!0,ce("touch-ui").classList.add("on"))},{once:!0,passive:!0});let s=ce("joy-zone"),e=ce("joy-knob"),t=ce("joy-base"),n=null,i=0,r=0,o=g=>{let y=g.changedTouches?g.changedTouches[0]:g;n=y.identifier!==void 0?y.identifier:"mouse";let m=t.getBoundingClientRect();i=m.left+m.width/2,r=m.top+m.height/2,a(g)},a=g=>{if(n===null)return;let y=null;if(g.changedTouches)for(let T of g.changedTouches)T.identifier===n&&(y=T);else y=g;if(!y)return;let m=y.clientX-i,d=y.clientY-r,x=46,_=Math.hypot(m,d);_>x&&(m=m/_*x,d=d/_*x),js.x=m/x,js.y=d/x,e.style.transform=`translate(${m}px, ${d}px)`,g.preventDefault&&g.preventDefault()},l=g=>{if(g.changedTouches){let y=!1;for(let m of g.changedTouches)m.identifier===n&&(y=!0);if(!y)return}n=null,js.x=0,js.y=0,e.style.transform="translate(0px,0px)"};s.addEventListener("touchstart",o,{passive:!1}),s.addEventListener("touchmove",a,{passive:!1}),s.addEventListener("touchend",l),s.addEventListener("touchcancel",l);let c=ce("look-zone"),h=null,u=0,f=0;c.addEventListener("touchstart",g=>{let y=g.changedTouches[0];h=y.identifier,u=y.clientX,f=y.clientY},{passive:!0}),c.addEventListener("touchmove",g=>{let y=null;for(let x of g.changedTouches)x.identifier===h&&(y=x);if(!y)return;let m=y.clientX-u,d=y.clientY-f;u=y.clientX,f=y.clientY,(Me==="playing"||Me==="intro"&&v.introT>_t.UNLOCK)&&(v.yaw-=m*.0046,v.pitch-=d*.0042,v.pitch=it(v.pitch,-1.45,1.45)),g.preventDefault()},{passive:!1}),c.addEventListener("touchend",g=>{for(let y of g.changedTouches)y.identifier===h&&(h=null)});let p=(g,y,m)=>{let d=ce(g);d&&(d.addEventListener("touchstart",x=>{x.preventDefault(),x.stopPropagation(),y&&y()},{passive:!1}),d.addEventListener("touchend",x=>{x.preventDefault(),x.stopPropagation(),m&&m()}),d.addEventListener("touchcancel",x=>{m&&m()}),d.addEventListener("click",x=>{x.preventDefault(),y&&y(),m&&m()}))};p("btn-jump",()=>{en.Space=!0},null),p("btn-sprint",()=>{ch=!0},()=>{ch=!1}),p("btn-use",()=>{_h()},null)}function wd(){requestAnimationFrame(wd);let s=performance.now()/1e3,e=s-ah;if(ah=s,e>.08&&(e=.08),Qt=e,Wn||(we+=Qt),Qs.length){let t=[];Qs=Qs.filter(n=>n.t<=we?(t.push(n),!1):!0);for(let n of t)try{n.fn()}catch{}}if(ae&&Me!=="loading"){Wn||(Me!=="dead"&&Me!=="win"?(cd(Qt),w1(Qt),f1(Qt),b1(Qt),R1(Qt),xe.active&&x1(Qt),A1(Qt),d1(Qt),T1(Qt)):(cd(Qt),Me==="dead"&&c1(Qt),Me==="win"&&h1(Qt))),L1(Qt),Se.update(Qt),U1(Qt),D1(Qt),u1();for(let i of xt){let r=!1;i.scareT>0?r=!0:Me==="playing"&&(r=Math.hypot(i.x-v.x,i.z-v.z)<28&&Math.abs((i.y||0)-v.y)<12),i.mesh.visible=r}if(ae.trainScrims){let i=Me==="title"||Me==="intro"&&v.introT<_t.DOOR&&!Wn;for(let r of ae.trainScrims)r.visible=i}if(ae.trainStraps){let i=Me==="intro"?Math.max(0,1-Math.max(0,(v.introT-_t.BRAKE)/(_t.STOP-_t.BRAKE))):0;for(let r of ae.trainStraps)r.pivot.rotation.x=Math.sin(we*2.3+r.phase)*(.035+i*.2)+Math.sin(we*7.1+r.phase*2)*i*.06,r.pivot.rotation.z=Math.sin(we*1.7+r.phase*1.3)*(.02+i*.08)}let t=Me==="playing",n=v.x<-20.5&&v.z>29;ae.mirror&&(ae.mirror.visible=t&&v.x<-17.5&&v.z>28&&v.z<45,ae.mirror.material.uniforms.uTime.value=we),ae.wetFloor&&(ae.wetFloor.visible=t&&v.y>4.5&&v.z>16.6&&v.z<43.6&&!n,ae.wetFloor.material.uniforms.uTime.value=we),ei.render(sn,lt,nt)}}window.__SE__={get state(){return Me},get paused(){return Wn},player:v,power:le,fx:nt,stats:zt,get world(){return ae},get monsters(){return xt},get exitMonsterIds(){return lh},get postfx(){return ei},get camera(){return lt},get renderer(){return Dt},get audio(){return Se},get hide(){return xe},get nearbyBooth(){return tr},perf:()=>{let s=0;sn.traverse(i=>{i.isLight&&i.visible&&s++});let e=Dt.info.autoReset;Dt.info.autoReset=!1,Dt.info.reset(),Dt.setRenderTarget(null),Dt.render(sn,lt);let t=Dt.info.render.calls,n=Dt.info.render.triangles;return Dt.info.autoReset=e,{calls:t,tris:n,lights:s,programs:Dt.info.programs?Dt.info.programs.length:0,ure:[ei.lowW,ei.lowH],dpr:Dt.getPixelRatio(),mobile:Ni,taps:ei.taps}},get time(){return we},get jumpscare(){return Vn},get winSeq(){return Cn},startDebug:()=>l1(),startTitleFlow:()=>{ce("title").classList.remove("on"),yd()},teleport:(s,e,t,n,i=0)=>{v.x=s,v.y=e,v.z=t,n!==void 0&&(v.yaw=n,v.prevYaw=n),v.pitch=i,v.vx=v.vz=v.vy=0},triggerOutage:()=>{le.nextOutage=0,Md()},setPowerMode:s=>{le.mode=s,s==="off"&&(le.offT=999),s==="on"&&(le.flickerOn=!0)},setPaused:(s,e)=>{Wn=!!s,e||ce("pause").classList.toggle("on",!!s)},setState:s=>{Me=s},setIntroT:s=>{v.introT=s},setInvincible:s=>{md=!!s},win:s=>vd(s||1),die:()=>_d("debug",null),restart:()=>Ra(),interact:()=>_h(),clearMonsters:()=>{for(let s of xt)sn.remove(s.mesh);xt=[]},spawnAt:(s,e,t={})=>{let n=new Js(sn,ae,t.kind==="guardian"?{kind:"guardian",exit:ae.exits[0]}:{kind:"roamer",startNode:20});return n.x=s,n.z=e,n.y=Qn(ae,s,e),n.mesh.position.set(n.x,n.y,n.z),t.yaw!==void 0&&(n.yaw=t.yaw,n.mesh.rotation.y=n.yaw),t.state&&(n.state=t.state),t.speed!==void 0&&(n.speed=t.speed),t.jaw!==void 0&&(n.jawCur=t.jaw),t.alerted!==void 0&&(n.alerted=t.alerted),t.scare&&n.scare(),t.freeze&&(n.frozen=!0),xt.push(n),n},pose:(s,e={})=>{e.x!==void 0&&(s.x=e.x),e.z!==void 0&&(s.z=e.z),s.y=Qn(ae,s.x,s.z),e.yaw!==void 0&&(s.yaw=e.yaw),e.state&&(s.state=e.state),e.speed!==void 0&&(s.speed=e.speed),e.jaw!==void 0&&(s.jawCur=e.jaw),e.alerted!==void 0&&(s.alerted=e.alerted),e.scare&&s.scare(),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y=s.yaw}};function H1(){N1(),P1();let s=ce("loading-bar"),e=0,t=0,n=kr.length||46,i=35+n,r=()=>{let l=Math.min(100,Math.round((e+t)/i*100));s&&(s.style.width=l+"%")},o=ad.init((l,c)=>{e=c*(l/c),r()}),a=Se.preload(l=>{t=Math.round(l/n*n),r()});Promise.all([o,a]).then(async()=>{try{await new Promise(c=>setTimeout(c,30));let l=null;try{l=await new fa().loadAsync($s("assets/models/metro_train.glb"))}catch(c){console.warn("train GLB unavailable, using procedural train",c)}ae=id(sn,ad,l);for(let c of ae.exits)fh[c.id]=c;ae.mirror&&ae.mirror.camera&&ae.mirror.camera.layers.enable(1),await new Promise(c=>setTimeout(c,30)),ar();try{Da(),Ua(),xt[0]&&(xt[0].x=-.9,xt[0].z=28.5,xt[0].y=5,xt[0].mesh.position.set(-.9,5,28.5),xt[0].mesh.rotation.y=0),xt[3]&&(xt[3].x=1.1,xt[3].z=30.5,xt[3].y=5,xt[3].mesh.position.set(1.1,5,30.5),xt[3].mesh.rotation.y=0)}catch{}try{Ca(0,5,20,"playing"),lt.position.set(0,5.4,13.5),lt.lookAt(0,5.5,44),typeof Dt.compileAsync=="function"?await Dt.compileAsync(sn,lt):Dt.compile(sn,lt)}catch{}try{let c={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:1,power:0,exposure:1},h=[[[0,1.65,-1.4],[0,1.6,6],!1,!1,"title"],[[0,5.4,13.5],[0,5.4,44],!0,!1,"playing"],[[0,5.4,37],[0,5.2,16],!0,!1,"playing"],[[0,1.65,2.2],[0,1.5,8],!1,!1,"playing"],[[-8,1.65,4],[-28,1.2,7],!1,!1,"playing"],[[-24.5,6.65,36.5],[-29.8,6.5,36.5],!1,!0,"playing"],[[0,6.4,24],[.5,6.6,30.5],!0,!1,"playing"]];for(let[u,f,p,g,y]of h)ae.wetFloor&&(ae.wetFloor.visible=p),ae.mirror&&(ae.mirror.visible=g),Ca(u[0],u[1],u[2],y),lt.position.set(u[0],u[1],u[2]),lt.lookAt(f[0],f[1],f[2]),ei.render(sn,lt,c);ae.wetFloor&&(ae.wetFloor.visible=!1),ae.mirror&&(ae.mirror.visible=!1);for(let u of xt)sn.remove(u.mesh);xt=[]}catch{}ei.resetHistory(),Ca(0,0,-1.5,"title"),a1()}catch(l){console.error("world build failed",l),window.__SE_ERROR__=String(l&&l.stack||l)}}),ce("btn-start")?.addEventListener("click",()=>{yd()}),ce("btn-retry")?.addEventListener("click",()=>{Ra()}),ce("btn-again")?.addEventListener("click",()=>{Ra()}),ce("pause-resume")?.addEventListener("click",()=>{Se.unlock(),dh(),ti&&Wr(!1)}),ce("pause-restart")?.addEventListener("click",()=>{Wr(!1),Ra()}),ce("btn-pause")?.addEventListener("click",()=>{(Me==="playing"||Me==="intro")&&Wr(!Wn)}),ah=performance.now()/1e3,requestAnimationFrame(wd)}H1();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
