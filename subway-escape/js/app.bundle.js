(()=>{var tl="160";var mu=0,zl=1,gu=2;var ph=1,yu=2,qn=3,Un=0,Vt=1,Ot=2;var ri=0,ts=1,$n=2,kl=3,Gl=4,_u=5,Ei=100,xu=101,vu=102,Vl=103,Wl=104,Eu=200,Mu=201,Su=202,Tu=203,ca=204,ha=205,bu=206,wu=207,Ru=208,Au=209,Cu=210,Pu=211,Lu=212,Iu=213,Du=214,Uu=0,Nu=1,Hu=2,wr=3,Ou=4,Bu=5,Fu=6,zu=7,mh=0,ku=1,Gu=2,In=0,Vu=1,Wu=2,Xu=3,qu=4,Yu=5,Zu=6;var gh=300,ss=301,rs=302,ua=303,fa=304,to=306,ai=1e3,fn=1001,da=1002,tn=1003,Xl=1004;var wo=1005;var Pt=1006,$u=1007;var Os=1008;var Dn=1009,Ju=1010,Ku=1011,nl=1012,yh=1013,ii=1014,si=1015,Ri=1016,_h=1017,xh=1018,Ti=1020,ju=1021,dn=1023,Qu=1024,ef=1025,bi=1026,os=1027,tf=1028,vh=1029,nf=1030,Eh=1031,Mh=1033,Ro=33776,Ao=33777,Co=33778,Po=33779,ql=35840,Yl=35841,Zl=35842,$l=35843,Sh=36196,Jl=37492,Kl=37496,jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,hc=37820,uc=37821,Lo=36492,fc=36494,dc=36495,sf=36283,pc=36284,mc=36285,gc=36286;var Rr=2300,Ar=2301,Io=2302,yc=2400,_c=2401,xc=2402;var Th=3e3,wi=3001,rf=3200,of=3201,bh=0,af=1,rn="",dt="srgb",Jn="srgb-linear",il="display-p3",no="display-p3-linear",Cr="linear",vt="srgb",Pr="rec709",Lr="p3";var Di=7680;var vc=519,lf=512,cf=513,hf=514,wh=515,uf=516,ff=517,df=518,pf=519,pa=35044;var Ec="300 es",ma=1035,Zn=2e3,Ir=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,Dr=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function mf(s,e){return(s%e+e)%e}function Uo(s,e,t){return(1-t)*s+t*e}function Mc(s){return(s&s-1)===0&&s!==0}function ga(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],m=n[5],y=n[8],g=i[0],d=i[3],u=i[6],_=i[1],x=i[4],P=i[7],A=i[2],M=i[5],S=i[8];return r[0]=o*g+a*_+l*A,r[3]=o*d+a*x+l*M,r[6]=o*u+a*P+l*S,r[1]=c*g+h*_+f*A,r[4]=c*d+h*x+f*M,r[7]=c*u+h*P+f*S,r[2]=p*g+m*_+y*A,r[5]=p*d+m*x+y*M,r[8]=p*u+m*P+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,m=c*r-o*l,y=t*f+n*p+i*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=f*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=p*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=m*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new Qe;function Rh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gf(){let s=Bs("canvas");return s.style.display="block",s}var Sc={};function Ds(s){s in Sc||(Sc[s]=!0,console.warn(s))}var Tc=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bc=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qs={[Jn]:{transfer:Cr,primaries:Pr,toReference:s=>s,fromReference:s=>s},[dt]:{transfer:vt,primaries:Pr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[no]:{transfer:Cr,primaries:Lr,toReference:s=>s.applyMatrix3(bc),fromReference:s=>s.applyMatrix3(Tc)},[il]:{transfer:vt,primaries:Lr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(bc),fromReference:s=>s.applyMatrix3(Tc).convertLinearToSRGB()}},yf=new Set([Jn,no]),ct={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!yf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Qs[e].toReference,i=Qs[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Qs[s].primaries},getTransfer:function(s){return s===rn?Cr:Qs[s].transfer}};function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ho(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ui,Ur=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=Bs("canvas")),Ui.width=e.width,Ui.height=e.height;let n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_f=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=oi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Oo(i[o].image)):r.push(Oo(i[o]))}else r=Oo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ur.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,mn=class s extends li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Pt,o=Os,a=dn,l=Dn,c=s.DEFAULT_ANISOTROPY,h=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=oi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===wi?dt:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?wi:Th}set encoding(e){Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===wi?dt:rn}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=gh;mn.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],y=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(y+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,P=(m+1)/2,A=(u+1)/2,M=(h+p)/4,S=(f+g)/4,H=(y+d)/4;return x>P&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=S/n):P>A?P<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(P),n=M/i,r=H/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=S/r,i=H/r),this.set(n,i,r,t),this}let _=Math.sqrt((d-y)*(d-y)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(d-y)/_,this.y=(f-g)/_,this.z=(p-h)/_,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ds("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===wi?dt:rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Nr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[o+0],m=r[o+1],y=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=y,e[t+3]=g;return}if(f!==g||l!==p||c!==m||h!==y){let d=1-a,u=l*p+c*m+h*y+f*g,_=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let A=Math.sqrt(x),M=Math.atan2(A,u*_);d=Math.sin(d*M)/A,a=Math.sin(a*M)/A}let P=a*_;if(l=l*d+p*P,c=c*d+m*P,h=h*d+y*P,f=f*d+g*P,d===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],p=r[o+1],m=r[o+2],y=r[o+3];return e[t]=a*y+h*f+l*m-c*p,e[t+1]=l*y+h*p+c*f-a*m,e[t+2]=c*y+h*m+a*p-l*f,e[t+3]=h*y-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),p=l(n/2),m=l(i/2),y=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f-p*m*y;break;case"YXZ":this._x=p*h*f+c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f+p*m*y;break;case"ZXY":this._x=p*h*f-c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f-p*m*y;break;case"ZYX":this._x=p*h*f-c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f+p*m*y;break;case"YZX":this._x=p*h*f+c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f-p*m*y;break;case"XZY":this._x=p*h*f-c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=i*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new I,wc=new ci,Ai=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),tr.subVectors(this.max,bs),Ni.subVectors(e.a,bs),Hi.subVectors(e.b,bs),Oi.subVectors(e.c,bs),jn.subVectors(Hi,Ni),Qn.subVectors(Oi,Hi),gi.subVectors(Ni,Oi);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-gi.z,gi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,gi.z,0,-gi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-gi.y,gi.x,0];return!Fo(t,Ni,Hi,Oi,tr)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,Ni,Hi,Oi,tr))?!1:(nr.crossVectors(jn,Qn),t=[nr.x,nr.y,nr.z],Fo(t,Ni,Hi,Oi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,er=new Ai,Ni=new I,Hi=new I,Oi=new I,jn=new I,Qn=new I,gi=new I,bs=new I,tr=new I,nr=new I,yi=new I;function Fo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){yi.fromArray(s,r);let a=i.x*Math.abs(yi.x)+i.y*Math.abs(yi.y)+i.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vf=new Ai,ws=new I,zo=new I,Fs=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(zo)),this.expandByPoint(ws.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new I,ko=new I,ir=new I,ei=new I,Go=new I,sr=new I,Vo=new I,xa=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ko.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ir),a=ei.dot(this.direction),l=-ei.dot(ir),c=ei.lengthSq(),h=Math.abs(1-o*o),f,p,m,y;if(h>0)if(f=o*l-a,p=o*a-l,y=r*h,f>=0)if(p>=-y)if(p<=y){let g=1/h;f*=g,p*=g,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-y?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=y?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ko).addScaledVector(ir,p),m}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){Go.subVectors(t,e),sr.subVectors(n,e),Vo.crossVectors(Go,sr);let o=this.direction.dot(Vo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,e);let l=a*this.direction.dot(sr.crossVectors(ei,sr));if(l<0)return null;let c=a*this.direction.dot(Go.cross(ei));if(c<0||l+c>o)return null;let h=-a*ei.dot(Vo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class s{constructor(e,t,n,i,r,o,a,l,c,h,f,p,m,y,g,d){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,f,p,m,y,g,d)}set(e,t,n,i,r,o,a,l,c,h,f,p,m,y,g,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=y,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*f,y=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+y*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=y+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*f,y=c*h,g=c*f;t[0]=p+g*a,t[4]=y*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-y,t[6]=g+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*f,y=c*h,g=c*f;t[0]=p-g*a,t[4]=-o*f,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*h,t[9]=g-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*f,y=a*h,g=a*f;t[0]=l*h,t[4]=y*c-m,t[8]=p*c+g,t[1]=l*f,t[5]=g*c+p,t[9]=m*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,y=a*l,g=a*c;t[0]=l*h,t[4]=g-p*f,t[8]=y*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+y,t[10]=p-g*f}else if(e.order==="XZY"){let p=o*l,m=o*c,y=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+g,t[5]=o*h,t[9]=m*f-y,t[2]=y*f-m,t[6]=a*h,t[10]=g*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Mf)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ti.crossVectors(n,hn),ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ti.crossVectors(n,hn)),ti.normalize(),rr.crossVectors(hn,ti),i[0]=ti.x,i[4]=rr.x,i[8]=hn.x,i[1]=ti.y,i[5]=rr.y,i[9]=hn.y,i[2]=ti.z,i[6]=rr.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],m=n[13],y=n[2],g=n[6],d=n[10],u=n[14],_=n[3],x=n[7],P=n[11],A=n[15],M=i[0],S=i[4],H=i[8],E=i[12],b=i[1],B=i[5],D=i[9],F=i[13],w=i[2],L=i[6],U=i[10],G=i[14],X=i[3],Y=i[7],Q=i[11],ee=i[15];return r[0]=o*M+a*b+l*w+c*X,r[4]=o*S+a*B+l*L+c*Y,r[8]=o*H+a*D+l*U+c*Q,r[12]=o*E+a*F+l*G+c*ee,r[1]=h*M+f*b+p*w+m*X,r[5]=h*S+f*B+p*L+m*Y,r[9]=h*H+f*D+p*U+m*Q,r[13]=h*E+f*F+p*G+m*ee,r[2]=y*M+g*b+d*w+u*X,r[6]=y*S+g*B+d*L+u*Y,r[10]=y*H+g*D+d*U+u*Q,r[14]=y*E+g*F+d*G+u*ee,r[3]=_*M+x*b+P*w+A*X,r[7]=_*S+x*B+P*L+A*Y,r[11]=_*H+x*D+P*U+A*Q,r[15]=_*E+x*F+P*G+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],m=e[14],y=e[3],g=e[7],d=e[11],u=e[15];return y*(+r*l*f-i*c*f-r*a*p+n*c*p+i*a*m-n*l*m)+g*(+t*l*m-t*c*p+r*o*p-i*o*m+i*c*h-r*l*h)+d*(+t*c*f-t*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+u*(-i*a*h-t*l*f+t*a*p+i*o*f-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],m=e[11],y=e[12],g=e[13],d=e[14],u=e[15],_=f*d*c-g*p*c+g*l*m-a*d*m-f*l*u+a*p*u,x=y*p*c-h*d*c-y*l*m+o*d*m+h*l*u-o*p*u,P=h*g*c-y*f*c+y*a*m-o*g*m-h*a*u+o*f*u,A=y*f*l-h*g*l-y*a*p+o*g*p+h*a*d-o*f*d,M=t*_+n*x+i*P+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=_*S,e[1]=(g*p*r-f*d*r-g*i*m+n*d*m+f*i*u-n*p*u)*S,e[2]=(a*d*r-g*l*r+g*i*c-n*d*c-a*i*u+n*l*u)*S,e[3]=(f*l*r-a*p*r-f*i*c+n*p*c+a*i*m-n*l*m)*S,e[4]=x*S,e[5]=(h*d*r-y*p*r+y*i*m-t*d*m-h*i*u+t*p*u)*S,e[6]=(y*l*r-o*d*r-y*i*c+t*d*c+o*i*u-t*l*u)*S,e[7]=(o*p*r-h*l*r+h*i*c-t*p*c-o*i*m+t*l*m)*S,e[8]=P*S,e[9]=(y*f*r-h*g*r-y*n*m+t*g*m+h*n*u-t*f*u)*S,e[10]=(o*g*r-y*a*r+y*n*c-t*g*c-o*n*u+t*a*u)*S,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*m-t*a*m)*S,e[12]=A*S,e[13]=(h*g*i-y*f*i+y*n*p-t*g*p-h*n*d+t*f*d)*S,e[14]=(y*a*i-o*g*i-y*n*l+t*g*l+o*n*d-t*a*d)*S,e[15]=(o*f*i-h*a*i+h*n*l-t*f*l-o*n*p+t*a*p)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,m=r*h,y=r*f,g=o*h,d=o*f,u=a*f,_=l*c,x=l*h,P=l*f,A=n.x,M=n.y,S=n.z;return i[0]=(1-(g+u))*A,i[1]=(m+P)*A,i[2]=(y-x)*A,i[3]=0,i[4]=(m-P)*M,i[5]=(1-(p+u))*M,i[6]=(d+_)*M,i[7]=0,i[8]=(y+x)*S,i[9]=(d-_)*S,i[10]=(1-(p+g))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Bi.set(i[0],i[1],i[2]).length(),o=Bi.set(i[4],i[5],i[6]).length(),a=Bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);let c=1/r,h=1/o,f=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Zn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,y;if(a===Zn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ir)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Zn){let l=this.elements,c=1/(t-e),h=1/(n-i),f=1/(o-r),p=(t+e)*c,m=(n+i)*h,y,g;if(a===Zn)y=(o+r)*f,g=-2*f;else if(a===Ir)y=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new I,bn=new St,Ef=new I(0,0,0),Mf=new I(1,1,1),ti=new I,rr=new I,hn=new I,Rc=new St,Ac=new ci,Or=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Or.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sf=0,Cc=new I,Fi=new ci,Vn=new St,or=new I,Rs=new I,Tf=new I,bf=new ci,Pc=new I(1,0,0),Lc=new I(0,1,0),Ic=new I(0,0,1),wf={type:"added"},Rf={type:"removed"},Jt=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Or,n=new ci,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new Qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Rs,or,this.up):Vn.lookAt(or,Rs,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Jt.DEFAULT_UP=new I(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new I,Wn=new I,Wo=new I,Xn=new I,zi=new I,ki=new I,Dc=new I,Xo=new I,qo=new I,Yo=new I,ar=!1,Si=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),Wn.subVectors(n,t),Wo.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(Wn),l=wn.dot(Wo),c=Wn.dot(Wn),h=Wn.dot(Wo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*h)*p,y=(o*h-a*l)*p;return r.set(1-m-y,y,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getUV(e,t,n,i,r,o,a,l){return ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ar=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),Wn.subVectors(e,t),wn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),wn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ar=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;zi.subVectors(i,n),ki.subVectors(r,n),Xo.subVectors(e,n);let l=zi.dot(Xo),c=ki.dot(Xo);if(l<=0&&c<=0)return t.copy(n);qo.subVectors(e,i);let h=zi.dot(qo),f=ki.dot(qo);if(h>=0&&f<=h)return t.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zi,o);Yo.subVectors(e,r);let m=zi.dot(Yo),y=ki.dot(Yo);if(y>=0&&m<=y)return t.copy(r);let g=m*c-l*y;if(g<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(n).addScaledVector(ki,a);let d=h*y-m*f;if(d<=0&&f-h>=0&&m-y>=0)return Dc.subVectors(r,i),a=(f-h)/(f-h+(m-y)),t.copy(i).addScaledVector(Dc,a);let u=1/(d+g+p);return o=g*u,a=p*u,t.copy(n).addScaledVector(zi,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=mf(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zo(o,r,e+1/3),this.g=Zo(o,r,e),this.b=Zo(o,r,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ho(e.r),this.g=Ho(e.g),this.b=Ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ct.fromWorkingColorSpace($t.copy(this),e),Math.round(Xt($t.r*255,0,255))*65536+Math.round(Xt($t.g*255,0,255))*256+Math.round(Xt($t.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=dt){ct.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(lr);let n=Uo(ni.h,lr.h,t),i=Uo(ni.s,lr.s,t),r=Uo(ni.l,lr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new We;We.NAMES=Ah;var Af=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=ts,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new I,cr=new pe,pn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pa&&(e.usage=this.usage),e}};var Fr=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Cf=0,En=new St,$o=new Jt,Gi=new I,un=new Ai,As=new Ai,Gt=new I,gn=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?zr:Fr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(un.min,As.min),un.expandByPoint(Gt),Gt.addVectors(un.max,As.max),un.expandByPoint(Gt)):(un.expandByPoint(As.min),un.expandByPoint(As.max))}un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(e,c),Gt.add(Gi)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new I,h[b]=new I;let f=new I,p=new I,m=new I,y=new pe,g=new pe,d=new pe,u=new I,_=new I;function x(b,B,D){f.fromArray(i,b*3),p.fromArray(i,B*3),m.fromArray(i,D*3),y.fromArray(o,b*2),g.fromArray(o,B*2),d.fromArray(o,D*2),p.sub(f),m.sub(f),g.sub(y),d.sub(y);let F=1/(g.x*d.y-d.x*g.y);isFinite(F)&&(u.copy(p).multiplyScalar(d.y).addScaledVector(m,-g.y).multiplyScalar(F),_.copy(m).multiplyScalar(g.x).addScaledVector(p,-d.x).multiplyScalar(F),c[b].add(u),c[B].add(u),c[D].add(u),h[b].add(_),h[B].add(_),h[D].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let b=0,B=P.length;b<B;++b){let D=P[b],F=D.start,w=D.count;for(let L=F,U=F+w;L<U;L+=3)x(n[L+0],n[L+1],n[L+2])}let A=new I,M=new I,S=new I,H=new I;function E(b){S.fromArray(r,b*3),H.copy(S);let B=c[b];A.copy(B),A.sub(S.multiplyScalar(S.dot(B))).normalize(),M.crossVectors(H,B);let F=M.dot(h[b])<0?-1:1;l[b*4]=A.x,l[b*4+1]=A.y,l[b*4+2]=A.z,l[b*4+3]=F}for(let b=0,B=P.length;b<B;++b){let D=P[b],F=D.start,w=D.count;for(let L=F,U=F+w;L<U;L+=3)E(n[L+0]),E(n[L+1]),E(n[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let p=0,m=e.count;p<m;p+=3){let y=e.getX(p+0),g=e.getX(p+1),d=e.getX(p+2);i.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,d),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),m=0,y=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let u=0;u<h;u++)p[y++]=c[m++]}return new pn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new St,_i=new xa,hr=new Fs,Nc=new I,Vi=new I,Wi=new I,Xi=new I,Jo=new I,ur=new I,fr=new pe,dr=new pe,pr=new pe,Hc=new I,Oc=new I,Bc=new I,mr=new I,gr=new I,q=class extends Jt{constructor(e=new gn,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Jo.fromBufferAttribute(f,e),o?ur.addScaledVector(Jo,h):ur.addScaledVector(Jo.sub(t),h))}t.add(ur)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(hr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(hr,Nc)===null||_i.origin.distanceToSquared(Nc)>(e.far-e.near)**2))&&(Uc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let d=p[y],u=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let P=_,A=x;P<A;P+=3){let M=a.getX(P),S=a.getX(P+1),H=a.getX(P+2);i=yr(this,u,e,n,c,h,f,M,S,H),i&&(i.faceIndex=Math.floor(P/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let y=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=y,u=g;d<u;d+=3){let _=a.getX(d),x=a.getX(d+1),P=a.getX(d+2);i=yr(this,o,e,n,c,h,f,_,x,P),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let d=p[y],u=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let P=_,A=x;P<A;P+=3){let M=P,S=P+1,H=P+2;i=yr(this,u,e,n,c,h,f,M,S,H),i&&(i.faceIndex=Math.floor(P/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let y=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=y,u=g;d<u;d+=3){let _=d,x=d+1,P=d+2;i=yr(this,o,e,n,c,h,f,_,x,P),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}};function Pf(s,e,t,n,i,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Un,a),l===null)return null;gr.copy(a),gr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:s}}function yr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Vi),s.getVertexPosition(l,Wi),s.getVertexPosition(c,Xi);let h=Pf(s,e,t,n,Vi,Wi,Xi,mr);if(h){i&&(fr.fromBufferAttribute(i,a),dr.fromBufferAttribute(i,l),pr.fromBufferAttribute(i,c),h.uv=Si.getInterpolation(mr,Vi,Wi,Xi,fr,dr,pr,new pe)),r&&(fr.fromBufferAttribute(r,a),dr.fromBufferAttribute(r,l),pr.fromBufferAttribute(r,c),h.uv1=Si.getInterpolation(mr,Vi,Wi,Xi,fr,dr,pr,new pe),h.uv2=h.uv1),o&&(Hc.fromBufferAttribute(o,a),Oc.fromBufferAttribute(o,l),Bc.fromBufferAttribute(o,c),h.normal=Si.getInterpolation(mr,Vi,Wi,Xi,Hc,Oc,Bc,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Si.getNormal(Vi,Wi,Xi,f.normal),h.face=f}return h}var k=class s extends gn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,m=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,i,o,2),y("x","z","y",1,-1,e,n,-t,i,o,3),y("x","y","z",1,-1,e,t,n,i,r,4),y("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2));function y(g,d,u,_,x,P,A,M,S,H,E){let b=P/S,B=A/H,D=P/2,F=A/2,w=M/2,L=S+1,U=H+1,G=0,X=0,Y=new I;for(let Q=0;Q<U;Q++){let ee=Q*B-F;for(let K=0;K<L;K++){let O=K*b-D;Y[g]=O*_,Y[d]=ee*x,Y[u]=w,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[d]=0,Y[u]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(K/S),f.push(1-Q/H),G+=1}}for(let Q=0;Q<H;Q++)for(let ee=0;ee<S;ee++){let K=p+ee+L*Q,O=p+ee+L*(Q+1),j=p+(ee+1)+L*(Q+1),ce=p+(ee+1)+L*Q;l.push(K,O,ce),l.push(O,j,ce),X+=6}a.addGroup(m,X,E),m+=X,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=as(s[t]);for(let i in n)e[i]=n[i]}return e}function Lf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ch(s){return s.getRenderTarget()===null?s.outputColorSpace:ct.workingColorSpace}var ds={clone:as,merge:en},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ls=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends ls{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qi=-90,Yi=1,va=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(qi,Yi,e,t);i.layers=this.layers,this.add(i);let r=new Ht(qi,Yi,e,t);r.layers=this.layers,this.add(r);let o=new Ht(qi,Yi,e,t);o.layers=this.layers,this.add(o);let a=new Ht(qi,Yi,e,t);a.layers=this.layers,this.add(a);let l=new Ht(qi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new Ht(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,p,m),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},kr=class extends mn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ss,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ds("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===wi?dt:rn),this.texture=new kr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new k(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:ri});r.uniforms.tEquirect.value=t;let o=new q(i,r),a=t.minFilter;return t.minFilter===Os&&(t.minFilter=Pt),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ko=new I,Uf=new I,Nf=new Qe,Rn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ko.subVectors(n,t).cross(Uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ko),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nf.getNormalMatrix(e),i=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Fs,_r=new I,zs=class{constructor(e=new Rn,t=new Rn,n=new Rn,i=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],p=i[7],m=i[8],y=i[9],g=i[10],d=i[11],u=i[12],_=i[13],x=i[14],P=i[15];if(n[0].setComponents(l-r,p-c,d-m,P-u).normalize(),n[1].setComponents(l+r,p+c,d+m,P+u).normalize(),n[2].setComponents(l+o,p+h,d+y,P+_).normalize(),n[3].setComponents(l-o,p-h,d-y,P-_).normalize(),n[4].setComponents(l-a,p-f,d-g,P-x).normalize(),t===Zn)n[5].setComponents(l+a,p+f,d+g,P+x).normalize();else if(t===Ir)n[5].setComponents(a,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_r.x=i.normal.x>0?e.max.x:e.min.x,_r.y=i.normal.y>0?e.max.y:e.min.y,_r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ph(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Hf(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let f=c.array,p=c.usage,m=f.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,f,p),c.onUploadCallback();let g;if(f instanceof Float32Array)g=s.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=s.SHORT;else if(f instanceof Uint32Array)g=s.UNSIGNED_INT;else if(f instanceof Int32Array)g=s.INT;else if(f instanceof Int8Array)g=s.BYTE;else if(f instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,f){let p=h.array,m=h._updateRange,y=h.updateRanges;if(s.bindBuffer(f,c),m.count===-1&&y.length===0&&s.bufferSubData(f,0,p),y.length!==0){for(let g=0,d=y.length;g<d;g++){let u=y[g];t?s.bufferSubData(f,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count):s.bufferSubData(f,u.start*p.BYTES_PER_ELEMENT,p.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?s.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):s.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,i(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var Me=class s extends gn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=e/a,p=t/l,m=[],y=[],g=[],d=[];for(let u=0;u<h;u++){let _=u*p-o;for(let x=0;x<c;x++){let P=x*f-r;y.push(P,-_,0),g.push(0,0,1),d.push(x/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<a;_++){let x=_+c*u,P=_+c*(u+1),A=_+1+c*(u+1),M=_+1+c*u;m.push(x,P,M),m.push(P,A,M)}this.setIndex(m),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ld=`vec3 transformedNormal = objectNormal;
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
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",pd=`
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
}`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,bd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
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
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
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
#endif`,Hd=`struct PhysicalMaterial {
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
}`,Od=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,c0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:Ff,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:Zf,bsdfs:$f,iridescence_fragment:Jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:ed,clipping_planes_vertex:td,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:od,cube_uv_reflection_fragment:ad,defaultnormal_vertex:ld,displacementmap_pars_vertex:cd,displacementmap_vertex:hd,emissivemap_fragment:ud,emissivemap_pars_fragment:fd,colorspace_fragment:dd,colorspace_pars_fragment:pd,envmap_fragment:md,envmap_common_pars_fragment:gd,envmap_pars_fragment:yd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Pd,envmap_vertex:xd,fog_vertex:vd,fog_pars_vertex:Ed,fog_fragment:Md,fog_pars_fragment:Sd,gradientmap_pars_fragment:Td,lightmap_fragment:bd,lightmap_pars_fragment:wd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Ad,lights_pars_begin:Cd,lights_toon_fragment:Ld,lights_toon_pars_fragment:Id,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Nd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:Fd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Vd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:$d,morphcolor_vertex:Jd,morphnormal_vertex:Kd,morphtarget_pars_vertex:jd,morphtarget_vertex:Qd,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:dp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:xp,shadowmap_vertex:vp,shadowmask_pars_fragment:Ep,skinbase_vertex:Mp,skinning_pars_vertex:Sp,skinning_vertex:Tp,skinnormal_vertex:bp,specularmap_fragment:wp,specularmap_pars_fragment:Rp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Ip,uv_pars_vertex:Dp,uv_vertex:Up,worldpos_vertex:Np,background_vert:Hp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:Fp,cube_vert:zp,cube_frag:kp,depth_vert:Gp,depth_frag:Vp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Zp,linedashed_frag:$p,meshbasic_vert:Jp,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:o0,meshphysical_frag:a0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:h0,points_frag:u0,shadow_vert:f0,shadow_frag:d0,sprite_vert:p0,sprite_frag:m0},de={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ln={basic:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new We(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:en([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:en([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new We(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:en([de.points,de.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:en([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:en([de.common,de.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:en([de.sprite,de.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:en([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:en([de.lights,de.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ln.physical={uniforms:en([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var xr={r:0,b:0,g:0};function g0(s,e,t,n,i,r,o){let a=new We(0),l=r===!0?0:1,c,h,f=null,p=0,m=null;function y(d,u){let _=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?t:e).get(x)),x===null?g(a,l):x&&x.isColor&&(g(x,1),_=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===to)?(h===void 0&&(h=new q(new k(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:as(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ct.getTransfer(x.colorSpace)!==vt,(f!==x||p!==x.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,p=x.version,m=s.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new q(new Me(2,2),new on({name:"BackgroundMaterial",uniforms:as(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,m=s.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function g(d,u){d.getRGB(xr,Ch(s)),n.buffers.color.setClear(xr.r,xr.g,xr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(d,u=1){a.set(d),l=u,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,g(a,l)},render:y}}function y0(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=d(null),c=l,h=!1;function f(w,L,U,G,X){let Y=!1;if(o){let Q=g(G,U,L);c!==Q&&(c=Q,m(c.object)),Y=u(w,G,U,X),Y&&_(w,G,U,X)}else{let Q=L.wireframe===!0;(c.geometry!==G.id||c.program!==U.id||c.wireframe!==Q)&&(c.geometry=G.id,c.program=U.id,c.wireframe=Q,Y=!0)}X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,H(w,L,U,G),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function p(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(w){return n.isWebGL2?s.bindVertexArray(w):r.bindVertexArrayOES(w)}function y(w){return n.isWebGL2?s.deleteVertexArray(w):r.deleteVertexArrayOES(w)}function g(w,L,U){let G=U.wireframe===!0,X=a[w.id];X===void 0&&(X={},a[w.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let Q=Y[G];return Q===void 0&&(Q=d(p()),Y[G]=Q),Q}function d(w){let L=[],U=[],G=[];for(let X=0;X<i;X++)L[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:G,object:w,attributes:{},index:null}}function u(w,L,U,G){let X=c.attributes,Y=L.attributes,Q=0,ee=U.getAttributes();for(let K in ee)if(ee[K].location>=0){let j=X[K],ce=Y[K];if(ce===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),j===void 0||j.attribute!==ce||ce&&j.data!==ce.data)return!0;Q++}return c.attributesNum!==Q||c.index!==G}function _(w,L,U,G){let X={},Y=L.attributes,Q=0,ee=U.getAttributes();for(let K in ee)if(ee[K].location>=0){let j=Y[K];j===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));let ce={};ce.attribute=j,j&&j.data&&(ce.data=j.data),X[K]=ce,Q++}c.attributes=X,c.attributesNum=Q,c.index=G}function x(){let w=c.newAttributes;for(let L=0,U=w.length;L<U;L++)w[L]=0}function P(w){A(w,0)}function A(w,L){let U=c.newAttributes,G=c.enabledAttributes,X=c.attributeDivisors;U[w]=1,G[w]===0&&(s.enableVertexAttribArray(w),G[w]=1),X[w]!==L&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,L),X[w]=L)}function M(){let w=c.newAttributes,L=c.enabledAttributes;for(let U=0,G=L.length;U<G;U++)L[U]!==w[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function S(w,L,U,G,X,Y,Q){Q===!0?s.vertexAttribIPointer(w,L,U,X,Y):s.vertexAttribPointer(w,L,U,G,X,Y)}function H(w,L,U,G){if(n.isWebGL2===!1&&(w.isInstancedMesh||G.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let X=G.attributes,Y=U.getAttributes(),Q=L.defaultAttributeValues;for(let ee in Y){let K=Y[ee];if(K.location>=0){let O=X[ee];if(O===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let j=O.normalized,ce=O.itemSize,_e=t.get(O);if(_e===void 0)continue;let me=_e.buffer,He=_e.type,Oe=_e.bytesPerElement,Ae=n.isWebGL2===!0&&(He===s.INT||He===s.UNSIGNED_INT||O.gpuType===yh);if(O.isInterleavedBufferAttribute){let ze=O.data,V=ze.stride,xt=O.offset;if(ze.isInstancedInterleavedBuffer){for(let be=0;be<K.locationSize;be++)A(K.location+be,ze.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ze.meshPerAttribute*ze.count)}else for(let be=0;be<K.locationSize;be++)P(K.location+be);s.bindBuffer(s.ARRAY_BUFFER,me);for(let be=0;be<K.locationSize;be++)S(K.location+be,ce/K.locationSize,He,j,V*Oe,(xt+ce/K.locationSize*be)*Oe,Ae)}else{if(O.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)A(K.location+ze,O.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ze=0;ze<K.locationSize;ze++)P(K.location+ze);s.bindBuffer(s.ARRAY_BUFFER,me);for(let ze=0;ze<K.locationSize;ze++)S(K.location+ze,ce/K.locationSize,He,j,ce*Oe,ce/K.locationSize*ze*Oe,Ae)}}else if(Q!==void 0){let j=Q[ee];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(K.location,j);break;case 3:s.vertexAttrib3fv(K.location,j);break;case 4:s.vertexAttrib4fv(K.location,j);break;default:s.vertexAttrib1fv(K.location,j)}}}}M()}function E(){D();for(let w in a){let L=a[w];for(let U in L){let G=L[U];for(let X in G)y(G[X].object),delete G[X];delete L[U]}delete a[w]}}function b(w){if(a[w.id]===void 0)return;let L=a[w.id];for(let U in L){let G=L[U];for(let X in G)y(G[X].object),delete G[X];delete L[U]}delete a[w.id]}function B(w){for(let L in a){let U=a[L];if(U[w.id]===void 0)continue;let G=U[w.id];for(let X in G)y(G[X].object),delete G[X];delete U[w.id]}}function D(){F(),h=!0,c!==l&&(c=l,m(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:D,resetDefaultState:F,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:P,disableUnusedAttributes:M}}function _0(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,f){s.drawArrays(r,h,f),t.update(f,r,1)}function l(h,f,p){if(p===0)return;let m,y;if(i)m=s,y="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,h,f,p),t.update(f,r,p)}function c(h,f,p){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<p;y++)this.render(h[y],f[y]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function x0(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),d=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),u=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,P=o||e.has("OES_texture_float"),A=x&&P,M=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:d,maxVaryings:u,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:P,floatVertexTextures:A,maxSamples:M}}function v0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Rn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||i;return i=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,m){let y=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=s.get(f);if(!i||y===null||y.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,x=_*4,P=u.clippingState||null;l.value=P,P=h(y,p,x,m);for(let A=0;A!==x;++A)P[A]=t[A];u.clippingState=P,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,m,y){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,y!==!0||d===null){let u=m+g*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<u)&&(d=new Float32Array(u));for(let x=0,P=m;x!==g;++x,P+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(d,P),d[P+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function E0(s){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=ss:a===fa&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===fa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ea(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ma=class extends ls{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qi=4,Fc=[.125,.215,.35,.446,.526,.582],Mi=20,jo=new Ma,zc=new We,Qo=null,ea=0,ta=0,vi=(1+Math.sqrt(5))/2,Zi=1/vi,kc=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,vi,Zi),new I(0,vi,-Zi),new I(Zi,0,vi),new I(-Zi,0,vi),new I(vi,Zi,0),new I(-vi,Zi,0)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Qo=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo,ea,ta),e.scissorTest=!1,vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qo=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Ri,format:dn,colorSpace:Jn,depthBuffer:!1},i=Gc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M0(r)),this._blurMaterial=S0(r,e,t)}return i}_compileMaterial(e){let t=new q(this._lodPlanes[0],e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,n,i){let a=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(zc),h.toneMapping=In,h.autoClear=!1;let m=new lt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),y=new q(new k,m),g=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,g=!0):(m.color.copy(zc),g=!0);for(let u=0;u<6;u++){let _=u%3;_===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):_===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let x=this._cubeSize;vr(i,_*x,u>2?x:0,x,x),h.setRenderTarget(i),g&&h.render(y,a),h.render(e,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ss||e.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new q(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,jo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=kc[(i-1)%kc.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new q(this._lodPlanes[i],c),p=c.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),g=r/y,d=isFinite(r)?1+Math.floor(h*g):Mi;d>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Mi}`);let u=[],_=0;for(let S=0;S<Mi;++S){let H=S/g,E=Math.exp(-H*H/2);u.push(E),S===0?_+=E:S<d&&(_+=2*E)}for(let S=0;S<u.length;S++)u[S]=u[S]/_;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=y,p.mipInt.value=x-n;let P=this._sizeLods[i],A=3*P*(i>x-Qi?i-x+Qi:0),M=4*(this._cubeSize-P);vr(t,A,M,3*P,2*P),l.setRenderTarget(t),l.render(f,jo)}};function M0(s){let e=[],t=[],n=[],i=s,r=s-Qi+1+Fc.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Qi?l=Fc[o-s+Qi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,y=6,g=3,d=2,u=1,_=new Float32Array(g*y*m),x=new Float32Array(d*y*m),P=new Float32Array(u*y*m);for(let M=0;M<m;M++){let S=M%3*2/3-1,H=M>2?0:-1,E=[S,H,0,S+2/3,H,0,S+2/3,H+1,0,S,H,0,S+2/3,H+1,0,S,H+1,0];_.set(E,g*y*M),x.set(p,d*y*M);let b=[M,M,M,M,M,M];P.set(b,u*y*M)}let A=new gn;A.setAttribute("position",new pn(_,g)),A.setAttribute("uv",new pn(x,d)),A.setAttribute("faceIndex",new pn(P,u)),e.push(A),i>Qi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gc(s,e,t){let n=new nn(s,e,t);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function S0(s,e,t){let n=new Float32Array(Mi),i=new I(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Vc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Wc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function T0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ua||l===fa,h=l===ss||l===rs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new Gr(s)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&i(f)){t===null&&(t=new Gr(s));let p=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function b0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function w0(s,e,t,n){let i={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);for(let y in p.morphAttributes){let g=p.morphAttributes[y];for(let d=0,u=g.length;d<u;d++)e.remove(g[d])}p.removeEventListener("dispose",o),delete i[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let y in p)e.update(p[y],s.ARRAY_BUFFER);let m=f.morphAttributes;for(let y in m){let g=m[y];for(let d=0,u=g.length;d<u;d++)e.update(g[d],s.ARRAY_BUFFER)}}function c(f){let p=[],m=f.index,y=f.attributes.position,g=0;if(m!==null){let _=m.array;g=m.version;for(let x=0,P=_.length;x<P;x+=3){let A=_[x+0],M=_[x+1],S=_[x+2];p.push(A,M,M,S,S,A)}}else if(y!==void 0){let _=y.array;g=y.version;for(let x=0,P=_.length/3-1;x<P;x+=3){let A=x+0,M=x+1,S=x+2;p.push(A,M,M,S,S,A)}}else return;let d=new(Rh(p)?zr:Fr)(p,1);d.version=g;let u=r.get(f);u&&e.remove(u),r.set(f,d)}function h(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function R0(s,e,t,n){let i=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,y){s.drawElements(r,y,a,m*l),t.update(y,r,1)}function f(m,y,g){if(g===0)return;let d,u;if(i)d=s,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[u](r,y,a,m*l,g),t.update(y,r,g)}function p(m,y,g){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<g;u++)this.render(m[u]/l,y[u]);else{d.multiDrawElementsWEBGL(r,y,0,a,m,0,g);let u=0;for(let _=0;_<g;_++)u+=y[_];t.update(u,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function A0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function C0(s,e){return s[0]-e[0]}function P0(s,e){return Math.abs(e[1])-Math.abs(s[1])}function L0(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new pt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==y){let w=function(){D.dispose(),r.delete(h),h.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,P=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],H=0;_===!0&&(H=1),x===!0&&(H=2),P===!0&&(H=3);let E=h.attributes.position.count*H,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let B=new Float32Array(E*b*4*y),D=new Hr(B,E,b,y);D.type=si,D.needsUpdate=!0;let F=H*4;for(let L=0;L<y;L++){let U=A[L],G=M[L],X=S[L],Y=E*b*4*L;for(let Q=0;Q<U.count;Q++){let ee=Q*F;_===!0&&(o.fromBufferAttribute(U,Q),B[Y+ee+0]=o.x,B[Y+ee+1]=o.y,B[Y+ee+2]=o.z,B[Y+ee+3]=0),x===!0&&(o.fromBufferAttribute(G,Q),B[Y+ee+4]=o.x,B[Y+ee+5]=o.y,B[Y+ee+6]=o.z,B[Y+ee+7]=0),P===!0&&(o.fromBufferAttribute(X,Q),B[Y+ee+8]=o.x,B[Y+ee+9]=o.y,B[Y+ee+10]=o.z,B[Y+ee+11]=X.itemSize===4?o.w:1)}}g={count:y,texture:D,size:new pe(E,b)},r.set(h,g),h.addEventListener("dispose",w)}let d=0;for(let _=0;_<p.length;_++)d+=p[_];let u=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(s,"morphTargetBaseInfluence",u),f.getUniforms().setValue(s,"morphTargetInfluences",p),f.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}else{let m=p===void 0?0:p.length,y=n[h.id];if(y===void 0||y.length!==m){y=[];for(let x=0;x<m;x++)y[x]=[x,0];n[h.id]=y}for(let x=0;x<m;x++){let P=y[x];P[0]=x,P[1]=p[x]}y.sort(P0);for(let x=0;x<8;x++)x<m&&y[x][1]?(a[x][0]=y[x][0],a[x][1]=y[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(C0);let g=h.morphAttributes.position,d=h.morphAttributes.normal,u=0;for(let x=0;x<8;x++){let P=a[x],A=P[0],M=P[1];A!==Number.MAX_SAFE_INTEGER&&M?(g&&h.getAttribute("morphTarget"+x)!==g[A]&&h.setAttribute("morphTarget"+x,g[A]),d&&h.getAttribute("morphNormal"+x)!==d[A]&&h.setAttribute("morphNormal"+x,d[A]),i[x]=M,u+=M):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),d&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(s,"morphTargetBaseInfluence",_),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function I0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Vr=class extends mn{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:bi,h!==bi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=ii),n===void 0&&h===os&&(n=Ti),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lh=new mn,Ih=new Vr(1,1);Ih.compareFunction=wh;var Dh=new Hr,Uh=new _a,Nh=new kr,Xc=[],qc=[],Yc=new Float32Array(16),Zc=new Float32Array(9),$c=new Float32Array(4);function ps(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Xc[i];if(r===void 0&&(r=new Float32Array(i),Xc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function io(s,e){let t=qc[e];t===void 0&&(t=new Int32Array(e),qc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function D0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function U0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function N0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function H0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function O0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Bt(t,n))return;$c.set(n),s.uniformMatrix2fv(this.addr,!1,$c),Ft(t,n)}}function B0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Bt(t,n))return;Zc.set(n),s.uniformMatrix3fv(this.addr,!1,Zc),Ft(t,n)}}function F0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Bt(t,n))return;Yc.set(n),s.uniformMatrix4fv(this.addr,!1,Yc),Ft(t,n)}}function z0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function k0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function G0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function V0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function W0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function X0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function Z0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Ih:Lh;t.setTexture2D(e||r,i)}function $0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Uh,i)}function J0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Nh,i)}function K0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dh,i)}function j0(s){switch(s){case 5126:return D0;case 35664:return U0;case 35665:return N0;case 35666:return H0;case 35674:return O0;case 35675:return B0;case 35676:return F0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(s,e){s.uniform1fv(this.addr,e)}function em(s,e){let t=ps(e,this.size,2);s.uniform2fv(this.addr,t)}function tm(s,e){let t=ps(e,this.size,3);s.uniform3fv(this.addr,t)}function nm(s,e){let t=ps(e,this.size,4);s.uniform4fv(this.addr,t)}function im(s,e){let t=ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sm(s,e){let t=ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rm(s,e){let t=ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function om(s,e){s.uniform1iv(this.addr,e)}function am(s,e){s.uniform2iv(this.addr,e)}function lm(s,e){s.uniform3iv(this.addr,e)}function cm(s,e){s.uniform4iv(this.addr,e)}function hm(s,e){s.uniform1uiv(this.addr,e)}function um(s,e){s.uniform2uiv(this.addr,e)}function fm(s,e){s.uniform3uiv(this.addr,e)}function dm(s,e){s.uniform4uiv(this.addr,e)}function pm(s,e,t){let n=this.cache,i=e.length,r=io(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Lh,r[o])}function mm(s,e,t){let n=this.cache,i=e.length,r=io(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Uh,r[o])}function gm(s,e,t){let n=this.cache,i=e.length,r=io(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Nh,r[o])}function ym(s,e,t){let n=this.cache,i=e.length,r=io(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Dh,r[o])}function _m(s){switch(s){case 5126:return Q0;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return ym}}var Sa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j0(t.type)}},Ta=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_m(t.type)}},ba=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},na=/(\w+)(\])?(\[|\.)?/g;function Jc(s,e){s.seq.push(e),s.map[e.id]=e}function xm(s,e,t){let n=s.name,i=n.length;for(na.lastIndex=0;;){let r=na.exec(n),o=na.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Jc(t,c===void 0?new Sa(a,s,e):new Ta(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new ba(a),Jc(t,f)),t=f}}}var is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);xm(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Kc(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var vm=37297,Em=0;function Mm(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Sm(s){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(s),n;switch(e===t?n="":e===Lr&&t===Pr?n="LinearDisplayP3ToLinearSRGB":e===Pr&&t===Lr&&(n="LinearSRGBToLinearDisplayP3"),s){case Jn:case no:return[n,"LinearTransferOETF"];case dt:case il:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function jc(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Mm(s.getShaderSource(e),o)}else return i}function Tm(s,e){let t=Sm(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bm(s,e){let t;switch(e){case Vu:t="Linear";break;case Wu:t="Reinhard";break;case Xu:t="OptimizedCineon";break;case qu:t="ACESFilmic";break;case Zu:t="AgX";break;case Yu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function wm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(es).join(`
`)}function Am(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function es(s){return s!==""}function Qc(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function wa(s){return s.replace(Pm,Im)}var Lm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Im(s,e){let t=Ze[e];if(t===void 0){let n=Lm.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wa(t)}var Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(s){return s.replace(Dm,Um)}function Um(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===yu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case to:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Om(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function Bm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case mh:e="ENVMAP_BLENDING_MULTIPLY";break;case ku:e="ENVMAP_BLENDING_MIX";break;case Gu:e="ENVMAP_BLENDING_ADD";break}return e}function Fm(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function zm(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nm(t),c=Hm(t),h=Om(t),f=Bm(t),p=Fm(t),m=t.isWebGL2?"":wm(t),y=Rm(t),g=Am(r),d=i.createProgram(),u,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),u.length>0&&(u+=`
`),_=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),_.length>0&&(_+=`
`)):(u=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),_=[m,nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ze.tonemapping_pars_fragment:"",t.toneMapping!==In?bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Tm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),o=wa(o),o=Qc(o,t),o=eh(o,t),a=wa(a),a=Qc(a,t),a=eh(a,t),o=th(o),a=th(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let P=x+u+o,A=x+_+a,M=Kc(i,i.VERTEX_SHADER,P),S=Kc(i,i.FRAGMENT_SHADER,A);i.attachShader(d,M),i.attachShader(d,S),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function H(D){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(d).trim(),w=i.getShaderInfoLog(M).trim(),L=i.getShaderInfoLog(S).trim(),U=!0,G=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,M,S);else{let X=jc(i,M,"vertex"),Y=jc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Program Info Log: `+F+`
`+X+`
`+Y)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(w===""||L==="")&&(G=!1);G&&(D.diagnostics={runnable:U,programLog:F,vertexShader:{log:w,prefix:u},fragmentShader:{log:L,prefix:_}})}i.deleteShader(M),i.deleteShader(S),E=new is(i,d),b=Cm(i,d)}let E;this.getUniforms=function(){return E===void 0&&H(this),E};let b;this.getAttributes=function(){return b===void 0&&H(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(d,vm)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Em++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=S,this}var km=0,Ra=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Aa(e),t.set(e,n)),n}},Aa=class{constructor(e){this.id=km++,this.code=e,this.usedTimes=0}};function Gm(s,e,t,n,i,r,o){let a=new Br,l=new Ra,c=[],h=i.isWebGL2,f=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return E===0?"uv":`uv${E}`}function d(E,b,B,D,F){let w=D.fog,L=F.geometry,U=E.isMeshStandardMaterial?D.environment:null,G=(E.isMeshStandardMaterial?t:e).get(E.envMap||U),X=G&&G.mapping===to?G.image.height:null,Y=y[E.type];E.precision!==null&&(m=i.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=Q!==void 0?Q.length:0,K=0;L.morphAttributes.position!==void 0&&(K=1),L.morphAttributes.normal!==void 0&&(K=2),L.morphAttributes.color!==void 0&&(K=3);let O,j,ce,_e;if(Y){let Kt=Ln[Y];O=Kt.vertexShader,j=Kt.fragmentShader}else O=E.vertexShader,j=E.fragmentShader,l.update(E),ce=l.getVertexShaderID(E),_e=l.getFragmentShaderID(E);let me=s.getRenderTarget(),He=F.isInstancedMesh===!0,Oe=F.isBatchedMesh===!0,Ae=!!E.map,ze=!!E.matcap,V=!!G,xt=!!E.aoMap,be=!!E.lightMap,Be=!!E.bumpMap,Ee=!!E.normalMap,it=!!E.displacementMap,Ue=!!E.emissiveMap,C=!!E.metalnessMap,T=!!E.roughnessMap,W=E.anisotropy>0,ne=E.clearcoat>0,ie=E.iridescence>0,se=E.sheen>0,ue=E.transmission>0,oe=W&&!!E.anisotropyMap,xe=ne&&!!E.clearcoatMap,Pe=ne&&!!E.clearcoatNormalMap,De=ne&&!!E.clearcoatRoughnessMap,te=ie&&!!E.iridescenceMap,tt=ie&&!!E.iridescenceThicknessMap,et=se&&!!E.sheenColorMap,Ve=se&&!!E.sheenRoughnessMap,Ie=!!E.specularMap,Te=!!E.specularColorMap,Ye=!!E.specularIntensityMap,at=ue&&!!E.transmissionMap,At=ue&&!!E.thicknessMap,Ke=!!E.gradientMap,fe=!!E.alphaMap,N=E.alphaTest>0,ge=!!E.alphaHash,ye=!!E.extensions,ke=!!L.attributes.uv1,Ne=!!L.attributes.uv2,mt=!!L.attributes.uv3,gt=In;return E.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(gt=s.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:E.type,shaderName:E.name,vertexShader:O,fragmentShader:j,defines:E.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Oe,instancing:He,instancingColor:He&&F.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Jn,map:Ae,matcap:ze,envMap:V,envMapMode:V&&G.mapping,envMapCubeUVHeight:X,aoMap:xt,lightMap:be,bumpMap:Be,normalMap:Ee,displacementMap:p&&it,emissiveMap:Ue,normalMapObjectSpace:Ee&&E.normalMapType===af,normalMapTangentSpace:Ee&&E.normalMapType===bh,metalnessMap:C,roughnessMap:T,anisotropy:W,anisotropyMap:oe,clearcoat:ne,clearcoatMap:xe,clearcoatNormalMap:Pe,clearcoatRoughnessMap:De,iridescence:ie,iridescenceMap:te,iridescenceThicknessMap:tt,sheen:se,sheenColorMap:et,sheenRoughnessMap:Ve,specularMap:Ie,specularColorMap:Te,specularIntensityMap:Ye,transmission:ue,transmissionMap:at,thicknessMap:At,gradientMap:Ke,opaque:E.transparent===!1&&E.blending===ts,alphaMap:fe,alphaTest:N,alphaHash:ge,combine:E.combine,mapUv:Ae&&g(E.map.channel),aoMapUv:xt&&g(E.aoMap.channel),lightMapUv:be&&g(E.lightMap.channel),bumpMapUv:Be&&g(E.bumpMap.channel),normalMapUv:Ee&&g(E.normalMap.channel),displacementMapUv:it&&g(E.displacementMap.channel),emissiveMapUv:Ue&&g(E.emissiveMap.channel),metalnessMapUv:C&&g(E.metalnessMap.channel),roughnessMapUv:T&&g(E.roughnessMap.channel),anisotropyMapUv:oe&&g(E.anisotropyMap.channel),clearcoatMapUv:xe&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:et&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(E.sheenRoughnessMap.channel),specularMapUv:Ie&&g(E.specularMap.channel),specularColorMapUv:Te&&g(E.specularColorMap.channel),specularIntensityMapUv:Ye&&g(E.specularIntensityMap.channel),transmissionMapUv:at&&g(E.transmissionMap.channel),thicknessMapUv:At&&g(E.thicknessMap.channel),alphaMapUv:fe&&g(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||W),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:Ne,vertexUv3s:mt,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Ae||fe),fog:!!w,useFog:E.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ot,flipSided:E.side===Vt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:ye&&E.extensions.derivatives===!0,extensionFragDepth:ye&&E.extensions.fragDepth===!0,extensionDrawBuffers:ye&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function u(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)b.push(B),b.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(_(b,E),x(b,E),b.push(s.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function x(E,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function P(E){let b=y[E.type],B;if(b){let D=Ln[b];B=ds.clone(D.uniforms)}else B=E.uniforms;return B}function A(E,b){let B;for(let D=0,F=c.length;D<F;D++){let w=c[D];if(w.cacheKey===b){B=w,++B.usedTimes;break}}return B===void 0&&(B=new zm(s,b,E,r),c.push(B)),B}function M(E){if(--E.usedTimes===0){let b=c.indexOf(E);c[b]=c[c.length-1],c.pop(),E.destroy()}}function S(E){l.remove(E)}function H(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:P,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:H}}function Vm(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Wm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ih(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,p,m,y,g,d){let u=s[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:y,renderOrder:f.renderOrder,z:g,group:d},s[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=g,u.group=d),e++,u}function a(f,p,m,y,g,d){let u=o(f,p,m,y,g,d);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):t.push(u)}function l(f,p,m,y,g,d){let u=o(f,p,m,y,g,d);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):t.unshift(u)}function c(f,p){t.length>1&&t.sort(f||Wm),n.length>1&&n.sort(p||ih),i.length>1&&i.sort(p||ih)}function h(){for(let f=e,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Xm(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new sh,s.set(n,[o])):i>=r.length?(o=new sh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function qm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new We};break;case"SpotLight":t={position:new I,direction:new I,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Ym(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Zm=0;function $m(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jm(s,e){let t=new qm,n=Ym(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new St,a=new St;function l(h,f){let p=0,m=0,y=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let g=0,d=0,u=0,_=0,x=0,P=0,A=0,M=0,S=0,H=0,E=0;h.sort($m);let b=f===!0?Math.PI:1;for(let D=0,F=h.length;D<F;D++){let w=h[D],L=w.color,U=w.intensity,G=w.distance,X=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)p+=L.r*U*b,m+=L.g*U*b,y+=L.b*U*b;else if(w.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(w.sh.coefficients[Y],U);E++}else if(w.isDirectionalLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity*b),w.castShadow){let Q=w.shadow,ee=n.get(w);ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=w.shadow.matrix,P++}i.directional[g]=Y,g++}else if(w.isSpotLight){let Y=t.get(w);Y.position.setFromMatrixPosition(w.matrixWorld),Y.color.copy(L).multiplyScalar(U*b),Y.distance=G,Y.coneCos=Math.cos(w.angle),Y.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Y.decay=w.decay,i.spot[u]=Y;let Q=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,Q.updateMatrices(w),w.castShadow&&H++),i.spotLightMatrix[u]=Q.matrix,w.castShadow){let ee=n.get(w);ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.spotShadow[u]=ee,i.spotShadowMap[u]=X,M++}u++}else if(w.isRectAreaLight){let Y=t.get(w);Y.color.copy(L).multiplyScalar(U),Y.halfWidth.set(w.width*.5,0,0),Y.halfHeight.set(0,w.height*.5,0),i.rectArea[_]=Y,_++}else if(w.isPointLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity*b),Y.distance=w.distance,Y.decay=w.decay,w.castShadow){let Q=w.shadow,ee=n.get(w);ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,i.pointShadow[d]=ee,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=w.shadow.matrix,A++}i.point[d]=Y,d++}else if(w.isHemisphereLight){let Y=t.get(w);Y.skyColor.copy(w.color).multiplyScalar(U*b),Y.groundColor.copy(w.groundColor).multiplyScalar(U*b),i.hemi[x]=Y,x++}}_>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=y;let B=i.hash;(B.directionalLength!==g||B.pointLength!==d||B.spotLength!==u||B.rectAreaLength!==_||B.hemiLength!==x||B.numDirectionalShadows!==P||B.numPointShadows!==A||B.numSpotShadows!==M||B.numSpotMaps!==S||B.numLightProbes!==E)&&(i.directional.length=g,i.spot.length=u,i.rectArea.length=_,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=M+S-H,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=H,i.numLightProbes=E,B.directionalLength=g,B.pointLength=d,B.spotLength=u,B.rectAreaLength=_,B.hemiLength=x,B.numDirectionalShadows=P,B.numPointShadows=A,B.numSpotShadows=M,B.numSpotMaps=S,B.numLightProbes=E,i.version=Zm++)}function c(h,f){let p=0,m=0,y=0,g=0,d=0,u=f.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let P=h[_];if(P.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),p++}else if(P.isSpotLight){let A=i.spot[y];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),y++}else if(P.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(u),a.identity(),o.copy(P.matrixWorld),o.premultiply(u),a.extractRotation(o),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(P.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(u),m++}else if(P.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(u),d++}}}return{setup:l,setupView:c,state:i}}function rh(s,e){let t=new Jm(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function l(f){t.setup(n,f)}function c(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Km(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new rh(s,e),t.set(r,[l])):o>=a.length?(l=new rh(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ca=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`;function eg(s,e,t){let n=new zs,i=new pe,r=new pe,o=new pt,a=new Ca({depthPacking:of}),l=new Pa,c={},h=t.maxTextureSize,f={[Un]:Vt,[Vt]:Un,[Ot]:Ot},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:jm,fragmentShader:Qm}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new gn;y.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new q(y,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let u=this.type;this.render=function(M,S,H){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),b=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ri),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=u!==qn&&this.type===qn,w=u===qn&&this.type!==qn;for(let L=0,U=M.length;L<U;L++){let G=M[L],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let Y=X.getFrameExtents();if(i.multiply(Y),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,X.mapSize.y=r.y)),X.map===null||F===!0||w===!0){let ee=this.type!==qn?{minFilter:tn,magFilter:tn}:{};X.map!==null&&X.map.dispose(),X.map=new nn(i.x,i.y,ee),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let Q=X.getViewportCount();for(let ee=0;ee<Q;ee++){let K=X.getViewport(ee);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(o),X.updateMatrices(G,ee),n=X.getFrustum(),P(S,H,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===qn&&_(X,H),X.needsUpdate=!1}u=this.type,d.needsUpdate=!1,s.setRenderTarget(E,b,B)};function _(M,S){let H=e.update(g);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nn(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(S,null,H,p,g,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(S,null,H,m,g,null)}function x(M,S,H,E){let b=null,B=H.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)b=B;else if(b=H.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=b.uuid,F=S.uuid,w=c[D];w===void 0&&(w={},c[D]=w);let L=w[F];L===void 0&&(L=b.clone(),w[F]=L,S.addEventListener("dispose",A)),b=L}if(b.visible=S.visible,b.wireframe=S.wireframe,E===qn?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:f[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=H}return b}function P(M,S,H,E,b){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===qn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld);let F=e.update(M),w=M.material;if(Array.isArray(w)){let L=F.groups;for(let U=0,G=L.length;U<G;U++){let X=L[U],Y=w[X.materialIndex];if(Y&&Y.visible){let Q=x(M,Y,E,b);M.onBeforeShadow(s,M,S,H,F,Q,X),s.renderBufferDirect(H,null,F,Q,M,X),M.onAfterShadow(s,M,S,H,F,Q,X)}}}else if(w.visible){let L=x(M,w,E,b);M.onBeforeShadow(s,M,S,H,F,L,null),s.renderBufferDirect(H,null,F,L,M,null),M.onAfterShadow(s,M,S,H,F,L,null)}}let D=M.children;for(let F=0,w=D.length;F<w;F++)P(D[F],S,H,E,b)}function A(M){M.target.removeEventListener("dispose",A);for(let H in c){let E=c[H],b=M.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function tg(s,e,t){let n=t.isWebGL2;function i(){let N=!1,ge=new pt,ye=null,ke=new pt(0,0,0,0);return{setMask:function(Ne){ye!==Ne&&!N&&(s.colorMask(Ne,Ne,Ne,Ne),ye=Ne)},setLocked:function(Ne){N=Ne},setClear:function(Ne,mt,gt,zt,Kt){Kt===!0&&(Ne*=zt,mt*=zt,gt*=zt),ge.set(Ne,mt,gt,zt),ke.equals(ge)===!1&&(s.clearColor(Ne,mt,gt,zt),ke.copy(ge))},reset:function(){N=!1,ye=null,ke.set(-1,0,0,0)}}}function r(){let N=!1,ge=null,ye=null,ke=null;return{setTest:function(Ne){Ne?Oe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ne){ge!==Ne&&!N&&(s.depthMask(Ne),ge=Ne)},setFunc:function(Ne){if(ye!==Ne){switch(Ne){case Uu:s.depthFunc(s.NEVER);break;case Nu:s.depthFunc(s.ALWAYS);break;case Hu:s.depthFunc(s.LESS);break;case wr:s.depthFunc(s.LEQUAL);break;case Ou:s.depthFunc(s.EQUAL);break;case Bu:s.depthFunc(s.GEQUAL);break;case Fu:s.depthFunc(s.GREATER);break;case zu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){ke!==Ne&&(s.clearDepth(Ne),ke=Ne)},reset:function(){N=!1,ge=null,ye=null,ke=null}}}function o(){let N=!1,ge=null,ye=null,ke=null,Ne=null,mt=null,gt=null,zt=null,Kt=null;return{setTest:function(yt){N||(yt?Oe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(yt){ge!==yt&&!N&&(s.stencilMask(yt),ge=yt)},setFunc:function(yt,jt,Pn){(ye!==yt||ke!==jt||Ne!==Pn)&&(s.stencilFunc(yt,jt,Pn),ye=yt,ke=jt,Ne=Pn)},setOp:function(yt,jt,Pn){(mt!==yt||gt!==jt||zt!==Pn)&&(s.stencilOp(yt,jt,Pn),mt=yt,gt=jt,zt=Pn)},setLocked:function(yt){N=yt},setClear:function(yt){Kt!==yt&&(s.clearStencil(yt),Kt=yt)},reset:function(){N=!1,ge=null,ye=null,ke=null,Ne=null,mt=null,gt=null,zt=null,Kt=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,f=new WeakMap,p={},m={},y=new WeakMap,g=[],d=null,u=!1,_=null,x=null,P=null,A=null,M=null,S=null,H=null,E=new We(0,0,0),b=0,B=!1,D=null,F=null,w=null,L=null,U=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=Y>=1):Q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=Y>=2);let ee=null,K={},O=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),ce=new pt().fromArray(O),_e=new pt().fromArray(j);function me(N,ge,ye,ke){let Ne=new Uint8Array(4),mt=s.createTexture();s.bindTexture(N,mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let gt=0;gt<ye;gt++)n&&(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)?s.texImage3D(ge,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(ge+gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return mt}let He={};He[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),He[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(He[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),He[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(s.DEPTH_TEST),l.setFunc(wr),Ue(!1),C(zl),Oe(s.CULL_FACE),Ee(ri);function Oe(N){p[N]!==!0&&(s.enable(N),p[N]=!0)}function Ae(N){p[N]!==!1&&(s.disable(N),p[N]=!1)}function ze(N,ge){return m[N]!==ge?(s.bindFramebuffer(N,ge),m[N]=ge,n&&(N===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=ge),N===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=ge)),!0):!1}function V(N,ge){let ye=g,ke=!1;if(N)if(ye=y.get(ge),ye===void 0&&(ye=[],y.set(ge,ye)),N.isWebGLMultipleRenderTargets){let Ne=N.texture;if(ye.length!==Ne.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,gt=Ne.length;mt<gt;mt++)ye[mt]=s.COLOR_ATTACHMENT0+mt;ye.length=Ne.length,ke=!0}}else ye[0]!==s.COLOR_ATTACHMENT0&&(ye[0]=s.COLOR_ATTACHMENT0,ke=!0);else ye[0]!==s.BACK&&(ye[0]=s.BACK,ke=!0);ke&&(t.isWebGL2?s.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function xt(N){return d!==N?(s.useProgram(N),d=N,!0):!1}let be={[Ei]:s.FUNC_ADD,[xu]:s.FUNC_SUBTRACT,[vu]:s.FUNC_REVERSE_SUBTRACT};if(n)be[Vl]=s.MIN,be[Wl]=s.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(be[Vl]=N.MIN_EXT,be[Wl]=N.MAX_EXT)}let Be={[Eu]:s.ZERO,[Mu]:s.ONE,[Su]:s.SRC_COLOR,[ca]:s.SRC_ALPHA,[Cu]:s.SRC_ALPHA_SATURATE,[Ru]:s.DST_COLOR,[bu]:s.DST_ALPHA,[Tu]:s.ONE_MINUS_SRC_COLOR,[ha]:s.ONE_MINUS_SRC_ALPHA,[Au]:s.ONE_MINUS_DST_COLOR,[wu]:s.ONE_MINUS_DST_ALPHA,[Pu]:s.CONSTANT_COLOR,[Lu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,ge,ye,ke,Ne,mt,gt,zt,Kt,yt){if(N===ri){u===!0&&(Ae(s.BLEND),u=!1);return}if(u===!1&&(Oe(s.BLEND),u=!0),N!==_u){if(N!==_||yt!==B){if((x!==Ei||M!==Ei)&&(s.blendEquation(s.FUNC_ADD),x=Ei,M=Ei),yt)switch(N){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $n:s.blendFunc(s.ONE,s.ONE);break;case kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $n:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}P=null,A=null,S=null,H=null,E.set(0,0,0),b=0,_=N,B=yt}return}Ne=Ne||ge,mt=mt||ye,gt=gt||ke,(ge!==x||Ne!==M)&&(s.blendEquationSeparate(be[ge],be[Ne]),x=ge,M=Ne),(ye!==P||ke!==A||mt!==S||gt!==H)&&(s.blendFuncSeparate(Be[ye],Be[ke],Be[mt],Be[gt]),P=ye,A=ke,S=mt,H=gt),(zt.equals(E)===!1||Kt!==b)&&(s.blendColor(zt.r,zt.g,zt.b,Kt),E.copy(zt),b=Kt),_=N,B=!1}function it(N,ge){N.side===Ot?Ae(s.CULL_FACE):Oe(s.CULL_FACE);let ye=N.side===Vt;ge&&(ye=!ye),Ue(ye),N.blending===ts&&N.transparent===!1?Ee(ri):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let ke=N.stencilWrite;c.setTest(ke),ke&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),W(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Oe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function C(N){N!==mu?(Oe(s.CULL_FACE),N!==F&&(N===zl?s.cullFace(s.BACK):N===gu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),F=N}function T(N){N!==w&&(X&&s.lineWidth(N),w=N)}function W(N,ge,ye){N?(Oe(s.POLYGON_OFFSET_FILL),(L!==ge||U!==ye)&&(s.polygonOffset(ge,ye),L=ge,U=ye)):Ae(s.POLYGON_OFFSET_FILL)}function ne(N){N?Oe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function ie(N){N===void 0&&(N=s.TEXTURE0+G-1),ee!==N&&(s.activeTexture(N),ee=N)}function se(N,ge,ye){ye===void 0&&(ee===null?ye=s.TEXTURE0+G-1:ye=ee);let ke=K[ye];ke===void 0&&(ke={type:void 0,texture:void 0},K[ye]=ke),(ke.type!==N||ke.texture!==ge)&&(ee!==ye&&(s.activeTexture(ye),ee=ye),s.bindTexture(N,ge||He[N]),ke.type=N,ke.texture=ge)}function ue(){let N=K[ee];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(N){ce.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function at(N){_e.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),_e.copy(N))}function At(N,ge){let ye=f.get(ge);ye===void 0&&(ye=new WeakMap,f.set(ge,ye));let ke=ye.get(N);ke===void 0&&(ke=s.getUniformBlockIndex(ge,N.name),ye.set(N,ke))}function Ke(N,ge){let ke=f.get(ge).get(N);h.get(ge)!==ke&&(s.uniformBlockBinding(ge,ke,N.__bindingPointIndex),h.set(ge,ke))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},ee=null,K={},m={},y=new WeakMap,g=[],d=null,u=!1,_=null,x=null,P=null,A=null,M=null,S=null,H=null,E=new We(0,0,0),b=0,B=!1,D=null,F=null,w=null,L=null,U=null,ce.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Oe,disable:Ae,bindFramebuffer:ze,drawBuffers:V,useProgram:xt,setBlending:Ee,setMaterial:it,setFlipSided:Ue,setCullFace:C,setLineWidth:T,setPolygonOffset:W,setScissorTest:ne,activeTexture:ie,bindTexture:se,unbindTexture:ue,compressedTexImage2D:oe,compressedTexImage3D:xe,texImage2D:Ie,texImage3D:Te,updateUBOMapping:At,uniformBlockBinding:Ke,texStorage2D:et,texStorage3D:Ve,texSubImage2D:Pe,texSubImage3D:De,compressedTexSubImage2D:te,compressedTexSubImage3D:tt,scissor:Ye,viewport:at,reset:fe}}function ng(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,T){return m?new OffscreenCanvas(C,T):Bs("canvas")}function g(C,T,W,ne){let ie=1;if((C.width>ne||C.height>ne)&&(ie=ne/Math.max(C.width,C.height)),ie<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let se=T?ga:Math.floor,ue=se(ie*C.width),oe=se(ie*C.height);f===void 0&&(f=y(ue,oe));let xe=W?y(ue,oe):f;return xe.width=ue,xe.height=oe,xe.getContext("2d").drawImage(C,0,0,ue,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+ue+"x"+oe+")."),xe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function d(C){return Mc(C.width)&&Mc(C.height)}function u(C){return a?!1:C.wrapS!==fn||C.wrapT!==fn||C.minFilter!==tn&&C.minFilter!==Pt}function _(C,T){return C.generateMipmaps&&T&&C.minFilter!==tn&&C.minFilter!==Pt}function x(C){s.generateMipmap(C)}function P(C,T,W,ne,ie=!1){if(a===!1)return T;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se=T;if(T===s.RED&&(W===s.FLOAT&&(se=s.R32F),W===s.HALF_FLOAT&&(se=s.R16F),W===s.UNSIGNED_BYTE&&(se=s.R8)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.R8UI),W===s.UNSIGNED_SHORT&&(se=s.R16UI),W===s.UNSIGNED_INT&&(se=s.R32UI),W===s.BYTE&&(se=s.R8I),W===s.SHORT&&(se=s.R16I),W===s.INT&&(se=s.R32I)),T===s.RG&&(W===s.FLOAT&&(se=s.RG32F),W===s.HALF_FLOAT&&(se=s.RG16F),W===s.UNSIGNED_BYTE&&(se=s.RG8)),T===s.RGBA){let ue=ie?Cr:ct.getTransfer(ne);W===s.FLOAT&&(se=s.RGBA32F),W===s.HALF_FLOAT&&(se=s.RGBA16F),W===s.UNSIGNED_BYTE&&(se=ue===vt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function A(C,T,W){return _(C,W)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==Pt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function M(C){return C===tn||C===Xl||C===wo?s.NEAREST:s.LINEAR}function S(C){let T=C.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&h.delete(T)}function H(C){let T=C.target;T.removeEventListener("dispose",H),B(T)}function E(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,ne=p.get(W);if(ne){let ie=ne[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(C),Object.keys(ne).length===0&&p.delete(W)}n.remove(C)}function b(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let W=C.source,ne=p.get(W);delete ne[T.__cacheKey],o.memory.textures--}function B(C){let T=C.texture,W=n.get(C),ne=n.get(T);if(ne.__webglTexture!==void 0&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(W.__webglFramebuffer[ie]))for(let se=0;se<W.__webglFramebuffer[ie].length;se++)s.deleteFramebuffer(W.__webglFramebuffer[ie][se]);else s.deleteFramebuffer(W.__webglFramebuffer[ie]);W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer[ie])}else{if(Array.isArray(W.__webglFramebuffer))for(let ie=0;ie<W.__webglFramebuffer.length;ie++)s.deleteFramebuffer(W.__webglFramebuffer[ie]);else s.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&s.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ie=0;ie<W.__webglColorRenderbuffer.length;ie++)W.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(W.__webglColorRenderbuffer[ie]);W.__webglDepthRenderbuffer&&s.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ie=0,se=T.length;ie<se;ie++){let ue=n.get(T[ie]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(T[ie])}n.remove(T),n.remove(C)}let D=0;function F(){D=0}function w(){let C=D;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C}function L(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function U(C,T){let W=n.get(C);if(C.isVideoTexture&&it(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,C,T);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function G(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ce(W,C,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function X(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ce(W,C,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function Y(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){_e(W,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let Q={[ai]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},ee={[tn]:s.NEAREST,[Xl]:s.NEAREST_MIPMAP_NEAREST,[wo]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[$u]:s.LINEAR_MIPMAP_NEAREST,[Os]:s.LINEAR_MIPMAP_LINEAR},K={[lf]:s.NEVER,[pf]:s.ALWAYS,[cf]:s.LESS,[wh]:s.LEQUAL,[hf]:s.EQUAL,[df]:s.GEQUAL,[uf]:s.GREATER,[ff]:s.NOTEQUAL};function O(C,T,W){if(W?(s.texParameteri(C,s.TEXTURE_WRAP_S,Q[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Q[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Q[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ee[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ee[T.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(T.wrapS!==fn||T.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,M(T.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,M(T.minFilter)),T.minFilter!==tn&&T.minFilter!==Pt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===tn||T.minFilter!==wo&&T.minFilter!==Os||T.type===si&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===Ri&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(s.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function j(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",S));let ne=T.source,ie=p.get(ne);ie===void 0&&(ie={},p.set(ne,ie));let se=L(T);if(se!==C.__cacheKey){ie[se]===void 0&&(ie[se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[se].usedTimes++;let ue=ie[C.__cacheKey];ue!==void 0&&(ie[C.__cacheKey].usedTimes--,ue.usedTimes===0&&b(T)),C.__cacheKey=se,C.__webglTexture=ie[se].texture}return W}function ce(C,T,W){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let ie=j(C,T),se=T.source;t.bindTexture(ne,C.__webglTexture,s.TEXTURE0+W);let ue=n.get(se);if(se.version!==ue.__version||ie===!0){t.activeTexture(s.TEXTURE0+W);let oe=ct.getPrimaries(ct.workingColorSpace),xe=T.colorSpace===rn?null:ct.getPrimaries(T.colorSpace),Pe=T.colorSpace===rn||oe===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let De=u(T)&&d(T.image)===!1,te=g(T.image,De,!1,i.maxTextureSize);te=Ue(T,te);let tt=d(te)||a,et=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type),Ie=P(T.internalFormat,et,Ve,T.colorSpace,T.isVideoTexture);O(ne,T,tt);let Te,Ye=T.mipmaps,at=a&&T.isVideoTexture!==!0&&Ie!==Sh,At=ue.__version===void 0||ie===!0,Ke=A(T,te,tt);if(T.isDepthTexture)Ie=s.DEPTH_COMPONENT,a?T.type===si?Ie=s.DEPTH_COMPONENT32F:T.type===ii?Ie=s.DEPTH_COMPONENT24:T.type===Ti?Ie=s.DEPTH24_STENCIL8:Ie=s.DEPTH_COMPONENT16:T.type===si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===bi&&Ie===s.DEPTH_COMPONENT&&T.type!==nl&&T.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=ii,Ve=r.convert(T.type)),T.format===os&&Ie===s.DEPTH_COMPONENT&&(Ie=s.DEPTH_STENCIL,T.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ti,Ve=r.convert(T.type))),At&&(at?t.texStorage2D(s.TEXTURE_2D,1,Ie,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Ie,te.width,te.height,0,et,Ve,null));else if(T.isDataTexture)if(Ye.length>0&&tt){at&&At&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,N=Ye.length;fe<N;fe++)Te=Ye[fe],at?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Te.width,Te.height,et,Ve,Te.data):t.texImage2D(s.TEXTURE_2D,fe,Ie,Te.width,Te.height,0,et,Ve,Te.data);T.generateMipmaps=!1}else at?(At&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,te.width,te.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,et,Ve,te.data)):t.texImage2D(s.TEXTURE_2D,0,Ie,te.width,te.height,0,et,Ve,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ie,Ye[0].width,Ye[0].height,te.depth);for(let fe=0,N=Ye.length;fe<N;fe++)Te=Ye[fe],T.format!==dn?et!==null?at?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,te.depth,et,Te.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Ie,Te.width,Te.height,te.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,te.depth,et,Ve,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Ie,Te.width,Te.height,te.depth,0,et,Ve,Te.data)}else{at&&At&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,N=Ye.length;fe<N;fe++)Te=Ye[fe],T.format!==dn?et!==null?at?t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Te.width,Te.height,et,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Ie,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Te.width,Te.height,et,Ve,Te.data):t.texImage2D(s.TEXTURE_2D,fe,Ie,Te.width,Te.height,0,et,Ve,Te.data)}else if(T.isDataArrayTexture)at?(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ie,te.width,te.height,te.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,et,Ve,te.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,te.width,te.height,te.depth,0,et,Ve,te.data);else if(T.isData3DTexture)at?(At&&t.texStorage3D(s.TEXTURE_3D,Ke,Ie,te.width,te.height,te.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,et,Ve,te.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,te.width,te.height,te.depth,0,et,Ve,te.data);else if(T.isFramebufferTexture){if(At)if(at)t.texStorage2D(s.TEXTURE_2D,Ke,Ie,te.width,te.height);else{let fe=te.width,N=te.height;for(let ge=0;ge<Ke;ge++)t.texImage2D(s.TEXTURE_2D,ge,Ie,fe,N,0,et,Ve,null),fe>>=1,N>>=1}}else if(Ye.length>0&&tt){at&&At&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,N=Ye.length;fe<N;fe++)Te=Ye[fe],at?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,et,Ve,Te):t.texImage2D(s.TEXTURE_2D,fe,Ie,et,Ve,Te);T.generateMipmaps=!1}else at?(At&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,te.width,te.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,et,Ve,te)):t.texImage2D(s.TEXTURE_2D,0,Ie,et,Ve,te);_(T,tt)&&x(ne),ue.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function _e(C,T,W){if(T.image.length!==6)return;let ne=j(C,T),ie=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let se=n.get(ie);if(ie.version!==se.__version||ne===!0){t.activeTexture(s.TEXTURE0+W);let ue=ct.getPrimaries(ct.workingColorSpace),oe=T.colorSpace===rn?null:ct.getPrimaries(T.colorSpace),xe=T.colorSpace===rn||ue===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,De=T.image[0]&&T.image[0].isDataTexture,te=[];for(let fe=0;fe<6;fe++)!Pe&&!De?te[fe]=g(T.image[fe],!1,!0,i.maxCubemapSize):te[fe]=De?T.image[fe].image:T.image[fe],te[fe]=Ue(T,te[fe]);let tt=te[0],et=d(tt)||a,Ve=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),Te=P(T.internalFormat,Ve,Ie,T.colorSpace),Ye=a&&T.isVideoTexture!==!0,at=se.__version===void 0||ne===!0,At=A(T,tt,et);O(s.TEXTURE_CUBE_MAP,T,et);let Ke;if(Pe){Ye&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,At,Te,tt.width,tt.height);for(let fe=0;fe<6;fe++){Ke=te[fe].mipmaps;for(let N=0;N<Ke.length;N++){let ge=Ke[N];T.format!==dn?Ve!==null?Ye?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N,0,0,ge.width,ge.height,Ve,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N,Te,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N,0,0,ge.width,ge.height,Ve,Ie,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N,Te,ge.width,ge.height,0,Ve,Ie,ge.data)}}}else{Ke=T.mipmaps,Ye&&at&&(Ke.length>0&&At++,t.texStorage2D(s.TEXTURE_CUBE_MAP,At,Te,te[0].width,te[0].height));for(let fe=0;fe<6;fe++)if(De){Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te[fe].width,te[fe].height,Ve,Ie,te[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,te[fe].width,te[fe].height,0,Ve,Ie,te[fe].data);for(let N=0;N<Ke.length;N++){let ye=Ke[N].image[fe].image;Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N+1,0,0,ye.width,ye.height,Ve,Ie,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N+1,Te,ye.width,ye.height,0,Ve,Ie,ye.data)}}else{Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ve,Ie,te[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,Ve,Ie,te[fe]);for(let N=0;N<Ke.length;N++){let ge=Ke[N];Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N+1,0,0,Ve,Ie,ge.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,N+1,Te,Ve,Ie,ge.image[fe])}}}_(T,et)&&x(s.TEXTURE_CUBE_MAP),se.__version=ie.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function me(C,T,W,ne,ie,se){let ue=r.convert(W.format,W.colorSpace),oe=r.convert(W.type),xe=P(W.internalFormat,ue,oe,W.colorSpace);if(!n.get(T).__hasExternalTextures){let De=Math.max(1,T.width>>se),te=Math.max(1,T.height>>se);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,se,xe,De,te,T.depth,0,ue,oe,null):t.texImage2D(ie,se,xe,De,te,0,ue,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Ee(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ie,n.get(W).__webglTexture,0,Be(T)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,ie,n.get(W).__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(C,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let ne=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(W||Ee(T)){let ie=T.depthTexture;ie&&ie.isDepthTexture&&(ie.type===si?ne=s.DEPTH_COMPONENT32F:ie.type===ii&&(ne=s.DEPTH_COMPONENT24));let se=Be(T);Ee(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,ne,T.width,T.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,se,ne,T.width,T.height)}else s.renderbufferStorage(s.RENDERBUFFER,ne,T.width,T.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){let ne=Be(T);W&&Ee(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,T.width,T.height):Ee(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let ne=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ie=0;ie<ne.length;ie++){let se=ne[ie],ue=r.convert(se.format,se.colorSpace),oe=r.convert(se.type),xe=P(se.internalFormat,ue,oe,se.colorSpace),Pe=Be(T);W&&Ee(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,xe,T.width,T.height):Ee(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,xe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,xe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let ne=n.get(T.depthTexture).__webglTexture,ie=Be(T);if(T.depthTexture.format===bi)Ee(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(T.depthTexture.format===os)Ee(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ae(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Oe(T.__webglFramebuffer,C)}else if(W){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]=s.createRenderbuffer(),He(T.__webglDepthbuffer[ne],C,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=s.createRenderbuffer(),He(T.__webglDepthbuffer,C,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(C,T,W){let ne=n.get(C);T!==void 0&&me(ne.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ae(C)}function V(C){let T=C.texture,W=n.get(C),ne=n.get(T);C.addEventListener("dispose",H),C.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,o.memory.textures++);let ie=C.isWebGLCubeRenderTarget===!0,se=C.isWebGLMultipleRenderTargets===!0,ue=d(C)||a;if(ie){W.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[oe]=[];for(let xe=0;xe<T.mipmaps.length;xe++)W.__webglFramebuffer[oe][xe]=s.createFramebuffer()}else W.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)W.__webglFramebuffer[oe]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(se)if(i.drawBuffers){let oe=C.texture;for(let xe=0,Pe=oe.length;xe<Pe;xe++){let De=n.get(oe[xe]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Ee(C)===!1){let oe=se?T:[T];W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){let Pe=oe[xe];W.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[xe]);let De=r.convert(Pe.format,Pe.colorSpace),te=r.convert(Pe.type),tt=P(Pe.internalFormat,De,te,Pe.colorSpace,C.isXRRenderTarget===!0),et=Be(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,tt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,W.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),He(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),O(s.TEXTURE_CUBE_MAP,T,ue);for(let oe=0;oe<6;oe++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)me(W.__webglFramebuffer[oe][xe],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,xe);else me(W.__webglFramebuffer[oe],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);_(T,ue)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let oe=C.texture;for(let xe=0,Pe=oe.length;xe<Pe;xe++){let De=oe[xe],te=n.get(De);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),O(s.TEXTURE_2D,De,ue),me(W.__webglFramebuffer,C,De,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,0),_(De,ue)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?oe=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,ne.__webglTexture),O(oe,T,ue),a&&T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)me(W.__webglFramebuffer[xe],C,T,s.COLOR_ATTACHMENT0,oe,xe);else me(W.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,oe,0);_(T,ue)&&x(oe),t.unbindTexture()}C.depthBuffer&&Ae(C)}function xt(C){let T=d(C)||a,W=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ne=0,ie=W.length;ne<ie;ne++){let se=W[ne];if(_(se,T)){let ue=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,oe=n.get(se).__webglTexture;t.bindTexture(ue,oe),x(ue),t.unbindTexture()}}}function be(C){if(a&&C.samples>0&&Ee(C)===!1){let T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],W=C.width,ne=C.height,ie=s.COLOR_BUFFER_BIT,se=[],ue=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=n.get(C),xe=C.isWebGLMultipleRenderTargets===!0;if(xe)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){se.push(s.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&se.push(ue);let De=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(De===!1&&(C.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),xe&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]),De===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ue]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ue])),xe){let te=n.get(T[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,W,ne,0,0,W,ne,ie,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]);let De=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function Be(C){return Math.min(i.maxSamples,C.samples)}function Ee(C){let T=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function it(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ue(C,T){let W=C.colorSpace,ne=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ma||W!==Jn&&W!==rn&&(ct.getTransfer(W)===vt?a===!1?e.has("EXT_sRGB")===!0&&ne===dn?(C.format=ma,C.minFilter=Pt,C.generateMipmaps=!1):T=Ur.sRGBToLinear(T):(ne!==dn||ie!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}this.allocateTextureUnit=w,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=ze,this.setupRenderTarget=V,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ee}function ig(s,e,t){let n=t.isWebGL2;function i(r,o=rn){let a,l=ct.getTransfer(o);if(r===Dn)return s.UNSIGNED_BYTE;if(r===_h)return s.UNSIGNED_SHORT_4_4_4_4;if(r===xh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ju)return s.BYTE;if(r===Ku)return s.SHORT;if(r===nl)return s.UNSIGNED_SHORT;if(r===yh)return s.INT;if(r===ii)return s.UNSIGNED_INT;if(r===si)return s.FLOAT;if(r===Ri)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ju)return s.ALPHA;if(r===dn)return s.RGBA;if(r===Qu)return s.LUMINANCE;if(r===ef)return s.LUMINANCE_ALPHA;if(r===bi)return s.DEPTH_COMPONENT;if(r===os)return s.DEPTH_STENCIL;if(r===ma)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===tf)return s.RED;if(r===vh)return s.RED_INTEGER;if(r===nf)return s.RG;if(r===Eh)return s.RG_INTEGER;if(r===Mh)return s.RGBA_INTEGER;if(r===Ro||r===Ao||r===Co||r===Po)if(l===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ro)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ro)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ql||r===Yl||r===Zl||r===$l)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ql)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$l)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jl||r===Kl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Jl)return l===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Kl)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===jl||r===Ql||r===ec||r===tc||r===nc||r===ic||r===sc||r===rc||r===oc||r===ac||r===lc||r===cc||r===hc||r===uc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===jl)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ql)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ec)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===tc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ic)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===rc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===oc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ac)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===hc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===uc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lo||r===fc||r===dc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Lo)return l===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===dc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===sf||r===pc||r===mc||r===gc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Lo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===pc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===mc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ti?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var La=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Je=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let d=t.getJointPose(g,n),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ia=class extends li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,y=null,g=t.getContextAttributes(),d=null,u=null,_=[],x=[],P=new pe,A=null,M=new Ht;M.layers.enable(1),M.viewport=new pt;let S=new Ht;S.layers.enable(2),S.viewport=new pt;let H=[M,S],E=new La;E.layers.enable(1),E.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let j=_[O];return j===void 0&&(j=new Us,_[O]=j),j.getTargetRaySpace()},this.getControllerGrip=function(O){let j=_[O];return j===void 0&&(j=new Us,_[O]=j),j.getGripSpace()},this.getHand=function(O){let j=_[O];return j===void 0&&(j=new Us,_[O]=j),j.getHandSpace()};function D(O){let j=x.indexOf(O.inputSource);if(j===-1)return;let ce=_[j];ce!==void 0&&(ce.update(O.inputSource,O.frame,c||o),ce.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",w);for(let O=0;O<_.length;O++){let j=x[O];j!==null&&(x[O]=null,_[O].disconnect(j))}b=null,B=null,e.setRenderTarget(d),m=null,p=null,f=null,i=null,u=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",w),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new nn(m.framebufferWidth,m.framebufferHeight,{format:dn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,ce=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=g.stencil?os:bi,ce=g.stencil?Ti:ii);let me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(i,t),p=f.createProjectionLayer(me),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),u=new nn(p.textureWidth,p.textureHeight,{format:dn,type:Dn,depthTexture:new Vr(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let He=e.properties.get(u);He.__ignoreDepthValues=p.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function w(O){for(let j=0;j<O.removed.length;j++){let ce=O.removed[j],_e=x.indexOf(ce);_e>=0&&(x[_e]=null,_[_e].disconnect(ce))}for(let j=0;j<O.added.length;j++){let ce=O.added[j],_e=x.indexOf(ce);if(_e===-1){for(let He=0;He<_.length;He++)if(He>=x.length){x.push(ce),_e=He;break}else if(x[He]===null){x[He]=ce,_e=He;break}if(_e===-1)break}let me=_[_e];me&&me.connect(ce)}}let L=new I,U=new I;function G(O,j,ce){L.setFromMatrixPosition(j.matrixWorld),U.setFromMatrixPosition(ce.matrixWorld);let _e=L.distanceTo(U),me=j.projectionMatrix.elements,He=ce.projectionMatrix.elements,Oe=me[14]/(me[10]-1),Ae=me[14]/(me[10]+1),ze=(me[9]+1)/me[5],V=(me[9]-1)/me[5],xt=(me[8]-1)/me[0],be=(He[8]+1)/He[0],Be=Oe*xt,Ee=Oe*be,it=_e/(-xt+be),Ue=it*-xt;j.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ue),O.translateZ(it),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let C=Oe+it,T=Ae+it,W=Be-Ue,ne=Ee+(_e-Ue),ie=ze*Ae/T*C,se=V*Ae/T*C;O.projectionMatrix.makePerspective(W,ne,ie,se,C,T),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function X(O,j){j===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(j.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;E.near=S.near=M.near=O.near,E.far=S.far=M.far=O.far,(b!==E.near||B!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),b=E.near,B=E.far);let j=O.parent,ce=E.cameras;X(E,j);for(let _e=0;_e<ce.length;_e++)X(ce[_e],j);ce.length===2?G(E,M,S):E.projectionMatrix.copy(M.projectionMatrix),Y(O,E,j)};function Y(O,j,ce){ce===null?O.matrix.copy(j.matrixWorld):(O.matrix.copy(ce.matrixWorld),O.matrix.invert(),O.matrix.multiply(j.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Dr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(O){l=O,p!==null&&(p.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)};let Q=null;function ee(O,j){if(h=j.getViewerPose(c||o),y=j,h!==null){let ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let _e=!1;ce.length!==E.cameras.length&&(E.cameras.length=0,_e=!0);for(let me=0;me<ce.length;me++){let He=ce[me],Oe=null;if(m!==null)Oe=m.getViewport(He);else{let ze=f.getViewSubImage(p,He);Oe=ze.viewport,me===0&&(e.setRenderTargetTextures(u,ze.colorTexture,p.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(u))}let Ae=H[me];Ae===void 0&&(Ae=new Ht,Ae.layers.enable(me),Ae.viewport=new pt,H[me]=Ae),Ae.matrix.fromArray(He.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(He.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),me===0&&(E.matrix.copy(Ae.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),_e===!0&&E.cameras.push(Ae)}}for(let ce=0;ce<_.length;ce++){let _e=x[ce],me=_[ce];_e!==null&&me!==void 0&&me.update(_e,j,c||o)}Q&&Q(O,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),y=null}let K=new Ph;K.setAnimationLoop(ee),this.setAnimationLoop=function(O){Q=O},this.dispose=function(){}}};function rg(s,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Ch(s)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function i(d,u,_,x,P){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,P)):u.isMeshMatcapMaterial?(r(d,u),y(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,_,x):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Vt&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Vt&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let _=e.get(u).envMap;if(_&&(d.envMap.value=_,d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap){d.lightMap.value=u.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=u.lightMapIntensity*x,t(u.lightMap,d.lightMapTransform)}u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,_,x){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*_,d.scale.value=x*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),e.get(u).envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,_){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Vt&&d.clearcoatNormalScale.value.negate())),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){let _=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function og(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let P=x.program;n.uniformBlockBinding(_,P)}function c(_,x){let P=i[_.id];P===void 0&&(y(_),P=h(_),i[_.id]=P,_.addEventListener("dispose",d));let A=x.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(p(_),r[_.id]=M)}function h(_){let x=f();_.__bindingPointIndex=x;let P=s.createBuffer(),A=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,P),P}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=i[_.id],P=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,S=P.length;M<S;M++){let H=Array.isArray(P[M])?P[M]:[P[M]];for(let E=0,b=H.length;E<b;E++){let B=H[E];if(m(B,M,E,A)===!0){let D=B.__offset,F=Array.isArray(B.value)?B.value:[B.value],w=0;for(let L=0;L<F.length;L++){let U=F[L],G=g(U);typeof U=="number"||typeof U=="boolean"?(B.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,D+w,B.__data)):U.isMatrix3?(B.__data[0]=U.elements[0],B.__data[1]=U.elements[1],B.__data[2]=U.elements[2],B.__data[3]=0,B.__data[4]=U.elements[3],B.__data[5]=U.elements[4],B.__data[6]=U.elements[5],B.__data[7]=0,B.__data[8]=U.elements[6],B.__data[9]=U.elements[7],B.__data[10]=U.elements[8],B.__data[11]=0):(U.toArray(B.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(_,x,P,A){let M=_.value,S=x+"_"+P;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{let H=A[S];if(typeof M=="number"||typeof M=="boolean"){if(H!==M)return A[S]=M,!0}else if(H.equals(M)===!1)return H.copy(M),!0}return!1}function y(_){let x=_.uniforms,P=0,A=16;for(let S=0,H=x.length;S<H;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,B=E.length;b<B;b++){let D=E[b],F=Array.isArray(D.value)?D.value:[D.value];for(let w=0,L=F.length;w<L;w++){let U=F[w],G=g(U),X=P%A;X!==0&&A-X<G.boundary&&(P+=A-X),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=P,P+=G.storage}}}let M=P%A;return M>0&&(P+=A-M),_.__size=P,_.__cache={},this}function g(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function d(_){let x=_.target;x.removeEventListener("dispose",d);let P=o.indexOf(x.__bindingPointIndex);o.splice(P,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function u(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:u}}var ks=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,u=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=In,this.toneMappingExposure=1;let x=this,P=!1,A=0,M=0,S=null,H=-1,E=null,b=new pt,B=new pt,D=null,F=new We(0),w=0,L=t.width,U=t.height,G=1,X=null,Y=null,Q=new pt(0,0,L,U),ee=new pt(0,0,L,U),K=!1,O=new zs,j=!1,ce=!1,_e=null,me=new St,He=new pe,Oe=new I,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ze(){return S===null?G:1}let V=n;function xt(R,z){for(let $=0;$<R.length;$++){let J=R[$],Z=t.getContext(J,z);if(Z!==null)return Z}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ge,!1),V===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),V=xt(z,R),V===null)throw xt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let be,Be,Ee,it,Ue,C,T,W,ne,ie,se,ue,oe,xe,Pe,De,te,tt,et,Ve,Ie,Te,Ye,at;function At(){be=new b0(V),Be=new x0(V,be,e),be.init(Be),Te=new ig(V,be,Be),Ee=new tg(V,be,Be),it=new A0(V),Ue=new Vm,C=new ng(V,be,Ee,Ue,Be,Te,it),T=new E0(x),W=new T0(x),ne=new Hf(V,Be),Ye=new y0(V,be,ne,Be),ie=new w0(V,ne,it,Ye),se=new I0(V,ie,ne,it),et=new L0(V,Be,C),De=new v0(Ue),ue=new Gm(x,T,W,be,Be,Ye,De),oe=new rg(x,Ue),xe=new Xm,Pe=new Km(be,Be),tt=new g0(x,T,W,Ee,se,p,l),te=new eg(x,se,Be),at=new og(V,it,Be,Ee),Ve=new _0(V,be,it,Be),Ie=new R0(V,be,it,Be),it.programs=ue.programs,x.capabilities=Be,x.extensions=be,x.properties=Ue,x.renderLists=xe,x.shadowMap=te,x.state=Ee,x.info=it}At();let Ke=new Ia(x,V);this.xr=Ke,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(L,U,!1))},this.getSize=function(R){return R.set(L,U)},this.setSize=function(R,z,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,U=z,t.width=Math.floor(R*G),t.height=Math.floor(z*G),$===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(L*G,U*G).floor()},this.setDrawingBufferSize=function(R,z,$){L=R,U=z,G=$,t.width=Math.floor(R*$),t.height=Math.floor(z*$),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,z,$,J){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,z,$,J),Ee.viewport(b.copy(Q).multiplyScalar(G).floor())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,z,$,J){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,z,$,J),Ee.scissor(B.copy(ee).multiplyScalar(G).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){Ee.setScissorTest(K=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(R=!0,z=!0,$=!0){let J=0;if(R){let Z=!1;if(S!==null){let ve=S.texture.format;Z=ve===Mh||ve===Eh||ve===vh}if(Z){let ve=S.texture.type,Ce=ve===Dn||ve===ii||ve===nl||ve===Ti||ve===_h||ve===xh,Fe=tt.getClearColor(),Ge=tt.getClearAlpha(),$e=Fe.r,Xe=Fe.g,qe=Fe.b;Ce?(m[0]=$e,m[1]=Xe,m[2]=qe,m[3]=Ge,V.clearBufferuiv(V.COLOR,0,m)):(y[0]=$e,y[1]=Xe,y[2]=qe,y[3]=Ge,V.clearBufferiv(V.COLOR,0,y))}else J|=V.COLOR_BUFFER_BIT}z&&(J|=V.DEPTH_BUFFER_BIT),$&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),xe.dispose(),Pe.dispose(),Ue.dispose(),T.dispose(),W.dispose(),se.dispose(),Ye.dispose(),at.dispose(),ue.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",Kt),Ke.removeEventListener("sessionend",yt),_e&&(_e.dispose(),_e=null),jt.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=it.autoReset,z=te.enabled,$=te.autoUpdate,J=te.needsUpdate,Z=te.type;At(),it.autoReset=R,te.enabled=z,te.autoUpdate=$,te.needsUpdate=J,te.type=Z}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){let z=R.target;z.removeEventListener("dispose",ye),ke(z)}function ke(R){Ne(R),Ue.remove(R)}function Ne(R){let z=Ue.get(R).programs;z!==void 0&&(z.forEach(function($){ue.releaseProgram($)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,$,J,Z,ve){z===null&&(z=Ae);let Ce=Z.isMesh&&Z.matrixWorld.determinant()<0,Fe=uu(R,z,$,J,Z);Ee.setMaterial(J,Ce);let Ge=$.index,$e=1;if(J.wireframe===!0){if(Ge=ie.getWireframeAttribute($),Ge===void 0)return;$e=2}let Xe=$.drawRange,qe=$.attributes.position,It=Xe.start*$e,cn=(Xe.start+Xe.count)*$e;ve!==null&&(It=Math.max(It,ve.start*$e),cn=Math.min(cn,(ve.start+ve.count)*$e)),Ge!==null?(It=Math.max(It,0),cn=Math.min(cn,Ge.count)):qe!=null&&(It=Math.max(It,0),cn=Math.min(cn,qe.count));let kt=cn-It;if(kt<0||kt===1/0)return;Ye.setup(Z,J,Fe,$,Ge);let zn,bt=Ve;if(Ge!==null&&(zn=ne.get(Ge),bt=Ie,bt.setIndex(zn)),Z.isMesh)J.wireframe===!0?(Ee.setLineWidth(J.wireframeLinewidth*ze()),bt.setMode(V.LINES)):bt.setMode(V.TRIANGLES);else if(Z.isLine){let je=J.linewidth;je===void 0&&(je=1),Ee.setLineWidth(je*ze()),Z.isLineSegments?bt.setMode(V.LINES):Z.isLineLoop?bt.setMode(V.LINE_LOOP):bt.setMode(V.LINE_STRIP)}else Z.isPoints?bt.setMode(V.POINTS):Z.isSprite&&bt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)bt.renderInstances(It,kt,Z.count);else if($.isInstancedBufferGeometry){let je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Mo=Math.min($.instanceCount,je);bt.renderInstances(It,kt,Mo)}else bt.render(It,kt)};function mt(R,z,$){R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=Vt,R.needsUpdate=!0,js(R,z,$),R.side=Un,R.needsUpdate=!0,js(R,z,$),R.side=Ot):js(R,z,$)}this.compile=function(R,z,$=null){$===null&&($=R),d=Pe.get($),d.init(),_.push(d),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights(x._useLegacyLights);let J=new Set;return R.traverse(function(Z){let ve=Z.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Fe=ve[Ce];mt(Fe,$,Z),J.add(Fe)}else mt(ve,$,Z),J.add(ve)}),_.pop(),d=null,J},this.compileAsync=function(R,z,$=null){let J=this.compile(R,z,$);return new Promise(Z=>{function ve(){if(J.forEach(function(Ce){Ue.get(Ce).currentProgram.isReady()&&J.delete(Ce)}),J.size===0){Z(R);return}setTimeout(ve,10)}be.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let gt=null;function zt(R){gt&&gt(R)}function Kt(){jt.stop()}function yt(){jt.start()}let jt=new Ph;jt.setAnimationLoop(zt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(R){gt=R,Ke.setAnimationLoop(R),R===null?jt.stop():jt.start()},Ke.addEventListener("sessionstart",Kt),Ke.addEventListener("sessionend",yt),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(z),z=Ke.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,z,S),d=Pe.get(R,_.length),d.init(),_.push(d),me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O.setFromProjectionMatrix(me),ce=this.localClippingEnabled,j=De.init(this.clippingPlanes,ce),g=xe.get(R,u.length),g.init(),u.push(g),Pn(R,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,Y),this.info.render.frame++,j===!0&&De.beginShadows();let $=d.state.shadowsArray;if(te.render($,R,z),j===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(g,R),d.setupLights(x._useLegacyLights),z.isArrayCamera){let J=z.cameras;for(let Z=0,ve=J.length;Z<ve;Z++){let Ce=J[Z];Ul(g,R,Ce,Ce.viewport)}}else Ul(g,R,z);S!==null&&(C.updateMultisampleRenderTarget(S),C.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(x,R,z),Ye.resetDefaultState(),H=-1,E=null,_.pop(),_.length>0?d=_[_.length-1]:d=null,u.pop(),u.length>0?g=u[u.length-1]:g=null};function Pn(R,z,$,J){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||O.intersectsSprite(R)){J&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let Ce=se.update(R),Fe=R.material;Fe.visible&&g.push(R,Ce,Fe,$,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||O.intersectsObject(R))){let Ce=se.update(R),Fe=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Fe)){let Ge=Ce.groups;for(let $e=0,Xe=Ge.length;$e<Xe;$e++){let qe=Ge[$e],It=Fe[qe.materialIndex];It&&It.visible&&g.push(R,Ce,It,$,Oe.z,qe)}}else Fe.visible&&g.push(R,Ce,Fe,$,Oe.z,null)}}let ve=R.children;for(let Ce=0,Fe=ve.length;Ce<Fe;Ce++)Pn(ve[Ce],z,$,J)}function Ul(R,z,$,J){let Z=R.opaque,ve=R.transmissive,Ce=R.transparent;d.setupLightsView($),j===!0&&De.setGlobalState(x.clippingPlanes,$),ve.length>0&&hu(Z,ve,z,$),J&&Ee.viewport(b.copy(J)),Z.length>0&&Ks(Z,z,$),ve.length>0&&Ks(ve,z,$),Ce.length>0&&Ks(Ce,z,$),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function hu(R,z,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let ve=Be.isWebGL2;_e===null&&(_e=new nn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Ri:Dn,minFilter:Os,samples:ve?4:0})),x.getDrawingBufferSize(He),ve?_e.setSize(He.x,He.y):_e.setSize(ga(He.x),ga(He.y));let Ce=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(F),w=x.getClearAlpha(),w<1&&x.setClearColor(16777215,.5),x.clear();let Fe=x.toneMapping;x.toneMapping=In,Ks(R,$,J),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e);let Ge=!1;for(let $e=0,Xe=z.length;$e<Xe;$e++){let qe=z[$e],It=qe.object,cn=qe.geometry,kt=qe.material,zn=qe.group;if(kt.side===Ot&&It.layers.test(J.layers)){let bt=kt.side;kt.side=Vt,kt.needsUpdate=!0,Nl(It,$,J,cn,kt,zn),kt.side=bt,kt.needsUpdate=!0,Ge=!0}}Ge===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e)),x.setRenderTarget(Ce),x.setClearColor(F,w),x.toneMapping=Fe}function Ks(R,z,$){let J=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,ve=R.length;Z<ve;Z++){let Ce=R[Z],Fe=Ce.object,Ge=Ce.geometry,$e=J===null?Ce.material:J,Xe=Ce.group;Fe.layers.test($.layers)&&Nl(Fe,z,$,Ge,$e,Xe)}}function Nl(R,z,$,J,Z,ve){R.onBeforeRender(x,z,$,J,Z,ve),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(x,z,$,J,R,ve),Z.transparent===!0&&Z.side===Ot&&Z.forceSinglePass===!1?(Z.side=Vt,Z.needsUpdate=!0,x.renderBufferDirect($,z,J,Z,R,ve),Z.side=Un,Z.needsUpdate=!0,x.renderBufferDirect($,z,J,Z,R,ve),Z.side=Ot):x.renderBufferDirect($,z,J,Z,R,ve),R.onAfterRender(x,z,$,J,Z,ve)}function js(R,z,$){z.isScene!==!0&&(z=Ae);let J=Ue.get(R),Z=d.state.lights,ve=d.state.shadowsArray,Ce=Z.state.version,Fe=ue.getParameters(R,Z.state,ve,z,$),Ge=ue.getProgramCacheKey(Fe),$e=J.programs;J.environment=R.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(R.isMeshStandardMaterial?W:T).get(R.envMap||J.environment),$e===void 0&&(R.addEventListener("dispose",ye),$e=new Map,J.programs=$e);let Xe=$e.get(Ge);if(Xe!==void 0){if(J.currentProgram===Xe&&J.lightsStateVersion===Ce)return Ol(R,Fe),Xe}else Fe.uniforms=ue.getUniforms(R),R.onBuild($,Fe,x),R.onBeforeCompile(Fe,x),Xe=ue.acquireProgram(Fe,Ge),$e.set(Ge,Xe),J.uniforms=Fe.uniforms;let qe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=De.uniform),Ol(R,Fe),J.needsLights=du(R),J.lightsStateVersion=Ce,J.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=Xe,J.uniformsList=null,Xe}function Hl(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=is.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Ol(R,z){let $=Ue.get(R);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function uu(R,z,$,J,Z){z.isScene!==!0&&(z=Ae),C.resetTextureUnits();let ve=z.fog,Ce=J.isMeshStandardMaterial?z.environment:null,Fe=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Jn,Ge=(J.isMeshStandardMaterial?W:T).get(J.envMap||Ce),$e=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xe=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qe=!!$.morphAttributes.position,It=!!$.morphAttributes.normal,cn=!!$.morphAttributes.color,kt=In;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(kt=x.toneMapping);let zn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bt=zn!==void 0?zn.length:0,je=Ue.get(J),Mo=d.state.lights;if(j===!0&&(ce===!0||R!==E)){let vn=R===E&&J.id===H;De.setState(J,R,vn)}let Ct=!1;J.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Mo.state.version||je.outputColorSpace!==Fe||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||je.envMap!==Ge||J.fog===!0&&je.fog!==ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==De.numPlanes||je.numIntersection!==De.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==Xe||je.morphTargets!==qe||je.morphNormals!==It||je.morphColors!==cn||je.toneMapping!==kt||Be.isWebGL2===!0&&je.morphTargetsCount!==bt)&&(Ct=!0):(Ct=!0,je.__version=J.version);let pi=je.currentProgram;Ct===!0&&(pi=js(J,z,Z));let Bl=!1,Ts=!1,So=!1,Yt=pi.getUniforms(),mi=je.uniforms;if(Ee.useProgram(pi.program)&&(Bl=!0,Ts=!0,So=!0),J.id!==H&&(H=J.id,Ts=!0),Bl||E!==R){Yt.setValue(V,"projectionMatrix",R.projectionMatrix),Yt.setValue(V,"viewMatrix",R.matrixWorldInverse);let vn=Yt.map.cameraPosition;vn!==void 0&&vn.setValue(V,Oe.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&Yt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Yt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,Ts=!0,So=!0)}if(Z.isSkinnedMesh){Yt.setOptional(V,Z,"bindMatrix"),Yt.setOptional(V,Z,"bindMatrixInverse");let vn=Z.skeleton;vn&&(Be.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),Yt.setValue(V,"boneTexture",vn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Yt.setOptional(V,Z,"batchingTexture"),Yt.setValue(V,"batchingTexture",Z._matricesTexture,C));let To=$.morphAttributes;if((To.position!==void 0||To.normal!==void 0||To.color!==void 0&&Be.isWebGL2===!0)&&et.update(Z,$,pi),(Ts||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,Yt.setValue(V,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mi.envMap.value=Ge,mi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Ts&&(Yt.setValue(V,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&fu(mi,So),ve&&J.fog===!0&&oe.refreshFogUniforms(mi,ve),oe.refreshMaterialUniforms(mi,J,G,U,_e),is.upload(V,Hl(je),mi,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(is.upload(V,Hl(je),mi,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Yt.setValue(V,"center",Z.center),Yt.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Yt.setValue(V,"normalMatrix",Z.normalMatrix),Yt.setValue(V,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let vn=J.uniformsGroups;for(let bo=0,pu=vn.length;bo<pu;bo++)if(Be.isWebGL2){let Fl=vn[bo];at.update(Fl,pi),at.bind(Fl,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi}function fu(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function du(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,z,$){Ue.get(R.texture).__webglTexture=z,Ue.get(R.depthTexture).__webglTexture=$;let J=Ue.get(R);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,z){let $=Ue.get(R);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,$=0){S=R,A=z,M=$;let J=!0,Z=null,ve=!1,Ce=!1;if(R){let Ge=Ue.get(R);Ge.__useDefaultFramebuffer!==void 0?(Ee.bindFramebuffer(V.FRAMEBUFFER,null),J=!1):Ge.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ge.__hasExternalTextures&&C.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);let $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ce=!0);let Xe=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?Z=Xe[z][$]:Z=Xe[z],ve=!0):Be.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?Z=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?Z=Xe[$]:Z=Xe,b.copy(R.viewport),B.copy(R.scissor),D=R.scissorTest}else b.copy(Q).multiplyScalar(G).floor(),B.copy(ee).multiplyScalar(G).floor(),D=K;if(Ee.bindFramebuffer(V.FRAMEBUFFER,Z)&&Be.drawBuffers&&J&&Ee.drawBuffers(R,Z),Ee.viewport(b),Ee.scissor(B),Ee.setScissorTest(D),ve){let Ge=Ue.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ge.__webglTexture,$)}else if(Ce){let Ge=Ue.get(R.texture),$e=z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.__webglTexture,$||0,$e)}H=-1},this.readRenderTargetPixels=function(R,z,$,J,Z,ve,Ce){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Fe=Fe[Ce]),Fe){Ee.bindFramebuffer(V.FRAMEBUFFER,Fe);try{let Ge=R.texture,$e=Ge.format,Xe=Ge.type;if($e!==dn&&Te.convert($e)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qe=Xe===Ri&&(be.has("EXT_color_buffer_half_float")||Be.isWebGL2&&be.has("EXT_color_buffer_float"));if(Xe!==Dn&&Te.convert(Xe)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===si&&(Be.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-J&&$>=0&&$<=R.height-Z&&V.readPixels(z,$,J,Z,Te.convert($e),Te.convert(Xe),ve)}finally{let Ge=S!==null?Ue.get(S).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(R,z,$=0){let J=Math.pow(2,-$),Z=Math.floor(z.image.width*J),ve=Math.floor(z.image.height*J);C.setTexture2D(z,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,R.x,R.y,Z,ve),Ee.unbindTexture()},this.copyTextureToTexture=function(R,z,$,J=0){let Z=z.image.width,ve=z.image.height,Ce=Te.convert($.format),Fe=Te.convert($.type);C.setTexture2D($,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment),z.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,J,R.x,R.y,Z,ve,Ce,Fe,z.image.data):z.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,J,R.x,R.y,z.mipmaps[0].width,z.mipmaps[0].height,Ce,z.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,J,R.x,R.y,Ce,Fe,z.image),J===0&&$.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(R,z,$,J,Z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=R.max.x-R.min.x+1,Ce=R.max.y-R.min.y+1,Fe=R.max.z-R.min.z+1,Ge=Te.convert(J.format),$e=Te.convert(J.type),Xe;if(J.isData3DTexture)C.setTexture3D(J,0),Xe=V.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)C.setTexture2DArray(J,0),Xe=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment);let qe=V.getParameter(V.UNPACK_ROW_LENGTH),It=V.getParameter(V.UNPACK_IMAGE_HEIGHT),cn=V.getParameter(V.UNPACK_SKIP_PIXELS),kt=V.getParameter(V.UNPACK_SKIP_ROWS),zn=V.getParameter(V.UNPACK_SKIP_IMAGES),bt=$.isCompressedTexture?$.mipmaps[Z]:$.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,bt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,bt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,R.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,R.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,R.min.z),$.isDataTexture||$.isData3DTexture?V.texSubImage3D(Xe,Z,z.x,z.y,z.z,ve,Ce,Fe,Ge,$e,bt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Xe,Z,z.x,z.y,z.z,ve,Ce,Fe,Ge,bt.data)):V.texSubImage3D(Xe,Z,z.x,z.y,z.z,ve,Ce,Fe,Ge,$e,bt),V.pixelStorei(V.UNPACK_ROW_LENGTH,qe),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It),V.pixelStorei(V.UNPACK_SKIP_PIXELS,cn),V.pixelStorei(V.UNPACK_SKIP_ROWS,kt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,zn),Z===0&&J.generateMipmaps&&V.generateMipmap(Xe),Ee.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){A=0,M=0,S=null,Ee.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===il?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===no?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?wi:Th}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===wi?dt:Jn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Da=class extends ks{};Da.prototype.isWebGL1Renderer=!0;var Wr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var cs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new I,Xr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ui=class extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$i,Cs=new I,Ji=new I,Ki=new I,ji=new pe,Ps=new pe,Hh=new St,Er=new I,Ls=new I,Mr=new I,oh=new pe,ia=new pe,ah=new pe,Ci=class extends Jt{constructor(e=new ui){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ua(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Xr(n,3,0,!1)),$i.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=$i,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Hh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Ki.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Sr(Er.set(-.5,-.5,0),Ki,o,Ji,i,r),Sr(Ls.set(.5,-.5,0),Ki,o,Ji,i,r),Sr(Mr.set(.5,.5,0),Ki,o,Ji,i,r),oh.set(0,0),ia.set(1,0),ah.set(1,1);let a=e.ray.intersectTriangle(Er,Ls,Mr,!1,Cs);if(a===null&&(Sr(Ls.set(-.5,.5,0),Ki,o,Ji,i,r),ia.set(0,1),a=e.ray.intersectTriangle(Er,Mr,Ls,!1,Cs),a===null))return;let l=e.ray.origin.distanceTo(Cs);l<e.near||l>e.far||t.push({distance:l,point:Cs.clone(),uv:Si.getInterpolation(Cs,Er,Ls,Mr,oh,ia,ah,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Sr(s,e,t,n,i,r){ji.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ps.x=r*ji.x-i*ji.y,Ps.y=i*ji.x+r*ji.y):Ps.copy(ji),s.copy(e),s.x+=Ps.x,s.y+=Ps.y,s.applyMatrix4(Hh)}var Nn=class extends mn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,m=(o-h)/p;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new pe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],o=[],a=new I,l=new St;for(let m=0;m<=e;m++){let y=m/e;i[m]=this.getTangentAt(y,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Xt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,y))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Xt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(i[y],m*y)),o[y].crossVectors(i[y],r[y])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends Mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new pe,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*f+this.aX,c=p*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Gs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rl(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,m*=h,i(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Tr=new I,sa=new rl,ra=new rl,oa=new rl,Ha=class extends Mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Tr.subVectors(i[0],i[1]).add(i[0]),c=Tr);let f=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Tr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(h),m);g<1e-4&&(g=1),y<1e-4&&(y=g),d<1e-4&&(d=g),sa.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,y,g,d),ra.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,y,g,d),oa.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,y,g,d)}else this.curveType==="catmullrom"&&(sa.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),ra.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),oa.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(sa.calc(l),ra.calc(l),oa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function ag(s,e){let t=1-s;return t*t*e}function lg(s,e){return 2*(1-s)*s*e}function cg(s,e){return s*s*e}function Ns(s,e,t,n){return ag(s,e)+lg(s,t)+cg(s,n)}function hg(s,e){let t=1-s;return t*t*t*e}function ug(s,e){let t=1-s;return 3*t*t*s*e}function fg(s,e){return 3*(1-s)*s*s*e}function dg(s,e){return s*s*s*e}function Hs(s,e,t,n,i){return hg(s,e)+ug(s,t)+fg(s,n)+dg(s,i)}var qr=class extends Mn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(e,i.x,r.x,o.x,a.x),Hs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Mn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(e,i.x,r.x,o.x,a.x),Hs(e,i.y,r.y,o.y,a.y),Hs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends Mn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Mn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends Mn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ns(e,i.x,r.x,o.x),Ns(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Mn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ns(e,i.x,r.x,o.x),Ns(e,i.y,r.y,o.y),Ns(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(lh(a,l.x,c.x,h.x,f.x),lh(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Ha,CubicBezierCurve:qr,CubicBezierCurve3:Oa,EllipseCurve:Gs,LineCurve:Yr,LineCurve3:Ba,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Fa,SplineCurve:$r}),za=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ch[i.type]().fromJSON(i))}return this}},ka=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Zr(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new qr(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Gs(e,t,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ga=class s extends gn{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new I,p=new pe,m=new I,y=new I,g=new I,d=0,u=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:d=e[_+1].x-e[_].x,u=e[_+1].y-e[_].y,m.x=u*1,m.y=-d,m.z=u*0,g.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:d=e[_+1].x-e[_].x,u=e[_+1].y-e[_].y,m.x=u*1,m.y=-d,m.z=u*0,y.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),l.push(m.x,m.y,m.z),g.copy(y)}for(let _=0;_<=t;_++){let x=n+_*h*i,P=Math.sin(x),A=Math.cos(x);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*P,f.y=e[M].y,f.z=e[M].x*A,o.push(f.x,f.y,f.z),p.x=_/t,p.y=M/(e.length-1),a.push(p.x,p.y);let S=l[3*M+0]*P,H=l[3*M+1],E=l[3*M+0]*A;c.push(S,H,E)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let P=x+_*e.length,A=P,M=P+e.length,S=P+e.length+1,H=P+1;r.push(A,M,H),r.push(S,H,M)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},yn=class s extends Ga{constructor(e=1,t=1,n=4,i=8){let r=new ka;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},fi=class s extends gn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let m=n+f/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},we=class s extends gn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],m=[],y=0,g=[],d=n/2,u=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(m,2));function _(){let P=new I,A=new I,M=0,S=(t-e)/n;for(let H=0;H<=r;H++){let E=[],b=H/r,B=b*(t-e)+e;for(let D=0;D<=i;D++){let F=D/i,w=F*l+a,L=Math.sin(w),U=Math.cos(w);A.x=B*L,A.y=-b*n+d,A.z=B*U,f.push(A.x,A.y,A.z),P.set(L,S,U).normalize(),p.push(P.x,P.y,P.z),m.push(F,1-b),E.push(y++)}g.push(E)}for(let H=0;H<i;H++)for(let E=0;E<r;E++){let b=g[E][H],B=g[E+1][H],D=g[E+1][H+1],F=g[E][H+1];h.push(b,B,F),h.push(B,D,F),M+=6}c.addGroup(u,M,0),u+=M}function x(P){let A=y,M=new pe,S=new I,H=0,E=P===!0?e:t,b=P===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,d*b,0),p.push(0,b,0),m.push(.5,.5),y++;let B=y;for(let D=0;D<=i;D++){let w=D/i*l+a,L=Math.cos(w),U=Math.sin(w);S.x=E*U,S.y=d*b,S.z=E*L,f.push(S.x,S.y,S.z),p.push(0,b,0),M.x=L*.5+.5,M.y=U*.5*b+.5,m.push(M.x,M.y),y++}for(let D=0;D<i;D++){let F=A+D,w=B+D;P===!0?h.push(w,w+1,F):h.push(w+1,w,F),H+=3}c.addGroup(u,H,P===!0?1:2),u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},an=class s extends we{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dt=class s extends gn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new I,p=new I,m=[],y=[],g=[],d=[];for(let u=0;u<=n;u++){let _=[],x=u/n,P=0;u===0&&o===0?P=.5/t:u===n&&l===Math.PI&&(P=-.5/t);for(let A=0;A<=t;A++){let M=A/t;f.x=-e*Math.cos(i+M*r)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(i+M*r)*Math.sin(o+x*a),y.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(M+P,1-x),_.push(c++)}h.push(_)}for(let u=0;u<n;u++)for(let _=0;_<t;_++){let x=h[u][_+1],P=h[u][_],A=h[u+1][_],M=h[u+1][_+1];(u!==0||o>0)&&m.push(x,P,M),(u!==n-1||l<Math.PI)&&m.push(P,A,M)}this.setIndex(m),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class s extends gn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new I,f=new I,p=new I;for(let m=0;m<=n;m++)for(let y=0;y<=i;y++){let g=y/i*r,d=m/n*Math.PI*2;f.x=(e+t*Math.cos(d))*Math.cos(g),f.y=(e+t*Math.cos(d))*Math.sin(g),f.z=t*Math.sin(d),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(y/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=i;y++){let g=(i+1)*m+y-1,d=(i+1)*(m-1)+y-1,u=(i+1)*(m-1)+y,_=(i+1)*m+y;o.push(g,d,_),o.push(d,u,_)}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ae=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function br(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function pg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var us=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends us{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=e,a=2*t-n;break;case xc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=e,l=2*n-t;break;case xc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-t)/(i-t),g=y*y,d=g*y,u=-p*d+2*p*g-p*y,_=(1+p)*d+(-1.5-2*p)*g+(-.5+p)*y+1,x=(-1-m)*d+(1.5+m)*g+.5*y,P=m*d-m*g;for(let A=0;A!==a;++A)r[A]=u*o[h+A]+_*o[c+A]+x*o[l+A]+P*o[f+A];return r}},Wa=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Xa=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&pg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Io,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,p=f-n,m=f+n;for(let y=0;y!==n;++y){let g=t[f+y];if(g!==t[p+y]||g!==t[m+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ar;var Pi=class extends An{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Rr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends An{};qa.prototype.ValueTypeName="color";var Ya=class extends An{};Ya.prototype.ValueTypeName="number";var Za=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vs=class extends An{InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.DefaultInterpolation=Ar;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends An{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Rr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends An{};$a.prototype.ValueTypeName="vector";var hh={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ja=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],y=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null}}},mg=new Ja,Ws=class{constructor(e){this.manager=e!==void 0?e:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends Ws{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hh.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Bs("img");function l(){h(),hh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Jr=class extends Ws{constructor(e){super(e)}load(e,t,n,i){let r=new mn,o=new Ka(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},fs=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Kr=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},aa=new St,uh=new I,fh=new I,jr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=class extends jr{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qr=class extends fs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ja}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dh=new St,Is=new I,la=new I,Qa=class extends jr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),n.position.copy(Is),la.copy(n.position),la.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(la),n.updateMatrixWorld(),i.makeTranslation(-Is.x,-Is.y,-Is.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh)}},di=class extends fs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var eo=class extends fs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ol="\\[\\]\\.:\\/",gg=new RegExp("["+ol+"]","g"),al="[^"+ol+"]",yg="[^"+ol.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",al),xg=/(WCOD+)?/.source.replace("WCOD",yg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),Mg=new RegExp("^"+_g+xg+vg+Eg+"$"),Sg=["material","materials","bones","map"],el=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=Mg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=el;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);var Tg=typeof location<"u"&&location.protocol==="file:",so=typeof window<"u"&&window.__SE_EMBEDDED__||null;function ro(s){return Tg&&so&&so.files&&so.files[s]?so.files[s]:"./"+s}var Oh=["concourse_floor","platform_wall","wall_white_tiles","restroom_tiles","tactile_tiles","ceiling","concrete_wall","metal_plate","rust_metal","shutter","seat_fabric"],Bh=["vending_red","vending_blue","poster_platform","poster_train","poster_lasttrain"],ll=["footsteps","footsteps_alt","jump","land","train_door","chime","vending_drop","vend_coin","vend_coins","breath_heavy","breath_panic","breath_heavy2","monster_breath","heartbeat","metal_creak","metal_creak2","metal_scrape","thud_knock","thud_low","pipe_thud","flicker","flicker_on","fluorescent_hum","metal_bang","door_bang","gate_hit","bang_echo","power_cut","power_down","switch_click","monster_growl","monster_growl2","monster_growl3","monster_growl_long","ambience_station","train_arrive","brake","jumpscare"];function bg(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var wg={concourse_floor:{base:[128,128,124],style:"tile",grout:[72,72,70],tile:4,rough:.82},platform_wall:{base:[150,150,146],style:"tile",grout:[90,90,88],tile:3,rough:.86},wall_white_tiles:{base:[210,210,205],style:"tile",grout:[120,122,120],tile:3,rough:.55},restroom_tiles:{base:[140,102,90],style:"tile",grout:[64,48,44],tile:4,rough:.6},tactile_tiles:{base:[205,168,40],style:"stud",grout:[110,92,30],tile:3,rough:.75},ceiling:{base:[190,190,184],style:"concrete",grout:[150,150,146],tile:2,rough:.9},concrete_wall:{base:[128,128,122],style:"concrete",grout:[80,80,76],tile:2,rough:.92},metal_plate:{base:[165,170,174],style:"metal",grout:[120,124,128],tile:3,rough:.45},rust_metal:{base:[132,92,62],style:"concrete",grout:[70,48,32],tile:2,rough:.8},shutter:{base:[150,154,156],style:"metal",grout:[100,104,106],tile:2,rough:.55},seat_fabric:{base:[48,122,82],style:"fabric",grout:[30,80,54],tile:4,rough:.92}};function Rg(s){let e=wg[s]||{base:[128,128,128],style:"concrete",grout:[80,80,80],tile:2,rough:.8},t=256,n=bg(s.split("").reduce((c,h)=>c+h.charCodeAt(0),7)),i=new Float32Array(t*t),r=c=>{let h=document.createElement("canvas");h.width=h.height=t;let f=h.getContext("2d");return c(f,h),h},o,a,l;if(e.style==="tile"||e.style==="stud"){let c=e.tile;o=r(f=>{f.fillStyle=`rgb(${e.grout.join(",")})`,f.fillRect(0,0,t,t);let p=t/c;for(let m=0;m<c;m++)for(let y=0;y<c;y++){let g=(n()-.5)*16;if(f.fillStyle=`rgb(${e.base.map(d=>Math.max(0,Math.min(255,d+g))).join(",")})`,f.fillRect(y*p+2,m*p+2,p-4,p-4),e.style==="stud")for(let d=0;d<4;d++)for(let u=0;u<4;u++)f.fillStyle="rgba(255,255,255,0.25)",f.beginPath(),f.arc(y*p+p*(.25+u*.17),m*p+p*(.25+d*.17),p*.045,0,6.3),f.fill()}for(let m=0;m<500;m++)f.fillStyle=`rgba(0,0,0,${n()*.06})`,f.fillRect(n()*t,n()*t,n()*20,n()*20)}),a=r(f=>{f.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,f.fillRect(0,0,t,t);let p=t/c;for(let m=0;m<c;m++)for(let y=0;y<c;y++){let g=e.rough+(n()-.5)*.15,d=Math.round(Math.max(0,Math.min(1,g))*255);f.fillStyle=`rgb(${d},${d},${d})`,f.fillRect(y*p+3,m*p+3,p-6,p-6),i[(m*p+p/2)*t+(y*p+p/2)]=1}});for(let f=0;f<t;f++)for(let p=0;p<t;p++){let m=p%(t/c)/(t/c),y=f%(t/c)/(t/c),g=Math.min(m,1-m,y,1-y);i[f*t+p]=g>.04?.8+n()*.15:.2}l=r(f=>{let p=f.createImageData(t,t);for(let m=0;m<t;m++)for(let y=0;y<t;y++){let g=i[m*t+(y-1+t)%t],d=i[m*t+(y+1)%t],u=i[(m-1+t)%t*t+y],_=i[(m+1)%t*t+y],x=(g-d)*2.2,P=(u-_)*2.2,A=1,M=Math.hypot(x,P,A),S=(m*t+y)*4;p.data[S]=Math.round((x/M*.5+.5)*255),p.data[S+1]=Math.round((P/M*.5+.5)*255),p.data[S+2]=Math.round((A/M*.5+.5)*255),p.data[S+3]=255}f.putImageData(p,0,0)})}else if(e.style==="metal"||e.style==="fabric")o=r((c,h)=>{c.fillStyle=`rgb(${e.base.join(",")})`,c.fillRect(0,0,t,t);for(let f=0;f<(e.style==="metal"?900:3e3);f++){let p=n()*(e.style==="metal"?.1:.16);c.fillStyle=(n()>.5?"rgba(255,255,255,":"rgba(0,0,0,")+p+")",e.style==="metal"?c.fillRect(0,n()*t,t,1+n()*1.5):c.fillRect(n()*t,n()*t,2+n()*5,1+n()*3)}}),a=r(c=>{c.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,c.fillRect(0,0,t,t);for(let h=0;h<1200;h++){let f=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.25))*255);c.fillStyle=`rgb(${f},${f},${f})`,c.fillRect(n()*t,n()*t,3,1)}}),l=r(c=>{c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,t,t);for(let h=0;h<900;h++){let f=128+Math.round((n()-.5)*60);c.fillStyle=`rgb(${f},${f},255)`,e.style==="metal"?c.fillRect(0,n()*t,t,1):c.fillRect(n()*t,n()*t,4,2)}});else{o=r(h=>{h.fillStyle=`rgb(${e.base.join(",")})`,h.fillRect(0,0,t,t);for(let f=0;f<9e3;f++){let p=n()>.5?255:0,m=n()*.07;h.fillStyle=`rgba(${p},${p},${p},${m})`;let y=1+n()*14;h.fillRect(n()*t,n()*t,y,y)}for(let f=0;f<26;f++){h.strokeStyle=`rgba(0,0,0,${.05+n()*.08})`,h.lineWidth=1+n()*2,h.beginPath();let p=n()*t,m=n()*t;h.moveTo(p,m),h.lineTo(p+(n()-.5)*60,m+n()*90),h.stroke()}}),a=r(h=>{h.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,h.fillRect(0,0,t,t);for(let f=0;f<4e3;f++){let p=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.3))*255);h.fillStyle=`rgb(${p},${p},${p})`,h.fillRect(n()*t,n()*t,3+n()*6,3+n()*6)}});for(let h=0;h<t*t;h++)i[h]=n();let c=new Float32Array(t*t);for(let h=0;h<t;h++)for(let f=0;f<t;f++){let p=0;for(let m=-1;m<=1;m++)for(let y=-1;y<=1;y++)p+=i[(h+m+t)%t*t+(f+y+t)%t];c[h*t+f]=p/9}l=r(h=>{let f=h.createImageData(t,t);for(let p=0;p<t;p++)for(let m=0;m<t;m++){let y=c[p*t+(m-1+t)%t],g=c[p*t+(m+1)%t],d=c[(p-1+t)%t*t+m],u=c[(p+1)%t*t+m],_=(y-g)*6,x=(d-u)*6,P=1,A=Math.hypot(_,x,P),M=(p*t+m)*4;f.data[M]=Math.round((_/A*.5+.5)*255),f.data[M+1]=Math.round((x/A*.5+.5)*255),f.data[M+2]=Math.round((P/A*.5+.5)*255),f.data[M+3]=255}h.putImageData(f,0,0)})}return{diff:o,nor:l,rough:a}}function Ag(s){let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");if(s.startsWith("vending")){let n=s==="vending_blue";t.fillStyle=n?"#1c3f9e":"#c21b1b",t.fillRect(0,0,512,768),t.fillStyle="#f2f4f8",t.fillRect(46,44,420,300);for(let i=0;i<3;i++)for(let r=0;r<12;r++)t.fillStyle=["#d22","#2a6","#29c","#e90","#333","#6ac"][Math.floor(Math.random()*6)],t.fillRect(58+r*33,80+i*86,24,62);t.fillStyle="#1b1d24",t.fillRect(46,520,420,110),t.fillStyle="#e8e8ee",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("DRINK  \u3064\u3081\u305F\u301C\u3044",256,400)}else{let n=t.createLinearGradient(0,0,0,768);n.addColorStop(0,"#1b2733"),n.addColorStop(.55,"#0e141b"),n.addColorStop(1,"#05070a"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#3c4d5e",t.lineWidth=3;for(let i=0;i<24;i++)t.beginPath(),t.moveTo(0,180+i*22),t.lineTo(512,220+i*22),t.stroke();t.fillStyle="#f0f0ea",t.font="bold 46px sans-serif",t.textAlign="center",t.fillText(s==="poster_platform"?"\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5":s==="poster_train"?"\u5730\u4E0B\u9244\u306E\u5B89\u5168":"\u7D42\u96FB LAST TRAIN",256,640)}return e}var oo=class{constructor(e){this.renderer=e,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.tex={},this.single={},this.loaded=0,this.total=Oh.length*3+Bh.length,this.failed=[],this._pending=[]}_configure(e,t){e.wrapS=e.wrapT=ai,e.anisotropy=this.maxAniso,e.colorSpace=t?dt:rn,e.needsUpdate=!0}init(e){let t=new Jr,n=[];for(let i of Oh){let r=Rg(i),o={};for(let a of["diff","nor","rough"]){let l=new Nn(r[a]);this._configure(l,a==="diff"),o[a]=l;let c=ro(`assets/textures/${i}_${a}.jpg`);n.push(new Promise(h=>{t.load(c,f=>{l.image=f.image,l.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),h(!0)},void 0,()=>{this.failed.push(`${i}_${a}`),this.loaded++,e&&e(this.loaded,this.total),h(!1)})}))}this.tex[i]=o}for(let i of Bh){let r=Ag(i),o=new Nn(r);o.colorSpace=dt,o.anisotropy=this.maxAniso,o.needsUpdate=!0,this.single[i]=o;let a=ro(`assets/img/${i}.jpg`);n.push(new Promise(l=>{t.load(a,c=>{o.image=c.image,o.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),l(!0)},void 0,()=>{this.failed.push(i),this.loaded++,e&&e(this.loaded,this.total),l(!1)})}))}return Promise.all(n)}};var Cg={footsteps:["noiseThump",140,60,.11,.5],footsteps_alt:["noiseThump",120,55,.11,.5],jump:["sweep",180,340,.18,.25],land:["thump",110,45,.18,.9],thud_low:["thump",70,32,.35,1],thud_knock:["knock",90,45,.28,.9],pipe_thud:["knock",130,70,.5,.8],train_door:["hiss",900,300,1.2,.4],chime:["chime",660,880,1.6,.35],vending_drop:["drop",160,55,.5,.9],vend_coin:["chime",1200,1500,.25,.3],vend_coins:["coins",900,400,.8,.5],breath_heavy:["breath",.5,0,1.4,.5],breath_panic:["breath",.65,0,1,.55],breath_heavy2:["breath",.5,0,1.4,.5],monster_breath:["breath",.22,0,1.8,.6],heartbeat:["heartbeat",0,0,.9,.8],metal_creak:["creak",320,180,1.4,.5],metal_creak2:["creak",420,220,1,.5],metal_scrape:["creak",700,260,1.2,.45],flicker:["flicker",0,0,.9,.5],flicker_on:["flicker",0,0,.7,.5],fluorescent_hum:["hum",100,0,2,.25],metal_bang:["bang",170,70,.5,.9],door_bang:["bang",120,50,.45,.9],gate_hit:["bang",240,90,.4,.8],bang_echo:["bang",140,60,.9,.9],power_cut:["powerdown",220,40,.9,.8],power_down:["powerdown",260,45,.9,.8],switch_click:["click",1500,600,.07,.6],monster_growl:["growl",95,55,1.2,.7],monster_growl2:["growl",80,48,1.4,.7],monster_growl3:["growl",110,60,.9,.7],monster_growl_long:["growl",70,38,2.6,.85],ambience_station:["hum",55,0,3,.35],train_arrive:["rumble",70,35,3,.5],brake:["creak",950,420,2,.4],jumpscare:["scream",520,1300,.9,.9]},ao=class{constructor(){this.clips={},this.pools={},this.unlocked=!1,this.ctx=null,this.listener={x:0,y:0,z:0},this.failed=[],this.loops=[],this.masterVolume=1,this.playingCount=0}preload(e){let t=0,n=ll.length,i=ll.map(r=>new Promise(o=>{let a=ro(`assets/sounds/${r}.mp3`),l=new Audio;l.preload="auto";let c=!1,h=f=>{c||(c=!0,this.clips[r]={ok:f,el:l,pool:[]},f||this.failed.push(r),t++,e&&e(t,n),o())};l.addEventListener("canplaythrough",()=>h(!0),{once:!0}),l.addEventListener("error",()=>h(!1),{once:!0}),l.src=a;try{l.load()}catch{}setTimeout(()=>h(!l.error&&l.readyState>=1),6e3)}));return Promise.all(i)}unlock(){if(!this.unlocked){this.unlocked=!0;try{let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}for(let e of Object.keys(this.clips)){let t=this.clips[e];if(t.ok){for(let n=0;n<4;n++){let i=new Audio;i.preload="auto",i.src=t.el.src;try{i.load()}catch{}t.pool.push(i)}t.idx=0}}this._startAmbienceSynth()}}_startAmbienceSynth(){if(this.ctx)try{let e=this.ctx,t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0),r=0;for(let c=0;c<t;c++){let h=Math.random()*2-1;r=(r+.02*h)/1.02,i[c]=r*3.2}let o=e.createBufferSource();o.buffer=n,o.loop=!0;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=240;let l=e.createGain();l.gain.value=.1,o.connect(a),a.connect(l),l.connect(e.destination),o.start(),this.humNode={g:l}}catch{}}setListener(e,t,n){this.listener.x=e,this.listener.y=t,this.listener.z=n}_ensureCtx(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}catch{return null}if(this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}return this.ctx}_noiseBuffer(e=2){let t=this.ctx,n=t.createBuffer(1,Math.ceil(t.sampleRate*e),t.sampleRate),i=n.getChannelData(0),r=0;for(let o=0;o<i.length;o++){let a=Math.random()*2-1;r=(r+.02*a)/1.02,i[o]=r*3.2}return n}startTrainRumble(){let e=this._ensureCtx();if(!(!e||this.train))try{let t=e.createBufferSource();t.buffer=this._noiseBuffer(3),t.loop=!0;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.7;let i=e.createGain();i.gain.value=0,t.connect(n),n.connect(i),i.connect(e.destination),t.start();let r=e.createOscillator();r.type="sine",r.frequency.value=44;let o=e.createGain();o.gain.value=0,r.connect(o),o.connect(e.destination),r.start(),this.train={src:t,lp:n,g:i,sub:r,sg:o,level:1,phase:0,on:!0},this.setTrainSpeed(1)}catch{}}setTrainSpeed(e){if(!this.train)return;let t=this.train;e=Math.max(0,Math.min(1,e)),t.level=e;let n=this.ctx.currentTime;try{t.g.gain.setTargetAtTime(.06+.34*e,n,.06),t.sg.gain.setTargetAtTime(.04+.22*e,n,.08),t.lp.frequency.setTargetAtTime(90+520*e,n,.08),t.sub.frequency.setTargetAtTime(32+22*e,n,.1)}catch{}}stopTrainRumble(){if(!this.train)return;let e=this.train;e.on=!1;let t=this.ctx.currentTime;try{e.g.gain.setTargetAtTime(0,t,.12),e.sg.gain.setTargetAtTime(0,t,.12),setTimeout(()=>{try{e.src.stop(),e.sub.stop()}catch{}},900)}catch{}this.train=null}_railClack(e){let t=this.ctx;if(t)try{let n=t.currentTime,i=Math.ceil(t.sampleRate*.09),r=t.createBuffer(1,i,t.sampleRate),o=r.getChannelData(0);for(let p=0;p<i;p++){let m=p/i;o[p]=(Math.random()*2-1)*Math.exp(-m*14)*(p<12?p/12:1)}let a=t.createBufferSource();a.buffer=r;let l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=190+Math.random()*60,l.Q.value=1.4;let c=t.createGain();c.gain.value=e,a.connect(l),l.connect(c),c.connect(t.destination),a.start(n);let h=t.createOscillator();h.type="sine",h.frequency.setValueAtTime(72,n),h.frequency.exponentialRampToValueAtTime(40,n+.1);let f=t.createGain();f.gain.setValueAtTime(e*.9,n),f.gain.exponentialRampToValueAtTime(1e-4,n+.12),h.connect(f),f.connect(t.destination),h.start(n),h.stop(n+.13)}catch{}}startWind(){let e=this._ensureCtx();if(!(!e||this.wind))try{let t=e.createBufferSource();t.buffer=this._noiseBuffer(3),t.loop=!0;let n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=520,n.Q.value=.5;let i=e.createGain();i.gain.value=0,t.connect(n),n.connect(i),i.connect(e.destination),t.start(),i.gain.setTargetAtTime(.28,e.currentTime,.5),this.wind={src:t,bp:n,g:i}}catch{}}stopWind(){if(!this.wind)return;let e=this.wind;this.wind=null;try{e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.3),setTimeout(()=>{try{e.src.stop()}catch{}},1200)}catch{}}_getClip(e){let t=this.clips[e];return t||(t={ok:!1,el:null,pool:[],idx:0},this.clips[e]=t),t}play(e,t={}){if(!this.unlocked)return;let n=t.volume!==void 0?t.volume:1,i=t.rate!==void 0?t.rate:1,r=n;if(t.pos){let a=t.pos.x-this.listener.x,l=t.pos.y-this.listener.y,c=t.pos.z-this.listener.z,h=Math.hypot(a,l,c),f=t.range||20;if(h>f)return;let p=Math.max(0,1-h/f);if(r*=Math.pow(p,1.5),r<.012)return;i*=1-Math.min(.08,h*.002)}r=Math.max(0,Math.min(1,r*this.masterVolume));let o=this._getClip(e);if(o.ok&&o.pool&&o.pool.length){let a=null;for(let l=0;l<o.pool.length;l++){let c=o.pool[(o.idx+l)%o.pool.length];if(c.paused||c.ended){a=c,o.idx=(o.idx+l+1)%o.pool.length;break}}a||(a=o.pool[o.idx],o.idx=(o.idx+1)%o.pool.length);try{a.pause(),a.currentTime=.001,a.volume=r,a.playbackRate=Math.max(.55,Math.min(2.2,i));let l=a.play();l&&l.catch&&l.catch(()=>{this.synth(e,{volume:r,rate:i})});return}catch{}}this.synth(e,{volume:r,rate:i})}play3d(e,t,n={}){this.play(e,{...n,pos:t})}makeLoop(e,t={}){let n=t.volume!==void 0?t.volume:.5,i=t.rate!==void 0?t.rate:1,r=this._getClip(e),o=null,a=!1;if(r.ok){o=new Audio(r.el.src),o.loop=!0,o.preload="auto",o.volume=0,o.playbackRate=i,r.loopEl=r.loopEl||[],r.loopEl.push(o);try{o.load()}catch{}}let l={name:e,targetVol:0,targetRate:i,el:o,stopped:!1,started:!1,setVolume:c=>{l.targetVol=Math.max(0,Math.min(1.5,c))},setRate:c=>{l.targetRate=c},start:()=>{if(!l.started&&(l.started=!0,o))try{o.volume=.001,o.play().catch(()=>{})}catch{}},stop:()=>{if(a=!0,l.stopped=!0,o)try{o.pause()}catch{}},update:c=>{if(a)return;let h=o?o.volume:0,f=h+(l.targetVol-h)*Math.min(1,c*6);o&&(o.volume=Math.max(0,Math.min(1,f*this.masterVolume)),Math.abs(o.playbackRate-l.targetRate)>.01&&(o.playbackRate=Math.max(.5,Math.min(2.2,l.targetRate)))),l.curVol=f}};return this.loops.push(l),l}synth(e,t={}){if(!this.ctx)try{let m=window.AudioContext||window.webkitAudioContext;m&&(this.ctx=new m)}catch{return}let n=this.ctx;if(!n)return;if(n.state==="suspended")try{n.resume()}catch{}let i=Cg[e]||["thump",120,60,.2,.5],[r,o,a,l,c]=i,h=Math.max(0,Math.min(1,c*(t.volume!==void 0?Math.min(1,t.volume):1)*.5)),f=t.rate||1,p=n.currentTime;try{if(r==="chime"){[0,.28,.56].forEach((g,d)=>{let u=n.createOscillator(),_=n.createGain();u.type="sine",u.frequency.value=[o,a,o*1.25][d],_.gain.setValueAtTime(1e-4,p+g),_.gain.exponentialRampToValueAtTime(h*.5,p+g+.02),_.gain.exponentialRampToValueAtTime(1e-4,p+g+.7),u.connect(_),_.connect(n.destination),u.start(p+g),u.stop(p+g+.75)});return}if(r==="heartbeat"){[0,.24].forEach((g,d)=>{let u=n.createOscillator(),_=n.createGain();u.type="sine",u.frequency.setValueAtTime(d?52:62,p+g),u.frequency.exponentialRampToValueAtTime(34,p+g+.16),_.gain.setValueAtTime(1e-4,p+g),_.gain.exponentialRampToValueAtTime(h*(d?.65:1),p+g+.015),_.gain.exponentialRampToValueAtTime(1e-4,p+g+.2),u.connect(_),_.connect(n.destination),u.start(p+g),u.stop(p+g+.22)});return}if(r==="noiseThump"||r==="thump"||r==="knock"||r==="bang"||r==="drop"||r==="click"||r==="hiss"||r==="rumble"||r==="flicker"||r==="breath"||r==="scream"||r==="powerdown"||r==="coins"){let g=Math.ceil(n.sampleRate*l),d=n.createBuffer(1,g,n.sampleRate),u=d.getChannelData(0);for(let A=0;A<g;A++){let M=A/g,S=r==="breath"?Math.sin(Math.PI*M)*(.6+.4*Math.sin(M*20)):r==="flicker"?(Math.random()>.55?1:.1)*(1-M):r==="scream"?M<.1?M*10:Math.max(0,1-M):Math.exp(-M*(r==="bang"||r==="knock"?7:16));u[A]=(Math.random()*2-1)*S}let _=n.createBufferSource();_.buffer=d,_.playbackRate.value=f;let x=n.createBiquadFilter();x.type=r==="hiss"||r==="breath"||r==="flicker"||r==="scream"?"bandpass":"lowpass",x.frequency.value=r==="hiss"?2200:r==="breath"?o*700:r==="rumble"?140:r==="knock"?520:r==="bang"?320:r==="click"?2400:360,x.Q.value=1.2;let P=n.createGain();if(P.gain.value=h,_.connect(x),x.connect(P),P.connect(n.destination),_.start(p),["noiseThump","thump","knock","bang","drop","powerdown"].includes(r)){let A=n.createOscillator(),M=n.createGain();A.type="sine",A.frequency.setValueAtTime(o*f,p),A.frequency.exponentialRampToValueAtTime(Math.max(20,a*f),p+l*.9),M.gain.setValueAtTime(h*.9,p),M.gain.exponentialRampToValueAtTime(1e-4,p+l),A.connect(M),M.connect(n.destination),A.start(p),A.stop(p+l+.02)}if(r==="drop"){let A=p+.12,M=n.createOscillator(),S=n.createGain();M.type="triangle",M.frequency.setValueAtTime(o,A),M.frequency.exponentialRampToValueAtTime(a,A+.18),S.gain.setValueAtTime(h,A),S.gain.exponentialRampToValueAtTime(1e-4,A+.25),M.connect(S),S.connect(n.destination),M.start(A),M.stop(A+.28)}if(r==="coins")for(let A=0;A<5;A++){let M=p+A*.09+Math.random()*.03,S=n.createOscillator(),H=n.createGain();S.type="square",S.frequency.value=1600+Math.random()*2200,H.gain.setValueAtTime(h*.35,M),H.gain.exponentialRampToValueAtTime(1e-4,M+.09),S.connect(H),H.connect(n.destination),S.start(M),S.stop(M+.1)}return}let m=n.createOscillator(),y=n.createGain();if(r==="growl"){m.type="sawtooth",m.frequency.setValueAtTime(o*f,p),m.frequency.linearRampToValueAtTime(a*f,p+l);let g=n.createOscillator(),d=n.createGain();g.frequency.value=18,d.gain.value=16,g.connect(d),d.connect(m.frequency),g.start(p),g.stop(p+l);let u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=480,y.gain.setValueAtTime(1e-4,p),y.gain.exponentialRampToValueAtTime(h,p+.08),y.gain.exponentialRampToValueAtTime(1e-4,p+l),m.connect(u),u.connect(y),y.connect(n.destination)}else if(r==="creak"){m.type="sawtooth",m.frequency.setValueAtTime(o*f,p),m.frequency.linearRampToValueAtTime(a*f,p+l);let g=n.createBiquadFilter();g.type="bandpass",g.frequency.value=1100,g.Q.value=6,y.gain.setValueAtTime(1e-4,p),y.gain.linearRampToValueAtTime(h*.5,p+l*.2),y.gain.linearRampToValueAtTime(1e-4,p+l),m.connect(g),g.connect(y),y.connect(n.destination)}else m.type="sine",m.frequency.setValueAtTime(o*f,p),m.frequency.linearRampToValueAtTime(a*f||o,p+l),y.gain.setValueAtTime(1e-4,p),y.gain.linearRampToValueAtTime(h,p+Math.min(.05,l*.3)),y.gain.exponentialRampToValueAtTime(1e-4,p+l),m.connect(y),y.connect(n.destination);m.start(p),m.stop(p+l+.05)}catch{}}uiBeep(e=880,t=.08,n=.15){if(!this.unlocked)return;if(!this.ctx)try{let r=window.AudioContext||window.webkitAudioContext;r&&(this.ctx=new r)}catch{return}let i=this.ctx;if(i)try{let r=i.createOscillator(),o=i.createGain();r.type="square",r.frequency.value=e,o.gain.setValueAtTime(n,i.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+t),r.connect(o),o.connect(i.destination),r.start(),r.stop(i.currentTime+t+.02)}catch{}}update(e){for(let t of this.loops)t.update(e);if(this.train&&this.train.on){let t=this.train;if(t.phase+=e*(1.1+4.4*t.level),t.phase>=1){t.phase-=1;let n=(.12+.42*t.level)*(.85+Math.random()*.3);t.level>.03&&this._railClack(n),t.level>.25&&setTimeout(()=>{this._railClack(n*.7)},78)}}if(this.wind&&this.ctx)try{let t=this.ctx.currentTime;this.wind.bp.frequency.setTargetAtTime(480+Math.sin(t*1.3)*190+Math.sin(t*.47)*90,t,.2)}catch{}}};var Fh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Pg=`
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
uniform float uExhaust;     // exhaustion 0..1
uniform float uFlash;       // damage flash 0..1
uniform float uBuff;        // vending buff 0..1
uniform float uGlitch;      // glitch intensity 0..1
uniform float uWhite;       // white fade 0..1 (win)
uniform float uBlack;       // black fade 0..1 (intro / death)
uniform float uPower;       // blackout 0..1 (1 = lights out)
uniform float uExposure;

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
  for (int i = 0; i < TAPS; i++) {
    float t = (float(i) / float(TAPS - 1)) - 0.5;
    vec2 duv = uv + uBlur * t + (uv - 0.5) * uRadial * t;
    duv.x += exhShift;
    vec2 coff = vec2(ca + pulse * 0.5, 0.0);
    vec3 s;
    s.r = sampleScene(duv + coff).r;
    s.g = sampleScene(duv).g;
    s.b = sampleScene(duv - coff).b;
    col += s;
  }
  col /= float(TAPS);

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
  // scanlines \u2014 faint
  float scan = 0.5 + 0.5 * sin(uv.y * uRes.y * 3.14159265);
  col *= 1.0 - 0.055 * scan;
  // film grain \u2014 kept low so shapes stay clean, slightly heavier in the dark
  vec2 px = uv * uRes;
  float g1 = hash(px + fract(uTime * 13.7) * 311.0);
  float g2 = hash(px * 0.5 + fract(uTime * 7.3) * 97.0);
  float grain = (g1 - 0.5) * 0.040 + (g2 - 0.5) * 0.022;
  float darkBoost = 1.0 + (1.0 - smoothstep(0.0, 0.35, lum)) * 0.45;
  col += grain * (0.85 + uPower * 0.55 + uGlitch * 0.8) * darkBoost;
  // moving tracking band (VHS head-switch / tape noise)
  float bandY = fract(uv.y * 0.9 - uTime * 0.09);
  float band = smoothstep(0.030, 0.0, abs(bandY - 0.5));
  col += band * (hash(vec2(px.x * 0.5, floor(uTime * 30.0))) - 0.46) * 0.040;
  // static snow when glitching
  if (uGlitch > 0.01) {
    float snow = hash(px * 1.7 + floor(uTime * 40.0) * 59.0);
    col = mix(col, vec3(snow), uGlitch * 0.075 * step(0.62, snow));
  }
  // vignette + danger / exhaustion edges
  float r = length((uv - 0.5) * vec2(1.15, 1.0));
  float vig = smoothstep(0.34, 0.90, r);
  col *= 1.0 - vig * 0.50;
  col = mix(col, vec3(0.13, 0.005, 0.005), vig * (uExhaust * 0.42 + uDanger * 0.26 * (0.6 + 0.4 * sin(uTime * 5.0))));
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
`,Lg=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tComp;
void main() {
  gl_FragColor = vec4(texture2D(tComp, vUv).rgb, 1.0);
}
`,lo=class{constructor(e){this.renderer=e,this.lowH=480,this.sceneRT=new nn(4,4,{minFilter:Pt,magFilter:Pt,type:Dn,format:dn,depthBuffer:!0,stencilBuffer:!1}),this.compRT=[new nn(4,4,{minFilter:Pt,magFilter:Pt,depthBuffer:!1}),new nn(4,4,{minFilter:Pt,magFilter:Pt,depthBuffer:!1})],this.cur=0,this.uniforms={tScene:{value:this.sceneRT.texture},tHist:{value:this.compRT[1].texture},uRes:{value:new pe(4,4)},uTime:{value:0},uChroma:{value:0},uChromaBase:{value:65e-5},uBlur:{value:new pe(0,0)},uRadial:{value:0},uTrail:{value:0},uDanger:{value:0},uExhaust:{value:0},uFlash:{value:0},uBuff:{value:0},uGlitch:{value:0},uWhite:{value:0},uBlack:{value:0},uPower:{value:0},uExposure:{value:1}},this.quadGeo=new Me(2,2),this.compMat=new on({vertexShader:Fh,fragmentShader:Pg,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.blitMat=new on({vertexShader:Fh,fragmentShader:Lg,uniforms:{tComp:{value:null}},depthTest:!1,depthWrite:!1}),this.quadMesh=new q(this.quadGeo,this.compMat),this.quadMesh.frustumCulled=!1,this.quadScene=new cs,this.quadScene.add(this.quadMesh),this.quadCam=new ls}setSize(e,t){let n=e/Math.max(1,t),i=this.lowH,r=Math.max(16,Math.round(i*n));this.sceneRT.setSize(r,i),this.compRT[0].setSize(r,i),this.compRT[1].setSize(r,i),this.uniforms.uRes.value.set(r,i),this.renderer.setSize(e,t,!1)}render(e,t,n){let i=this.renderer;i.setRenderTarget(this.sceneRT),i.clear(),i.render(e,t);let r=1-this.cur,o=this.uniforms;o.tHist.value=this.compRT[this.cur].texture,o.uTime.value=n.time,o.uChroma.value=n.chroma,o.uBlur.value.set(n.blurX,n.blurY),o.uRadial.value=n.radial,o.uTrail.value=n.trail,o.uDanger.value=n.danger,o.uExhaust.value=n.exhaust,o.uFlash.value=n.flash,o.uBuff.value=n.buff,o.uGlitch.value=n.glitch,o.uWhite.value=n.white,o.uBlack.value=n.black,o.uPower.value=n.power,o.uExposure.value=n.exposure,this.quadMesh.material=this.compMat,i.setRenderTarget(this.compRT[r]),i.render(this.quadScene,this.quadCam),this.blitMat.uniforms.tComp.value=this.compRT[r].texture,this.quadMesh.material=this.blitMat,i.setRenderTarget(null),i.render(this.quadScene,this.quadCam),this.cur=r}resetHistory(){let e=this.renderer,t=e.getRenderTarget();for(let n of this.compRT)e.setRenderTarget(n),e.setClearColor(0,1),e.clear();e.setRenderTarget(t)}};var ms=class s extends q{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ht;let n=this,i=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Rn,f=new I,p=new I,m=new I,y=new St,g=new I(0,0,-1),d=new pt,u=new I,_=new I,x=new pt,P=new St,A=this.camera,M=new nn(r,o,{samples:c,type:Ri}),S=new on({name:l.name!==void 0?l.name:"unspecified",uniforms:ds.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=M.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=P,this.material=S,this.onBeforeRender=function(H,E,b){if(p.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(b.matrixWorld),y.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(y),u.subVectors(p,m),u.dot(f)>0)return;u.reflect(f).negate(),u.add(p),y.extractRotation(b.matrixWorld),g.set(0,0,-1),g.applyMatrix4(y),g.add(m),_.subVectors(p,g),_.reflect(f).negate(),_.add(p),A.position.copy(u),A.up.set(0,1,0),A.up.applyMatrix4(y),A.up.reflect(f),A.lookAt(_),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(A.projectionMatrix),P.multiply(A.matrixWorldInverse),P.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(A.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=A.projectionMatrix;x.x=(Math.sign(d.x)+B.elements[8])/B.elements[0],x.y=(Math.sign(d.y)+B.elements[9])/B.elements[5],x.z=-1,x.w=(1+B.elements[10])/B.elements[14],d.multiplyScalar(2/d.dot(x)),B.elements[2]=d.x,B.elements[6]=d.y,B.elements[10]=d.z+1-a,B.elements[14]=d.w,n.visible=!1;let D=H.getRenderTarget(),F=H.xr.enabled,w=H.shadowMap.autoUpdate;H.xr.enabled=!1,H.shadowMap.autoUpdate=!1,H.setRenderTarget(M),H.state.buffers.depth.setMask(!0),H.autoClear===!1&&H.clear(),H.render(E,A),H.xr.enabled=F,H.shadowMap.autoUpdate=w,H.setRenderTarget(D);let L=b.viewport;L!==void 0&&H.state.viewport(L),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};ms.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ig(s,e,t){let n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return s}function rt(s,e,t=1,n=1){let i=new Me(s,e);return Ig(i,s/t,e/n)}function _n(s,e,t,n=1){let i=new k(s,e,t),r=i.attributes.uv,o=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]];for(let a=0;a<6;a++){let[l,c]=o[a];for(let h=0;h<4;h++){let f=a*4+h;r.setXY(f,r.getX(f)*l/n,r.getY(f)*c/n)}}return i}function wt(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Nn(n);r.colorSpace=dt,r.anisotropy=4;let o=a=>(a&a-1)===0;return(!o(s)||!o(e))&&(r.generateMipmaps=!1,r.minFilter=Pt),r}var nt='"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';function ul(s){let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zh(s,e){let t=e==="green",n=t?"#3dff8a":"#ff3b30",i=t?"#04140b":"#1c0505";return wt(512,160,(r,o,a)=>{r.fillStyle=i,r.fillRect(0,0,o,a),r.fillStyle=n,r.fillRect(0,0,o,10),r.fillRect(0,a-10,o,10),r.beginPath(),r.arc(84,80,52,0,6.3),r.fillStyle=n,r.fill(),r.fillStyle=i,r.font=`900 66px ${nt}`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(s),84,84),r.fillStyle=n,r.textAlign="left",r.font=`900 50px ${nt}`,r.fillText(e==="red"?"\u51FA\u53E3 \u5C01\u9396":"\u51FA\u53E3  EXIT",158,56),r.fillStyle="#ffffff",r.font=`700 42px ${nt}`,r.fillText(e==="red"?`${s}\uBC88 \uCD9C\uAD6C \uBD09\uC1C4`:`${s}\uBC88 \uCD9C\uAD6C`,158,112)})}function Dg(){return wt(1024,220,(s,e,t)=>{s.fillStyle="#0c1630",s.fillRect(0,0,e,t),s.fillStyle="#1fa85c",s.fillRect(0,t-44,e,22),s.fillStyle="#ffd54a",s.fillRect(0,t-22,e,8),s.fillStyle="#ffffff",s.textAlign="left",s.textBaseline="middle",s.font=`900 78px ${nt}`,s.fillText("\uC544\uC624\uBC14\uC5ED",48,86),s.font=`700 44px ${nt}`,s.fillStyle="#dfe8ff",s.fillText("\u9752\u8449\u99C5  AOBA STATION",420,78),s.font=`600 32px ${nt}`,s.fillStyle="#9fb4d8",s.fillText("M-12  \xB7  SUBWAY LINE",48,152)})}function Ug(s,e){return wt(1024,150,(t,n,i)=>{t.fillStyle="#101418",t.fillRect(0,0,n,i),t.strokeStyle="#2c343c",t.lineWidth=6,t.strokeRect(3,3,n-6,i-6),t.fillStyle="#f5f5f0",t.textAlign="center",t.textBaseline="middle",t.font=`800 54px ${nt}`,t.fillText(s,n/2,56),t.fillStyle="#a9c7e8",t.font=`600 34px ${nt}`,t.fillText(e,n/2,112)})}function Ng(){return wt(256,256,(s,e)=>{s.clearRect(0,0,e,e),s.beginPath(),s.arc(128,128,120,0,6.3),s.fillStyle="#e9e7df",s.fill(),s.lineWidth=10,s.strokeStyle="#15181c",s.stroke(),s.fillStyle="#15181c";for(let n=0;n<12;n++){let i=n/12*Math.PI*2;s.beginPath(),s.arc(128+Math.sin(i)*98,128-Math.cos(i)*98,n%3===0?8:4,0,6.3),s.fill()}let t=(n,i,r)=>{s.save(),s.translate(128,128),s.rotate(n),s.beginPath(),s.moveTo(0,14),s.lineTo(0,-i),s.lineWidth=r,s.lineCap="round",s.strokeStyle="#15181c",s.stroke(),s.restore()};t(.28/12*Math.PI*2,58,10),t(17/60*Math.PI*2,88,6),s.beginPath(),s.arc(128,128,9,0,6.3),s.fillStyle="#b32020",s.fill()})}function Wh(s){return wt(128,128,(e,t)=>{let n=e.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,s),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)})}function cl(){let s=wt(256,64,(e,t,n)=>{e.fillStyle="#16140c",e.fillRect(0,0,t,n),e.fillStyle="#d9b21c";for(let i=-64;i<t+64;i+=48)e.beginPath(),e.moveTo(i,n),e.lineTo(i+24,n),e.lineTo(i+24+32,0),e.lineTo(i+32,0),e.closePath(),e.fill();for(let i=0;i<160;i++)e.fillStyle=`rgba(10,10,8,${.15+Math.random()*.35})`,e.fillRect(Math.random()*t,Math.random()*n,2+Math.random()*6,1+Math.random()*3)});return s.wrapS=s.wrapT=ai,s}function Hg(){let s=ul(20040817),e=wt(1024,256,(t,n,i)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#070a0f"),r.addColorStop(.5,"#10161d"),r.addColorStop(1,"#05070a"),t.fillStyle=r,t.fillRect(0,0,n,i);for(let l=0;l<4;l++){let c=l*256+52,h=t.createLinearGradient(c-40,0,c+70,0);h.addColorStop(0,"rgba(60,68,78,0)"),h.addColorStop(.5,"rgba(105,116,128,0.55)"),h.addColorStop(1,"rgba(30,36,44,0)"),t.fillStyle=h,t.fillRect(c-40,0,110,i),t.fillStyle="rgba(170,184,196,0.28)",t.fillRect(c+4,20,4,i-40)}for(let l=0;l<5;l++)t.fillStyle=`rgba(${70+l*16},${78+l*16},${86+l*16},0.65)`,t.fillRect(0,14+l*8,n,2+l%2);for(let l=0;l<90;l++){let c=24+s()*(i-60),h=90+s()*260,f=s()*n,p=.04+s()*.12,m=t.createLinearGradient(f,0,f+h,0);m.addColorStop(0,"rgba(190,205,220,0)"),m.addColorStop(.7,`rgba(190,205,220,${p})`),m.addColorStop(1,"rgba(190,205,220,0)"),t.fillStyle=m,t.fillRect(f,c,h,1+s()*2)}let o=(l,c,h,f,p,m)=>{for(let y of[0,-n,n]){let g=t.createLinearGradient(l+y-h,0,l+y+h*.35,0);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.78,p.replace("A",String(m))),g.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=g,t.fillRect(l+y-h,c,h*1.35,f);let d=t.createRadialGradient(l+y,c+f/2,1,l+y,c+f/2,f*5);d.addColorStop(0,p.replace("A",String(m))),d.addColorStop(.4,p.replace("A",String(m*.45))),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(l+y-f*5,c+f/2-f*5,f*10,f*10)}};for(let l=0;l<9;l++)o(Math.floor(s()*n),20+s()*56,110+s()*150,7+s()*8,s()>.35?"rgba(205,224,242,A)":"rgba(255,214,150,A)",.95);for(let l=0;l<4;l++)o(Math.floor(s()*n),150+s()*44,70+s()*80,8,"rgba(255,186,120,A)",.55);o(420,68,130,12,"rgba(255,70,50,A)",1);let a=t.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(150,160,170,0.08)"),a.addColorStop(.5,"rgba(205,216,228,0.6)"),a.addColorStop(1,"rgba(150,160,170,0.08)"),t.fillStyle=a,t.fillRect(0,220,n,3),t.fillStyle="rgba(140,150,162,0.28)",t.fillRect(0,238,n,4)});return e.wrapS=ai,e.wrapT=fn,e}var hl=[{name:"COLA",c1:"#c81f1f",c2:"#f4f4f0",fg:"#ffffff"},{name:"METRIC",c1:"#e9e4d2",c2:"#b32020",fg:"#1c1c1c"},{name:"\u7DD1\u8336",c1:"#2f7a3c",c2:"#d6e9b8",fg:"#f4f4e6"},{name:"COFFEE",c1:"#2a1a12",c2:"#c9a15a",fg:"#f4e2b8"},{name:"AQUA",c1:"#1f6fc8",c2:"#d9f0ff",fg:"#ffffff"},{name:"ENERGY",c1:"#c8b21c",c2:"#191919",fg:"#ffffff"},{name:"ORANGE",c1:"#e07a1a",c2:"#ffe7b8",fg:"#ffffff"},{name:"CIDER",c1:"#1f9a8a",c2:"#eaf6f0",fg:"#ffffff"}];function Xh(s){let e=hl[s%hl.length];return wt(128,128,(t,n,i)=>{t.fillStyle=e.c1,t.fillRect(0,0,n,i),t.fillStyle=e.c2,t.fillRect(0,14,n,12),t.fillRect(0,i-22,n,10),t.fillStyle="#c4c8cc",t.fillRect(0,0,n,12),t.fillRect(0,i-12,n,12),t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,11,n,2),t.fillRect(0,i-14,n,2),t.fillStyle=e.c1,t.fillRect(n*.42,18,n*.16,i-40),t.fillStyle=e.fg,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${e.name.length>5?19:25}px ${nt}`,t.save(),t.translate(n/2,i/2),t.rotate(-Math.PI/2),t.fillText(e.name,0,0),t.restore(),t.fillStyle="rgba(255,255,255,0.22)",t.fillRect(10,12,9,i-24),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(n-16,12,16,i-24)})}function Og(s,e,t){let n=ul(900+s*77);return wt(256,200,(i,r,o)=>{i.fillStyle="#0a161c",i.fillRect(0,0,r,o);let a=r*(.38+n()*.24),l=o*.48;i.fillStyle="#1a2c34",i.beginPath(),i.moveTo(0,0),i.lineTo(r,0),i.lineTo(r,o),i.lineTo(0,o),i.closePath(),i.fill(),i.fillStyle="#263e46",i.beginPath(),i.moveTo(0,o*.08),i.lineTo(a-26,l-16),i.lineTo(a+26,l-16),i.lineTo(r,o*.08),i.closePath(),i.fill(),i.fillStyle="#16272e",i.beginPath(),i.moveTo(0,o),i.lineTo(r,o),i.lineTo(a+26,l+22),i.lineTo(a-26,l+22),i.closePath(),i.fill(),i.fillStyle="#33505a",i.beginPath(),i.moveTo(0,0),i.lineTo(a-26,l-16),i.lineTo(a-26,l+22),i.lineTo(0,o),i.closePath(),i.fill(),i.fillStyle="#20353d",i.beginPath(),i.moveTo(r,0),i.lineTo(a+26,l-16),i.lineTo(a+26,l+22),i.lineTo(r,o),i.closePath(),i.fill(),i.fillStyle="#e8f2ee",i.fillRect(a-18,l-14,36,11),i.fillStyle="rgba(210,232,232,0.35)",i.fillRect(a-30,l-1,60,24),i.strokeStyle="rgba(170,205,205,0.25)",i.lineWidth=1;for(let c=0;c<5;c++)i.beginPath(),i.moveTo(a-26-c*8,l+22+c*22),i.lineTo(a+26+c*8,l+22+c*22),i.stroke();t&&(i.fillStyle="rgba(232,236,228,0.92)",i.beginPath(),i.ellipse(a+4,l+16,8,18,0,0,6.3),i.fill(),i.beginPath(),i.arc(a+4,l,6,0,6.3),i.fill(),i.fillStyle="rgba(255,70,50,0.9)",i.beginPath(),i.arc(a+2,l-1,1.6,0,6.3),i.fill(),i.beginPath(),i.arc(a+6,l-1,1.6,0,6.3),i.fill());for(let c=0;c<o;c+=3)i.fillStyle="rgba(0,0,0,0.16)",i.fillRect(0,c,r,1);for(let c=0;c<300;c++)i.fillStyle=`rgba(210,240,240,${n()*.1})`,i.fillRect(n()*r,n()*o,2,1);i.fillStyle="#e4f2f2",i.font="700 13px monospace",i.textAlign="left",i.textBaseline="top",i.fillText(`CAM 0${s} ${e}`,8,6),i.textAlign="right",i.fillStyle="#cfe2e4",i.fillText("00:17:0"+s%9,r-8,6),i.fillStyle="#ff6150",i.beginPath(),i.arc(10,o-11,4,0,6.3),i.fill(),i.fillStyle="#e4f2f2",i.textAlign="left",i.font="700 11px monospace",i.fillText("REC",18,o-17),i.strokeStyle="rgba(190,225,230,0.5)",i.lineWidth=2,i.strokeRect(1,1,r-2,o-2)})}function Bg(){let s=ul(1200);return wt(1024,512,(e,t,n)=>{e.fillStyle="#eceae2",e.fillRect(0,0,t,n),e.fillStyle="#0f1a2c",e.fillRect(0,0,t,84),e.fillStyle="#ffffff",e.font=`900 40px ${nt}`,e.textAlign="left",e.textBaseline="middle",e.fillText("\uB178\uC120\uB3C4  ROUTE MAP",28,44),e.font=`700 22px ${nt}`,e.fillStyle="#9fc0e8",e.fillText("\uC544\uC624\uBC14 \uC2DC\uC601 \uC9C0\uD558\uCCA0  \xB7  AOBA MUNICIPAL SUBWAY",400,46);let i=[{col:"#1f9a5c",pts:[[70,150],[250,150],[330,230],[560,230],[650,310],[940,310]]},{col:"#c83030",pts:[[90,400],[220,400],[300,320],[520,320],[600,230],[860,230],[940,150]]},{col:"#2860c8",pts:[[88,250],[330,250],[420,170],[700,170],[780,250],[950,250]]},{col:"#d3901c",pts:[[160,460],[330,460],[420,370],[640,370],[720,430],[930,430]]}];for(let r of i){e.strokeStyle=r.col,e.lineWidth=9,e.lineJoin="round",e.lineCap="round",e.beginPath(),r.pts.forEach(([o,a],l)=>l?e.lineTo(o,a):e.moveTo(o,a)),e.stroke();for(let[o,a]of r.pts)e.fillStyle="#ffffff",e.beginPath(),e.arc(o,a,9,0,6.3),e.fill(),e.strokeStyle=r.col,e.lineWidth=4,e.stroke(),e.fillStyle="#1b1b1b",e.font=`600 15px ${nt}`,e.textAlign="center",e.fillText(["\uC544\uC624\uBC14","\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uBBF8\uB098\uBBF8","\uCD94\uC624"][Math.floor(s()*8)],o,a-18)}e.fillStyle="#c83030",e.beginPath(),e.arc(560,230,17,0,6.3),e.fill(),e.fillStyle="#191919",e.font=`900 24px ${nt}`,e.textAlign="left",e.fillText("\u2190 \uD604\uC7AC \uC704\uCE58  \uC544\uC624\uBC14\uC5ED (Aoba)",590,262),e.strokeStyle="#b9b6ac",e.lineWidth=3,e.strokeRect(8,8,t-16,n-16)})}function Fg(s){let e=["\u304D\u3063\u3077 \u5238\u58F2\u6A5F","\u5B9A\u671F\u5238 \u3046\u308A\u3070","\u30C1\u30E3\u30FC\u30B8 Charges"];return wt(256,384,(t,n,i)=>{t.fillStyle=s===1?"#1c2b48":"#1a2a3a",t.fillRect(0,0,n,i),t.fillStyle="#0b1622",t.fillRect(18,20,n-36,150),t.fillStyle="#79c8e8",t.font=`800 20px ${nt}`,t.textAlign="center",t.textBaseline="top",t.fillText(e[s],n/2,30);for(let r=0;r<4;r++)t.strokeStyle=["#3dff8a","#ff8a5a","#5aa8ff","#ffd24a"][r],t.lineWidth=3,t.beginPath(),t.moveTo(32,78+r*18),t.lineTo(n-32,64+r*22),t.stroke();t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(18,20,n-36,60);for(let r=0;r<3;r++)for(let o=0;o<3;o++)t.fillStyle="#26405c",t.fillRect(20+o*76,188+r*44,64,34),t.fillStyle="#cfe3f2",t.font="700 16px Consolas,monospace",t.textAlign="center",t.fillText(["\xA5130","\xA5210","\xA5320","\xA5160","\xA5260","\xA5380","\xA5200","\xA5300","\xA5450"][r*3+o],52+o*76,198+r*44);t.fillStyle="#0a0f16",t.fillRect(26,336,86,26),t.fillStyle="#ff9a4a",t.font="700 16px Consolas,monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("\xA5 000",69,350),t.fillStyle="#9aa3ad",t.fillRect(178,330,48,8),t.fillStyle="#111",t.fillRect(180,340,44,4),t.strokeStyle="rgba(180,220,240,0.35)",t.lineWidth=2,t.strokeRect(6,6,n-12,i-12)})}function zg(s,e,t){return wt(512,128,(n,i,r)=>{n.fillStyle="#15171a",n.fillRect(0,0,i,r),n.strokeStyle=t||"#6b7a84",n.lineWidth=5,n.strokeRect(4,4,i-8,r-8),n.fillStyle="#e8e6de",n.font=`900 50px ${nt}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,46),n.fillStyle=t||"#9fb0ba",n.font=`600 26px ${nt}`,n.fillText(e,i/2,98)})}function kg(){return wt(512,256,(s,e,t)=>{s.clearRect(0,0,e,t),s.strokeStyle="rgba(228,226,214,0.72)",s.lineWidth=5,s.lineCap="round",s.lineJoin="round",s.font=`900 92px ${nt}`,s.fillStyle="rgba(228,226,214,0.72)",s.save(),s.translate(52,130),s.rotate(-.1),s.fillText("\u5E30\u308C",0,0),s.restore(),s.font=`900 52px ${nt}`,s.save(),s.translate(232,196),s.rotate(-.06),s.fillText("HELP ME",0,0),s.restore(),s.beginPath(),s.moveTo(390,66),s.lineTo(462,96),s.lineTo(394,122),s.stroke();for(let n=0;n<5;n++)s.beginPath(),s.moveTo(60+n*24,188),s.lineTo(70+n*24,232),s.stroke();s.beginPath(),s.moveTo(46,218),s.lineTo(190,198),s.stroke(),s.fillStyle="rgba(140,20,16,0.35)";for(let n=0;n<7;n++)s.fillRect(250+n*16,128+n*9,6,70-n*7)})}function Gg(){return wt(256,384,(s,e,t)=>{s.fillStyle="#d8b21c",s.fillRect(0,0,e,t),s.fillStyle="#17150d",s.fillRect(0,0,e,62),s.fillStyle="#d8b21c",s.font=`900 32px ${nt}`,s.textAlign="center",s.textBaseline="middle",s.fillText("CAUTION",e/2,32),s.strokeStyle="#17150d",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.arc(140,122,17,0,6.3),s.fillStyle="#17150d",s.fill(),s.beginPath(),s.moveTo(134,146),s.lineTo(112,208),s.lineTo(150,236),s.stroke(),s.beginPath(),s.moveTo(130,164),s.lineTo(182,168),s.moveTo(126,176),s.lineTo(78,196),s.stroke(),s.beginPath(),s.moveTo(112,210),s.lineTo(72,252),s.stroke(),s.fillStyle="#17150d",s.font=`900 44px ${nt}`,s.fillText("\u8DB3\u5143\u6CE8\u610F",e/2,302),s.font=`700 22px ${nt}`,s.fillText("WET FLOOR \xB7 \uBBF8\uB044\uB7FC \uC8FC\uC758",e/2,344)})}function kh(){return wt(512,384,(s,e,t)=>{s.fillStyle="#e9e7df",s.fillRect(0,0,e,t),s.fillStyle="#172230",s.fillRect(0,0,e,60),s.fillStyle="#ffffff",s.font=`800 26px ${nt}`,s.textAlign="left",s.textBaseline="middle",s.fillText("\u6642\u523B\u8868  TIMETABLE \xB7 \uC544\uC624\uBC14\uC5ED",18,31),s.fillStyle="#1f9a5c",s.fillRect(0,60,e,6);let n=["17","18","19","20","21","22","23","00"];for(let i=0;i<n.length;i++){let r=92+i*32;s.fillStyle=i===7?"#a02a22":"#333a42",s.font="700 20px monospace",s.textAlign="left",s.fillText(n[i],20,r),s.fillStyle=i===7?"#a02a22":"#3c444c",s.font="600 17px monospace",s.fillText(i===7?"17":["06 19 31 44 52","04 18 29 41 55","03 17 28 39 51","05 20 34 47 58","06 21 36 49 57","02 16 30 45 54","01 15 28 43 56"][i],70,r),s.fillStyle="rgba(60,70,80,0.25)",s.fillRect(16,r+17,e-32,1)}s.fillStyle="#a02a22",s.font=`800 19px ${nt}`,s.textAlign="left",s.fillText("\u203B 00:17 \uCD5C\uC885 \uC5F4\uCC28 \u2014 \uC774\uD6C4 \uC6B4\uD589 \uC5C6\uC74C",18,t-22)})}function Gh(){return wt(512,128,(s,e,t)=>{s.fillStyle="#080808",s.fillRect(0,0,e,t),s.strokeStyle="#f3f3f0",s.lineWidth=6,s.strokeRect(4,4,e-8,t-8),s.fillStyle="#f3f3f0",s.textAlign="center",s.textBaseline="middle",s.font=`900 46px ${nt}`,s.fillText("\uC548\uC804\uAD6C\uC5ED  SAFE ZONE",e/2,46),s.font=`600 24px ${nt}`,s.fillStyle="#c9c9c5",s.fillText("\uAD34\uBB3C\uC774 \uB4E4\uC5B4\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",e/2,94)})}var co={name:"WetFloorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uTileUv:{value:new pe(25,28/2.4)}},vertexShader:`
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
    }`},ho={name:"DirtyMirrorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`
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
    }`};function qh(s,e){let t={colliders:[],lamps:[],vending:[],exits:[],waypoints:[],graph:[],safeZone:{minX:-4.8,maxX:4.8,minZ:18.35,maxZ:23.8,doorX:0,doorZ:24},restroom:{minX:-29.9,maxX:-21.2,minZ:30.2,maxZ:43},mirror:null,wetFloor:null,tunnel:null,trainDoor:null,doorCollider:null,stationSignMat:null,proxy:null,monitorMats:[],exitPortalMats:[]},n=(g,d,u,_,x,P,A)=>{let M={minX:g,maxX:d,minY:u,maxY:_,minZ:x,maxZ:P,enabled:!0,tag:A||""};return t.colliders.push(M),M},i=(g,d={})=>new ae({map:e.tex[g].diff,normalMap:e.tex[g].nor,roughnessMap:e.tex[g].rough,color:d.color!==void 0?d.color:16777215,roughness:d.roughness!==void 0?d.roughness:1,metalness:d.metalness!==void 0?d.metalness:.04,normalScale:new pe(d.normalScale||1,d.normalScale||1),side:d.side!==void 0?d.side:Un}),r={floorConcourse:i("concourse_floor",{color:12171442,roughness:.9}),floorPlatform:i("platform_wall",{color:10263446,roughness:.62,metalness:.18,normalScale:1.2}),wallWhite:i("wall_white_tiles",{color:13223614,roughness:.72}),wallWainscot:i("restroom_tiles",{color:5133660,roughness:.55,metalness:.1}),restroomTile:i("restroom_tiles",{color:10133668,roughness:.6}),tactile:i("tactile_tiles",{color:15909430,roughness:.8}),ceiling:i("ceiling",{color:9407880,roughness:1}),ceilingDark:i("ceiling",{color:4869198,roughness:1}),concrete:i("concrete_wall",{color:9079172,roughness:1}),concreteDark:i("concrete_wall",{color:4145216,roughness:1}),metal:i("metal_plate",{color:10660013,roughness:.5,metalness:.78}),metalDark:i("metal_plate",{color:3356733,roughness:.5,metalness:.72}),metalGreen:i("metal_plate",{color:2917472,roughness:.5,metalness:.55}),rust:i("rust_metal",{color:9337446,roughness:.95,metalness:.3}),rustDark:i("rust_metal",{color:5523002,roughness:.95,metalness:.3}),shutter:i("shutter",{color:9212566,roughness:.55,metalness:.55}),shutterRust:i("shutter",{color:8019016,roughness:.8,metalness:.35}),seat:i("seat_fabric",{color:3115618,roughness:.92,metalness:0}),seatRed:i("seat_fabric",{color:9058874,roughness:.92,metalness:0}),trainBody:i("metal_plate",{color:13094354,roughness:.36,metalness:.68}),trainFloor:new ae({color:2303787,roughness:.45,metalness:.25}),trainCeil:new ae({color:13356496,roughness:.7,metalness:.05}),trainPanel:new ae({color:10133155,roughness:.55,metalness:.15}),dark:new ae({color:395016,roughness:1}),glass:new ae({color:11064028,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:Ot,depthWrite:!1}),trainGlass:new ae({color:793126,roughness:.15,metalness:.5,emissive:660768,emissiveIntensity:.6}),white:new ae({color:14474712,roughness:.45,metalness:.05}),yellowLine:new ae({color:14199068,roughness:.8}),ceramic:new ae({color:15000802,roughness:.2,metalness:.02}),redPaint:new ae({color:10691102,roughness:.55,metalness:.2}),frame:new ae({color:1579807,roughness:.5,metalness:.55}),greenPaint:new ae({color:2055750,roughness:.55,metalness:.3}),puddle:new ae({color:329482,roughness:.05,metalness:.9,transparent:!0,opacity:.55})},o=(g,d,u,_,x,P=0,A=0,M=0,S=s)=>{let H=new q(g,d);return H.position.set(u,_,x),H.rotation.set(P,A,M),S.add(H),H},a=g=>new lt({map:g,toneMapped:!1,side:Ot});o(rt(64,8,2,2),r.floorPlatform,0,0,4,-Math.PI/2),o(rt(64,.7,.7,.7),r.tactile,0,.013,.85,-Math.PI/2),o(rt(64,.14,.14,.14),r.yellowLine,0,.016,.3,-Math.PI/2);for(let[g,d,u,_,x]of[[-12.5,3.3,2.6,1.4,.3],[6.5,5.2,3.2,1.6,-.2],[18.5,2.9,2.2,1.2,.1],[-24,5.4,2,1.1,-.4]])o(new fi(1,20),r.puddle,g,.018,d,-Math.PI/2,0,x).scale.set(u/2,_/2,1);o(rt(64,8,2.4,2.4),r.ceiling,0,5,4,Math.PI/2);for(let g=-30;g<=30;g+=6)o(new k(.28,.34,8),r.concreteDark,g,4.8,4);for(let[g,d,u,_]of[[7.25,4.84,.075,r.rust],[6.85,4.86,.05,r.metalDark],[6.5,4.84,.11,r.rustDark],[2.2,4.86,.05,r.metalDark]])o(new we(u,u,63,10),_,0,d,g,0,0,Math.PI/2);for(let g=-28;g<=28;g+=4)o(new k(.06,.24,.24),r.metalDark,g,4.9,7.25),o(new k(.06,.3,.3),r.metalDark,g,4.9,6.5);let l=[[-32,-27.5],[-20,20],[27.5,32]];for(let[g,d]of l){let u=d-g,_=(g+d)/2;o(rt(u,5,2.2,2.2),r.wallWhite,_,2.5,7.94,0,Math.PI),o(rt(u,1.05,1.6,1.05),r.wallWainscot,_,.53,7.92,0,Math.PI),o(new k(u,.06,.05),r.metalDark,_,1.07,7.91),n(g,d,0,5,7.76,8.2)}o(rt(8,5,2.4,2.4),r.concrete,-31.94,2.5,4,0,Math.PI/2),o(rt(8,5,2.4,2.4),r.concrete,31.94,2.5,4,0,-Math.PI/2),n(-32.4,-31.9,0,5,0,8),n(31.9,32.4,0,5,0,8),n(-32,-14.5,0,5,-.6,-.05,"edge"),n(14.5,32,0,5,-.6,-.05,"edge"),o(rt(64,4.6,2.4,2.4),r.concreteDark,0,-1.15,-2.25,-Math.PI/2),o(rt(64,4.6,2.4,2.4),r.dark,0,5,-2.25,Math.PI/2),o(rt(64,6.2,2.8,2.8),r.concreteDark,0,1.9,-4.5,0,0);for(let g of[-1.05,-2.35])o(new k(64,.14,.1),r.metalDark,0,-.86,g);for(let g=0;g<32;g++)o(new k(3.2,.1,.24),r.concreteDark,-31+g*2,-1.06,-1.7);Wg(s,r,e,t,o,n,rt,_n,a),Vh(s,r,t,o,n,rt,_n,-23.75),Vh(s,r,t,o,n,rt,_n,23.75),o(rt(60,28,2.4,2.4),r.floorConcourse,0,4.985,30,-Math.PI/2),Vg(s,e,t);let c=o(rt(60,28,2.4,2.4),new ae({map:e.tex.concourse_floor.diff,normalMap:e.tex.concourse_floor.nor,roughnessMap:e.tex.concourse_floor.rough,color:9607328,roughness:.42,metalness:.3,transparent:!0,opacity:.6,depthWrite:!1}),0,5.012,30,-Math.PI/2);c.renderOrder=1,o(rt(60,28,2.4,2.4),r.ceilingDark,0,10.2,30,Math.PI/2),o(rt(7.6,8,2.4,2.4),r.ceilingDark,-23.75,10.2,12,Math.PI/2),o(rt(7.6,8,2.4,2.4),r.ceilingDark,23.75,10.2,12,Math.PI/2);for(let g of[-24,-12,0,12,24])o(new k(.35,.4,28),r.concreteDark,g,10,30);for(let g of[20,29,38])o(new k(60,.32,.35),r.concreteDark,0,10.02,g);for(let[g,d]of[[-30,-27.5],[-20,20],[27.5,30]]){let u=d-g,_=(g+d)/2;o(rt(u,5.2,2.2,2.2),r.wallWhite,_,7.6,16.06),o(rt(u,1.25,1.6,1.25),r.wallWainscot,_,5.62,16.04),o(new k(u,.07,.06),r.metalDark,_,6.26,16.02),n(g,d,5,10.2,15.8,16.25)}for(let[g,d]of[[-30,-15],[-11,-2],[2,11],[15,30]]){let u=d-g,_=(g+d)/2;o(rt(u,5.2,2.2,2.2),r.wallWhite,_,7.6,43.94,0,Math.PI),o(rt(u,1.25,1.6,1.25),r.wallWainscot,_,5.62,43.92,0,Math.PI),o(new k(u,.07,.06),r.metalDark,_,6.26,43.9),n(g,d,5,10.2,43.75,44.2)}for(let[g,d]of[[16,22],[26,44]]){let u=d-g,_=(g+d)/2;o(rt(u,5.2,2.2,2.2),r.wallWhite,-29.94,7.6,_,0,Math.PI/2),o(rt(u,1.25,1.6,1.25),r.wallWainscot,-29.92,5.62,_,0,Math.PI/2),o(new k(.06,.07,u),r.metalDark,-29.9,6.26,_),n(-30.2,-29.75,5,10.2,g,d)}for(let[g,d]of[[16,32],[36,44]]){let u=d-g,_=(g+d)/2;o(rt(u,5.2,2.2,2.2),r.wallWhite,29.94,7.6,_,0,-Math.PI/2),o(rt(u,1.25,1.6,1.25),r.wallWainscot,29.92,5.62,_,0,-Math.PI/2),o(new k(.06,.07,u),r.metalDark,29.9,6.26,_),n(29.75,30.2,5,10.2,g,d)}let h=(g,d,u,_)=>o(new we(u,u,59.4,10),_,0,d,g,0,0,Math.PI/2);h(16.55,9.8,.085,r.rust),h(16.95,9.86,.055,r.metalDark),h(17.35,9.84,.05,r.metal),h(17.75,9.82,.12,r.rustDark),h(43.4,9.8,.09,r.rustDark),h(42.95,9.86,.055,r.metal),h(42.55,9.84,.045,r.redPaint);let f=(g,d,u,_)=>o(new we(u,u,27.4,10),_,g,d,30,Math.PI/2,0,0);f(-28.9,9.84,.07,r.rust),f(28.9,9.84,.07,r.rust),f(-6.1,9.88,.05,r.metalDark),f(6.1,9.88,.05,r.metalDark);for(let g=-27;g<=27;g+=4.5)o(new k(.07,.3,.7),r.metalDark,g,9.9,17.15),o(new k(.07,.3,.55),r.metalDark,g,9.9,42.95),o(new we(.14,.14,.07,10),r.metalDark,g+1.7,9.82,17.75,0,0,Math.PI/2);o(new k(59,.06,.36),r.metalDark,0,9.72,29.2);for(let g=-28;g<=28;g+=7)o(new k(.04,.34,.04),r.metalDark,g,9.86,29.2);let p=new ae({map:cl(),roughness:.7,metalness:.15});for(let g of[-18,-11.5,11.5,18])for(let d of[24,35])o(_n(.9,5.2,.9,1.7),r.wallWhite,g,7.6,d),o(new k(.94,.72,.94),p,g,5.52,d),o(_n(1.04,1,1.04,1.6),r.wallWainscot,g,6.38,d),o(_n(1.08,.26,1.08,1),r.metalDark,g,5.13,d),o(_n(1.08,.24,1.08,1),r.metalDark,g,10.02,d),o(_n(.94,.22,.94,1),r.metalDark,g,8.2,d),n(g-.5,g+.5,5,10.2,d-.5,d+.5);Xg(s,r,e,t,o,n,rt,_n,a,Og,Gh,kh),qg(s,r,e,t,o,n,rt,_n,a,kg);let m=[{id:1,axis:"x",dir:-1,c:24,guard:{x:-32.6,z:24,yaw:Math.PI/2}},{id:2,axis:"z",dir:1,c:-13,guard:{x:-13,z:46,yaw:Math.PI}},{id:3,axis:"z",dir:1,c:0,guard:{x:0,z:46,yaw:Math.PI}},{id:4,axis:"z",dir:1,c:13,guard:{x:13,z:46,yaw:Math.PI}},{id:5,axis:"x",dir:1,c:34,guard:{x:32.6,z:34,yaw:-Math.PI/2}}];for(let g of m)t.exits.push(Yg(s,r,t,g,o,n,rt,_n,a));let y=[{x:-11.2,y:0,z:7.58,ry:Math.PI,variant:"red"},{x:9.6,y:0,z:7.58,ry:Math.PI,variant:"blue"},{x:-15,y:5,z:16.4,ry:0,variant:"blue"},{x:14,y:5,z:16.4,ry:0,variant:"red"},{x:29.58,y:5,z:24,ry:-Math.PI/2,variant:"red"}];for(let g of y)t.vending.push(Jg(s,r,e,g,o,n,_n,Wh,Xh));return Kg(s,r,t,o),jg(s,r,e,t,o,n,rt,_n,a,{stationSignTex:Dg,dirSignTex:Ug,clockTex:Ng,hazardTex:cl,routeMapTex:Bg,ticketFrontTex:Fg,shutterSignTex:zg,wetFloorSignTex:Gg,timetableTex:kh,safeSignTex:Gh}),Qg(s,t),ey(t),t}function Vg(s,e,t){let n=new Me(60,28),i={name:co.name,uniforms:ds.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader},r=new ms(n,{clipBias:.004,textureWidth:320,textureHeight:184,color:16777215,shader:i,multisample:0});r.material.uniforms.color.value.set(14673646),r.rotation.x=-Math.PI/2,r.position.set(0,5,30),r.renderOrder=0,s.add(r),t.wetFloor=r,t.wetFloorTime=0}function Wg(s,e,t,n,i,r,o,a,l){i(o(29,3.4,2.2,2.2),e.trainBody,0,1.7,.03),i(new k(29,.22,.03),e.metalGreen,0,1.05,.06),i(new k(29,.1,.03),new ae({color:14198048,roughness:.5}),0,1.25,.06),i(new k(29,.16,.035),e.dark,0,.45,.06);for(let M=-2;M<=2;M++)for(let S of[-2.4,2.4]){if(M===0)continue;let H=M*7+S,E=e.trainGlass.clone();E.side=Ot,i(new Me(2.6,.95),E,H,1.95,.045)}for(let M of[-14,-7,7,14])i(new Me(1.9,2.05),new ae({color:13094096,roughness:.4,metalness:.5}),M,1.08,.046),i(new Me(.7,.9),e.trainGlass.clone(),M-.45,1.55,.052),i(new Me(.7,.9),e.trainGlass.clone(),M+.45,1.55,.052),i(new k(.04,2.05,.02),e.metalDark,M,1.08,.056);i(new k(2.05,.16,.1),e.metalDark,0,2.12,.04),i(new k(.12,2.1,.1),e.metalDark,-1,1.05,.04),i(new k(.12,2.1,.1),e.metalDark,1,1.05,.04),i(new k(29,.3,2.5),e.trainBody,0,3.55,-1.5),i(new k(29,.7,2.2),e.metalDark,0,-.35,-1.6),i(new k(.2,3.4,3),e.trainBody,-29/2,1.7,-1.5),i(new k(.2,3.4,3),e.trainBody,29/2,1.7,-1.5);let f=Hg(),p=new lt({map:f,toneMapped:!1,color:2106410});n.tunnel={mat:p,speed:0,tex:f,baseColor:new We(2106410)};let m=new ae({color:13225682,roughness:.36,metalness:.55}),y=M=>{let S=new Je,H=new q(new k(.95,2.05,.07),m);H.position.set(0,1.025,0),S.add(H);let E=new lt({map:f,toneMapped:!1,color:2106410});n.tunnel.doorMats=n.tunnel.doorMats||[],n.tunnel.doorMats.push(E);let b=new q(new Me(.62,.95),E);b.position.set(0,1.5,.04),S.add(b);let B=b.clone();B.position.z=-.04,B.rotation.y=Math.PI,S.add(B);let D=new q(new k(.68,1.01,.02),e.metalDark);D.position.set(0,1.5,.035),S.add(D);let F=new q(new k(.06,2,.012),e.yellowLine);return F.position.set(-M*.43,1.04,.042),S.add(F),S.position.set(M*.475,0,0),s.add(S),S},g=y(-1),d=y(1);n.trainDoor={left:g,right:d,open:0,target:0,openAmount:0,setOpen(M){this.target=M}},n.doorCollider=r(-1,1,0,2.2,-.25,.08,"trainDoor");let u=3.8;i(o(u*2,2.95,1.5,1.5),e.trainFloor,0,.02,-1.5,-Math.PI/2),i(o(u*2,2.95,2,2),e.trainCeil,0,2.42,-1.5,Math.PI/2),i(new k(2.2,.1,.7),e.metalDark,0,2.36,-1.15);for(let M=0;M<6;M++)i(new k(.26,.02,.04),e.metal,-1+M*.4,2.305,-1.15);i(o(u*2-.1,2.42,2,2),e.trainPanel,0,1.21,-2.94),i(o(2.95,2.42,2,2),e.trainPanel,-3.75,1.21,-1.5,0,Math.PI/2),i(o(2.95,2.42,2,2),e.trainPanel,3.75,1.21,-1.5,0,-Math.PI/2);for(let M of[-2.25,2.25])i(new Me(2.3,1),p,M,1.72,-2.9),i(new k(2.42,.07,.05),e.metalDark,M,1.19,-2.88),i(new k(2.42,.07,.05),e.metalDark,M,2.25,-2.88),i(new k(.07,1.06,.05),e.metalDark,M-1.19,1.72,-2.88),i(new k(.07,1.06,.05),e.metalDark,M+1.19,1.72,-2.88);i(o(u-.95,2.42,2,2),e.trainPanel,-(.95+u)/2,1.21,-.06,0,Math.PI),i(o(u-.95,2.42,2,2),e.trainPanel,(.95+u)/2,1.21,-.06,0,Math.PI),i(o(1.9,.37,1,1),e.trainPanel,0,2.235,-.06,0,Math.PI);for(let M of[-2.42,2.42])i(new Me(1.85,1.05),p,M,1.66,-.075,0,Math.PI),i(new k(1.97,.075,.05),e.metalDark,M,1.1,-.082),i(new k(1.97,.075,.05),e.metalDark,M,2.22,-.082),i(new k(.075,1.12,.05),e.metalDark,M-.95,1.66,-.082),i(new k(.075,1.12,.05),e.metalDark,M+.95,1.66,-.082),i(new we(.022,.022,1.8,8),e.metal,M,1.02,-.12,0,0,Math.PI/2);i(new k(.1,2.1,.12),e.metalDark,-.98,1.05,-.05),i(new k(.1,2.1,.12),e.metalDark,.98,1.05,-.05),i(new k(2.06,.1,.12),e.metalDark,0,2.1,-.05);let _=new ae({map:t.single.poster_train,roughness:.5,emissive:1381653});i(new Me(1.9,.44),_,-2.25,.86,-2.91),i(new Me(1.9,.44),_,2.25,.86,-2.91),i(new Me(1.6,.22),l(wt(512,72,(M,S,H)=>{M.fillStyle="#e9e7df",M.fillRect(0,0,S,H),M.strokeStyle="#1f9a5c",M.lineWidth=8,M.beginPath(),M.moveTo(16,H/2),M.lineTo(S-16,H/2),M.stroke();for(let E=0;E<9;E++){let b=24+E*(S-48)/8;M.fillStyle=E===7?"#c83030":"#f4f4f0",M.beginPath(),M.arc(b,H/2,E===7?10:7,0,6.3),M.fill(),M.strokeStyle="#1a1a1a",M.lineWidth=2,M.stroke(),M.fillStyle="#222",M.font=`600 12px ${nt}`,M.textAlign="center",M.fillText(["\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uCD94\uC624","\uBBF8\uB098\uBBF8","\uC544\uC624\uBC14","\uC885\uC810"][E],b,E%2?14:H-5)}})),0,2.34,-.068,0,Math.PI);let x=(M,S,H,E,b)=>{i(a(M,.12,S,1),e.seat,H,.46,E),i(a(M,.55,.08,1),e.seat,H,.78,b),i(a(M,.4,S*.85,1),e.metalDark,H,.2,E)};x(6.6,.55,0,-2.55,-2.8),x(2.5,.55,-2.45,-.48,-.2),x(2.5,.55,2.45,-.48,-.2),i(new Me(.34,.2),l(wt(128,76,(M,S,H)=>{M.fillStyle="#e7e5dd",M.fillRect(0,0,S,H),M.fillStyle="#1f6fc8",M.font=`900 22px ${nt}`,M.textAlign="center",M.textBaseline="middle",M.fillText("\u512A\u5148\u5E2D",S/2,26),M.fillStyle="#333",M.font="600 14px sans-serif",M.fillText("PRIORITY SEAT",S/2,56)})),1.2,1.22,-2.8);for(let M of[-1.25,1.25,-3.2,3.2])i(new we(.028,.028,2.4,8),e.metal,M,1.21,-.72);i(new we(.025,.025,7.2,8),e.metal,0,2.22,-1.55,0,0,Math.PI/2);let P=new ae({color:14473416,roughness:.7});for(let M=0;M<10;M++){let S=-3.3+M*.73;i(new hs(.07,.013,6,12),P,S,2.04,-1.55),i(new we(.008,.008,.12,5),P,S,2.13,-1.55)}let A=new ae({color:16777215,emissive:16182488,emissiveIntensity:1.9,roughness:.4});i(new k(1.7,.04,.2),A,-1.7,2.39,-1.5),i(new k(1.7,.04,.2),A,1.7,2.39,-1.5),n.lamps.push({mat:A,light:null,baseIntensity:0,baseEmissive:1.9,group:"train",name:"trainStrip"}),r(-29/2,-1,0,3.4,-.25,.1,"train"),r(1,29/2,0,3.4,-.25,.1,"train"),r(-29/2-.2,-29/2+.1,0,3.4,-3.2,.1,"train"),r(29/2-.1,29/2+.2,0,3.4,-3.2,.1,"train"),r(-4.15,-3.7,0,2.6,-3,0,"trainInner"),r(3.7,4.15,0,2.6,-3,0,"trainInner"),r(-3.4,3.4,0,.6,-2.9,-2.25,"bench"),r(-3.7,-1.2,0,.6,-.8,-.2,"bench"),r(1.2,3.7,0,.6,-.8,-.2,"bench")}function Vh(s,e,t,n,i,r,o,a){let p=.16666666666666666,m=8/30;for(let d=0;d<30;d++){let u=(d+1)*p,_=8+(d+.5)*m;n(o(7.5,u,m+.01,1.4),e.concrete,a,u/2,_),n(new k(7.5-.1,.03,.07),e.yellowLine,a,u+.016,_-m/2+.035)}let y=10.2;n(r(8,y,2.4,2.4),e.wallWhite,a-7.5/2,y/2,12,0,Math.PI/2),n(r(8,y,2.4,2.4),e.wallWhite,a+7.5/2,y/2,12,0,-Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a-7.5/2+.02,.65,12,0,Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a+7.5/2-.02,.65,12,0,-Math.PI/2),i(a-7.5/2-.35,a-7.5/2,0,y,8,16),i(a+7.5/2,a+7.5/2+.35,0,y,8,16);for(let d of[-1,1]){let u=n(new we(.032,.032,9.6,8),e.metal,a+d*3.61,4.4,12);u.rotation.x=Math.atan2(5,8)*-1;for(let _=0;_<5;_++){let x=_/4,P=8+x*8,A=x*5+.95;n(new k(.05,.9,.05),e.metalDark,a+d*(7.5/2-.1),A-.4,P)}}let g=new ae({color:16777215,emissive:16772552,emissiveIntensity:1.15,roughness:.5});for(let d of[10,14])for(let u of[-1,1])n(new k(.1,.06,.9),g,a+u*(7.5/2-.06),(d-8)/8*5+1.5,d);t.lamps.push({mat:g,light:null,baseIntensity:0,baseEmissive:1.15,group:"stair",name:"stairStrip"})}function Xg(s,e,t,n,i,r,o,a,l,c,h,f){i(o(9.4,5.5,1.2,1.2),new ae({color:2106923,roughness:.85}),0,5+.016,21,-Math.PI/2),i(o(9.4,.16,.2,.2),new ae({color:14211282,roughness:.6}),0,5+.019,23.6,-Math.PI/2),i(o(4,3,2,2),e.glass,-3,5+1.55,24-.04),i(o(4,3,2,2),e.glass,3,5+1.55,24-.04),i(o(2,.8,1,1),e.glass,0,8.2-.35,24-.04),i(o(5.9,3,2,2),e.glass,-5+.04,5+1.55,21,0,Math.PI/2),i(o(5.9,3,2,2),e.glass,5-.04,5+1.55,21,0,-Math.PI/2),i(new k(4,.36,.04),e.metalDark,-3,5+.18,24-.05),i(new k(4,.36,.04),e.metalDark,3,5+.18,24-.05),i(new k(.04,.36,5.9),e.metalDark,-5+.05,5+.18,21),i(new k(.04,.36,5.9),e.metalDark,5-.05,5+.18,21);let x=new lt({color:16777215,transparent:!0,opacity:.022,depthWrite:!1});for(let[E,b,B]of[[-3.4,24-.06,0],[3.6,24-.06,0],[5-.06,20.4,Math.PI/2],[-5+.06,21.6,Math.PI/2]]){let D=i(new Me(.55,2.4),x,E,6.6,b,0,B,.5);D.renderOrder=2}i(a(10.5,.28,6.5,1),e.metalDark,0,8.2+.14,21),i(o(10.2,.25,1,1),new ae({color:1974565,roughness:.8}),0,8.2-.01,21,Math.PI/2),i(o(10,3.2,2,2),e.wallWhite,0,5+1.6,18+.06,0,0),i(o(10,1.15,1.6,1.15),e.wallWainscot,0,5+.58,18+.085,0,0);let P=e.frame,A=(E,b,B,D,F,w)=>i(new k(E,b,B),P,D,F,w);A(.1,3.2,.12,-5,5+1.6,24),A(.1,3.2,.12,5,5+1.6,24),A(.1,3.2,.12,-1,5+1.6,24),A(.1,3.2,.12,1,5+1.6,24),A(10.2,.12,.14,0,8.2,24),A(10.2,.1,.12,0,5+3.05,24),A(2.1,.1,.14,0,5+2.45,24),A(.12,3.2,.1,-5,5+1.6,21),A(.12,3.2,.1,5,5+1.6,21),A(.12,3.2,6.1,-5,5+1.6,21),A(.12,3.2,6.1,5,5+1.6,21),A(.12,3.2,.12,-5,5+1.6,18+.14),A(.12,3.2,.12,5,5+1.6,18+.14),r(-5-.15,-1,5,8.2+.3,24-.22,24+.12,"boothGlass"),r(1,5+.15,5,8.2+.3,24-.22,24+.12,"boothGlass"),r(-5-.15,-5+.12,5,8.2+.3,18,24,"boothGlass"),r(5-.12,5+.15,5,8.2+.3,18,24,"boothGlass"),r(-5,5,5,8.2+.3,18-.1,18+.18,"boothGlass"),i(a(7.6,.86,.72,1.2),new ae({color:5922402,roughness:.5,metalness:.35}),0,5+.43,18+.62),i(a(7.8,.06,.86,1.2),new ae({color:13947592,roughness:.45,metalness:.1}),0,5+.89,18+.62),i(new k(7.6,.6,.04),e.metalDark,0,5+.35,18+.99),r(-3.9,3.9,5,5+.95,18+.26,18+1.05,"counter"),i(a(.66,.86,2.4,1.2),new ae({color:5922402,roughness:.5,metalness:.35}),-5+.55,5+.43,20.1),i(a(.78,.06,2.5,1.2),new ae({color:13947592,roughness:.45,metalness:.1}),-5+.55,5+.89,20.1),r(-5+.1,-5+.95,5,5+.95,18.8,21.4,"counter");let M=[{id:1,title:"PLATFORM W",fig:!1,x:-2.55,y:5+1.52,z:18+.42},{id:2,title:"CONCOURSE",fig:!1,x:-1.15,y:5+1.55,z:18+.42},{id:3,title:"STAIR E",fig:!0,x:.3,y:5+1.52,z:18+.42},{id:4,title:"EXIT 3",fig:!1,x:1.8,y:5+1.55,z:18+.42}];for(let E of M){let b=new lt({map:c(E.id,E.title,E.fig),toneMapped:!1});n.monitorMats.push(b);let B=i(new k(.76,.62,.34),new ae({color:2763823,roughness:.6,metalness:.2}),E.x,E.y,18+.63);B.rotation.x=.04,i(new Me(.66,.5),b,E.x,E.y+.008,18+.808,-.015,0),i(new we(.05,.14,.1,10),e.metalDark,E.x,5+1.18,18+.66)}i(new Me(2.6,.3),new lt({color:10475224,transparent:!0,opacity:.08,depthWrite:!1}),-.3,5+.93,18+.8,-Math.PI/2),i(new k(.52,.03,.18),e.frame,-.2,5+.94,18+.86);for(let E=0;E<3;E++)for(let b=0;b<11;b++)i(new k(.032,.012,.032),new ae({color:11053218,roughness:.6}),-.42+b*.044,5+.962,18+.8+E*.05);i(new k(.06,.025,.1),new ae({color:2763306,roughness:.5}),.18,5+.94,18+.88),i(new k(.24,.1,.2),e.frame,2.75,5+.97,18+.74),i(new k(.2,.04,.05),e.metalDark,2.75,5+1.04,18+.72),i(new k(.04,.04,.12),e.metalDark,2.87,5+1.06,18+.72,0,0,.6),i(new k(.24,.05,.3),new ae({color:14342350,roughness:.9}),1.15,5+.95,18+.78,0,.2,0),i(new we(.045,.04,.1,12),new ae({color:14210764,roughness:.35}),-2.9,5+.98,18+.86),i(new k(.34,.04,.26),new ae({color:6961706,roughness:.8}),3.3,5+.94,18+.62,0,-.15,0),i(new we(.09,.11,.03,10),e.metalDark,-3.3,5+.93,18+.55),i(new we(.015,.015,.42,6),e.metalDark,-3.3,5+1.14,18+.55),i(new an(.15,.14,12,1,!0),new ae({color:14473420,emissive:16769704,emissiveIntensity:1.1,side:Ot,roughness:.6}),-3.3,5+1.36,18+.55,.35,0,0),i(new Me(1.5,1.12),l(f()),3.55,5+1.9,18+.1),i(new k(1.58,1.2,.05),e.frame,3.55,5+1.9,18+.065),i(new Me(1.9,.36),l(wt(512,96,(E,b,B)=>{E.fillStyle="#111",E.fillRect(0,0,b,B),E.strokeStyle="#e8e8e4",E.lineWidth=4,E.strokeRect(3,3,b-6,B-6),E.fillStyle="#f0f0ec",E.textAlign="center",E.textBaseline="middle",E.font=`900 42px ${nt}`,E.fillText("\uC5ED\uBB34\uC2E4  STAFF ONLY",b/2,B/2+2)})),0,5+2.86,18+.09),i(new k(1.6,.05,.32),e.metalDark,-3.35,5+2.1,18+.24),i(new k(1.6,.05,.32),e.metalDark,-3.35,5+2.62,18+.24);for(let E=0;E<9;E++){let b=[9080724,3095890,7285547,4151876,12104612][E%5];i(new k(.09,.32,.24),new ae({color:b,roughness:.8}),-4.02+E*.14,5+2.3,18+.24)}let S=new lt({map:h(),toneMapped:!1});i(new Me(3.4,.85),S,0,5+1.72,24-.08),i(new Me(3.4,.85),S,0,5+3.56,24+.14),i(new Me(3,.75),S,0,8.2+.74,24+.14),i(new k(.36,.2,.24),new ae({color:15790314,emissive:15790314,emissiveIntensity:1.3}),0,8.2+.36,24-.12),i(new k(.52,.09,.5),e.frame,.9,5+.5,20.6),i(new k(.52,.56,.08),e.frame,.9,5+.82,20.9,-.08,0,0),i(new we(.045,.045,.42,8),e.metal,.9,5+.26,20.6),i(new we(.3,.3,.04,12),e.metalDark,.9,5+.05,20.6);let H=new lt({map:c(9,"OFFICE",!1),toneMapped:!1});n.monitorMats.push(H),i(new k(.52,.44,.42),new ae({color:2763823,roughness:.6}),-5+.55,5+1.44,19.9,0,Math.PI/2,0),i(new Me(.42,.32),H,-5+.772,5+1.45,19.9,0,Math.PI/2,0),i(new k(.3,.04,.42),e.frame,-5+.55,5+1.2,19.9)}function qg(s,e,t,n,i,r,o,a,l,c){i(o(8.8,12.9,1.4,1.4),e.restroomTile,-25.5,5+.02,36.55,-Math.PI/2);for(let[S,H,E,b]of[[-24.5,36.8,2.4,1.5],[-27,33.2,1.6,1],[-24,39.6,1.8,1.2]])i(new fi(1,18),e.puddle,S,5+.028,H,-Math.PI/2).scale.set(E/2,b/2,1);let u=e.wallWhite;i(a(.22,3,4,1.9),u,-21.1,5+3/2,32),i(a(.22,3,6,1.9),u,-21.1,5+3/2,40),i(a(.22,.7,3,1.9),u,-21.1,8-.35,35.5),i(a(8.9,3,.22,1.9),u,-25.55,5+3/2,30.1),i(o(4,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,32,0,Math.PI/2),i(o(6,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,40,0,Math.PI/2),i(o(8.9,1.1,1.4,1.1),e.wallWainscot,-25.55,5+.55,30.24),i(o(8.9,3,2,2),e.restroomTile,-25.55,5+1.5,42.9,0,Math.PI),i(o(8.9,3,2,2),e.restroomTile,-29.9,5+1.5,36.55,0,Math.PI/2),i(o(13,3,2,2),e.restroomTile,-25.5,5+1.5,30.24,0,0),i(o(8.9,13,2,2),e.ceiling,-25.5,8,36.55,Math.PI/2),r(-21.3,-20.9,5,8,30,34,"restroom"),r(-21.3,-20.9,5,8,37,43,"restroom"),r(-21.3,-20.9,8-.7,8,34,37,"restroom"),r(-30,-21,5,8,29.99,30.22,"restroom"),i(new k(.14,2.3,.12),e.frame,-21.1,5+1.15,34),i(new k(.14,2.3,.12),e.frame,-21.1,5+1.15,37),i(new k(.14,.12,3.1),e.frame,-21.1,5+2.3,35.5),i(new Me(2.4,.66),l(wt(512,140,(S,H,E)=>{S.fillStyle="#0e1a2c",S.fillRect(0,0,H,E),S.fillStyle="#4aa3ff",S.fillRect(0,0,150,E),S.fillStyle="#ff7c8a",S.fillRect(H-150,0,150,E),S.fillStyle="#fff",S.font=`900 54px ${nt}`,S.textAlign="center",S.textBaseline="middle",S.fillText("WC",75,74),S.fillText("WC",H-75,74),S.font=`900 46px ${nt}`,S.fillText("\uD654\uC7A5\uC2E4 \u304A\u624B\u6D17\u3044",H/2,48),S.font=`600 28px ${nt}`,S.fillText("RESTROOM",H/2,98)})),-20.96,5+2.75,35.5,0,Math.PI/2),i(a(.75,.82,6.2,1.2),e.metal,-29.5,5+.41,36.5),i(a(.85,.07,6.4,1.2),e.ceramic,-29.5,5+.85,36.5),r(-29.95,-29.05,5,5+.95,33.3,39.7,"sink");for(let S of[34.4,36.5,38.6])i(new k(.46,.14,.52),e.ceramic,-29.45,5+.94,S),i(new k(.36,.05,.4),e.dark,-29.45,5+1.01,S),i(new we(.025,.025,.26,8),e.metal,-29.78,5+1.1,S),i(new k(.2,.035,.035),e.metal,-29.68,5+1.22,S);i(new k(.1,.22,.14),e.white,-29.78,5+1.42,35.45),i(new k(.18,.32,.26),new ae({color:12567236,roughness:.4,metalness:.5}),-29.7,5+1.55,37.55),i(new k(.16,.2,.36),new ae({color:13159116,roughness:.4,metalness:.5}),-29.72,5+1.45,33.1);let _=5,x=1.32,P={name:ho.name,uniforms:ds.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader},A=new ms(new Me(_,x),{clipBias:.003,textureWidth:352,textureHeight:224,color:16777215,shader:P,multisample:0});A.material.uniforms.color.value.set(13949396),A.position.set(-29.83,5+1.64,36.5),A.rotation.y=Math.PI/2,s.add(A),n.mirror=A,i(new k(.08,x+.18,_+.18),e.frame,-29.88,5+1.64,36.5),i(new k(.06,.12,_+.3),e.metal,-29.82,5+1.64+x/2+.09,36.5);let M=new ae({color:16777215,emissive:14349055,emissiveIntensity:1,roughness:.5});i(new k(.07,.055,_),M,-29.75,5+2.54,36.5),n.lamps.push({mat:M,light:null,baseIntensity:0,baseEmissive:1,group:"restroom",name:"mirrorBar",flickerProne:!0}),i(new Me(2.4,1.2),new lt({map:c(),transparent:!0,depthWrite:!1,toneMapped:!1}),-25.2,5+1.75,30.26);for(let S of[-28.6,-26.6,-24.6,-22.6])i(a(.08,2,1.5,1.2),e.shutter,S,6,42.2);i(a(6.4,2,.08,1.2),e.shutter,-25.6,6,41.45);for(let S of[-27.6,-25.6,-23.6])i(a(1,1.9,.05,1),e.shutterRust,S,5+.98,41.4,0,S===-25.6?.45:.04,0);r(-28.9,-22.3,5,7,41.4,43,"stall"),i(new we(.16,.13,.34,12),e.yellowLine,-22.2,5+.17,30.8),i(new we(.02,.02,1.3,6),e.rust,-22.1,6,30.85,0,0,.14)}function Yg(s,e,t,n,i,r,o,a,l){let p=n.axis==="z"?n.c:n.dir<0?-30:30,m=n.axis==="z"?44:n.c,y=n.dir,g=8,d=(w,L,U)=>n.axis==="z"?[n.c+w,U,44+y*L]:[(n.dir<0?-30:30)+y*L,U,n.c+w];if(n.axis==="z"){i(o(4.4,g,1.6,1.6),e.concrete,n.c,5+.01,44+y*g/2,-Math.PI/2),i(o(4.4,g,1.6,1.6),e.concreteDark,n.c,8.4,44+y*g/2,Math.PI/2);for(let w of[-2.2,2.2])i(o(g,3.4,1.8,1.8),e.concrete,n.c+w,5+3.4/2,44+y*g/2,0,w<0?Math.PI/2:-Math.PI/2),i(o(g,1,1.4,1),e.wallWainscot,n.c+w*.985,5+.5,44+y*g/2,0,w<0?Math.PI/2:-Math.PI/2),r(n.c+w-.25,n.c+w+.25,5,8.4+2,Math.min(44,44+y*g),Math.max(44,44+y*g),"exitWall")}else{i(o(g,4.4,1.6,1.6),e.concrete,(n.dir<0?-30:30)+y*g/2,5+.01,n.c,-Math.PI/2),i(o(g,4.4,1.6,1.6),e.concreteDark,(n.dir<0?-30:30)+y*g/2,8.4,n.c,Math.PI/2);let w=n.dir<0?-30:30;for(let L of[-2.2,2.2])i(o(g,3.4,1.8,1.8),e.concrete,w+y*g/2,5+3.4/2,n.c+L,0,L<0?0:Math.PI),i(o(g,1,1.4,1),e.wallWainscot,w+y*g/2,5+.5,n.c+L*.985,0,L<0?0:Math.PI),r(Math.min(w,w+y*g),Math.max(w,w+y*g),5,8.4+2,n.c+L-.25,n.c+L+.25,"exitWall")}if(n.axis==="z")i(o(4,10.2-8.4,2,2),e.wallWhite,n.c,(8.4+10.2)/2,43.9,0,Math.PI);else{let w=n.dir<0?-29.9:29.9;i(o(4,10.2-8.4,2,2),e.concrete,w,(8.4+10.2)/2,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let u=22,_=5/u,x=7/u;for(let w=0;w<u;w++){let L=1+(w+.5)*x,U=5+(w+1)*_,[G,,X]=d(0,L,0);i(a(4.1,.2,x+.02,1.4),e.concrete,G,U-.1,X,0,n.axis==="x"?Math.PI/2:0);let[Y,,Q]=d(0,L,0);i(new k(n.axis==="z"?4:.07,.03,n.axis==="z"?.07:4),e.yellowLine,Y,U+.002,Q,0,0,0)}for(let w of[-2,2])if(n.axis==="z"){let L=i(new we(.03,.03,8.6,8),e.metal,d(w,4,7.85)[0],7.85,d(w,4,0)[2]);L.rotation.x=Math.PI/2-Math.atan2(5,7)*y}else{let L=i(new we(.03,.03,8.6,8),e.metal,d(w,4,7.85)[0],7.85,d(w,4,0)[2]);L.rotation.z=Math.PI/2+Math.atan2(5,7)*y}let P=new lt({color:13623538,toneMapped:!1,side:Ot});t.exitPortalMats.push(P);{let[w,,L]=d(0,4.35,0);i(new Me(3.95,1.78),P,w,5+2.54,L,0,n.axis==="z"?Math.PI:n.dir<0?Math.PI/2:-Math.PI/2)}n.axis==="z"?r(n.c-2.2,n.c+2.2,5,8.4+2,44+y*5.2,44+y*5.6,"exitStop"):r((n.dir<0?-30:30)+y*5.2,(n.dir<0?-30:30)+y*5.6,5,8.4+2,n.c-2.2,n.c+2.2,"exitStop");let A=e.metalDark;if(n.axis==="z"){for(let w of[-1.85,1.85])i(new k(.35,3.4,.4),A,n.c+w,5+3.4/2,44);i(new k(4.05,.3,.4),A,n.c,8.4-.15,44)}else{let w=n.dir<0?-30:30;for(let L of[-1.85,1.85])i(new k(.4,3.4,.35),A,w,5+3.4/2,n.c+L);i(new k(.4,.3,4.05),A,w,8.4-.15,n.c)}{let[w,,L]=d(0,.55,0);i(new Me(3.6,.34),new ae({map:cl(),roughness:.8}),w,5+.03,L,-Math.PI/2,n.axis==="z"?0:Math.PI/2,0)}let M=zh(n.id,"green"),S=zh(n.id,"red"),H=new lt({map:M,toneMapped:!1}),E=3.4,b=1.06,B=8.4+.66;if(n.axis==="z")i(new k(E+.12,b+.12,.12),e.frame,n.c,B,43.86),i(new Me(E,b),H,n.c,B,43.78,0,Math.PI),i(new k(1.9,.34,.06),e.frame,n.c,8.4+.02,43.74);else{let w=n.dir<0?-29.86:29.86;i(new k(.12,b+.12,E+.12),e.frame,w,B,n.c),i(new Me(E,b),H,n.dir<0?w+.08:w-.08,B,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let D=new ae({color:16777215,emissive:13172696,emissiveIntensity:1.7,roughness:.5});{let[w,,L]=d(0,1.7,0);i(new k(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),D,w,8.4-.06,L);let[U,,G]=d(0,3.1,0);i(new k(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),D,U,8.4-.06,G)}let F;return n.axis==="z"?F={minX:n.c-1.75,maxX:n.c+1.75,minZ:Math.min(44.55,44+y*1.3),maxZ:Math.max(44.55,44+y*1.3)}:F={minX:Math.min((n.dir<0?-30:30)+y*.55,(n.dir<0?-30:30)+y*1.4),maxX:Math.max((n.dir<0?-30:30)+y*.55,(n.dir<0?-30:30)+y*1.3),minZ:n.c-1.75,maxZ:n.c+1.75},{id:n.id,axis:n.axis,dir:n.dir,c:n.c,cx:n.axis==="z"?n.c:n.dir<0?-30:30,cz:n.axis==="z"?44:n.c,guard:n.guard,trigger:F,signMat:H,texGreen:M,texRed:S,lampMat:D,portalMat:P,lampBaseEmissive:1.7,hasMonster:!1,blocked:!1,discovered:!1}}var uo=null;function Zg(){return uo||(uo=hl.map((s,e)=>{let t=Xh(e);return new ae({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.5,roughness:.32,metalness:.35,color:16777215})}),uo)}function $g(s,e){let t=s.single[e?"vending_red":"vending_blue"]&&s.single[e?"vending_red":"vending_blue"].image,n=document.createElement("canvas");n.width=600,n.height=420;let i=n.getContext("2d");try{if(t&&t.width)i.drawImage(t,0,t.height*.762,t.width,t.height*.238,0,0,600,420);else throw new Error("no image")}catch{i.fillStyle=e?"#a91f1a":"#1c3f9e",i.fillRect(0,0,600,420)}i.fillStyle=e?"#8f1a16":"#17337f",i.fillRect(0,358,600,62),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(0,358,600,4);let r=new Nn(n);return r.colorSpace=dt,r.anisotropy=4,r.generateMipmaps=!1,r.minFilter=Pt,r}function Jg(s,e,t,n,i,r,o,a,l){let c=new Je;c.position.set(n.x,n.y,n.z),c.rotation.y=n.ry,s.add(c);let h=n.variant==="red",f=h?11542554:1851294,p=new ae({map:t.tex.metal_plate.diff,normalMap:t.tex.metal_plate.nor,roughnessMap:t.tex.metal_plate.rough,color:f,metalness:.5,roughness:.42}),m=new q(o(1.02,1.86,.66,1),p);m.position.set(0,.93,0),c.add(m);let y=new q(new k(1.06,.06,.7),e.metalDark);y.position.set(0,.03,0),c.add(y);for(let ue of[-.5,.5]){let oe=new q(new k(.03,1.8,.05),new ae({color:15000798,roughness:.4,metalness:.4}));oe.position.set(ue,.95,.325),c.add(oe)}let g=.86,d=1.79,u=0,_=.9,x=new ae({color:1316378,roughness:.6,metalness:.3}),P=_,A=d-g,M=new lt({color:9675956,toneMapped:!1}),S=new q(new Me(P-.03,A-.04),M);S.position.set(0,(g+d)/2,.337),c.add(S);for(let ue of[-1,1]){let oe=new q(new k(.02,A,.08),x);oe.position.set(ue*(P/2),(g+d)/2,.374),c.add(oe)}let H=new q(new k(P,.02,.08),x);H.position.set(0,d,.374),c.add(H);let E=new q(new k(P,.02,.08),x);E.position.set(0,g,.374),c.add(E);let b=Zg(),B=A/3,D=new we(.04,.04,.125,12),F=[];for(let ue=0;ue<3;ue++){let oe=g+.045+ue*B,xe=new q(new k(P-.02,.016,.075),new ae({color:8291724,roughness:.4,metalness:.55}));xe.position.set(0,oe,.373),c.add(xe);for(let De=0;De<6;De++){let te=-.375+De*.15,tt=new q(D,b[(ue*3+De*5+(h?0:3))%b.length]);tt.position.set(te+(ue%2?.02:0),oe+.07,.377),tt.rotation.y=De*.7+ue*1.3,c.add(tt),F.push(tt)}let Pe=new q(new k(P-.02,.02,.012),new lt({color:14411502,toneMapped:!1}));Pe.position.set(0,oe-.005,.414),c.add(Pe)}let w=new ae({color:13625074,transparent:!0,opacity:.1,roughness:.04,metalness:.4,depthWrite:!1}),L=new q(new Me(P,A),w);L.position.set(0,(g+d)/2,.424),c.add(L);let U=new q(new Me(.18,A*1.1),new lt({color:16777215,transparent:!0,opacity:.07,depthWrite:!1}));U.position.set(-.2,(g+d)/2,.426),U.rotation.z=-.38,c.add(U);let G=e.frame,X=[[P+.06,.035,.09,0,d+.015,.395],[P+.06,.035,.09,0,g-.015,.395],[.035,A+.06,.09,-(P/2+.015),(g+d)/2,.395],[.035,A+.06,.09,P/2+.015,(g+d)/2,.395]];for(let[ue,oe,xe,Pe,De,te]of X){let tt=new q(new k(ue,oe,xe),G);tt.position.set(Pe,De,te),c.add(tt)}let Y=new ae({color:16777215,emissive:h?16768208:13624575,emissiveIntensity:2,roughness:.4}),Q=new q(new k(.94,.045,.07),Y);Q.position.set(0,1.845,.36),c.add(Q);let ee=new ui({map:a(h?"rgba(255,190,150,0.5)":"rgba(150,200,255,0.5)"),blending:$n,transparent:!0,depthWrite:!1,opacity:.42}),K=new Ci(ee);K.scale.set(2.4,2.7,1),K.position.set(0,1.1,.62),c.add(K);let O=new q(new k(.94,.34,.02),new ae({color:1842980,roughness:.45,metalness:.5}));O.position.set(0,.64,.339),c.add(O);for(let ue=0;ue<2;ue++)for(let oe=0;oe<8;oe++){let xe=(oe+ue)%3!==0,Pe=new lt({color:xe?14674158:5264988,toneMapped:!1}),De=new q(new k(.052,.036,.012),Pe);De.position.set(-.36+oe*.072,.72-ue*.07,.352),c.add(De)}let j=new q(new k(.14,.14,.02),new ae({color:10133670,roughness:.3,metalness:.8}));j.position.set(.31,.62,.352),c.add(j);let ce=new q(new k(.014,.06,.012),e.dark);ce.position.set(.31,.63,.363),c.add(ce);let _e=new q(new k(.2,.05,.015),new ae({color:3817284,roughness:.4,metalness:.5}));_e.position.set(.31,.51,.352),c.add(_e);let me=new q(new Me(.13,.05),new lt({map:wt(128,48,(ue,oe,xe)=>{ue.fillStyle="#120c04",ue.fillRect(0,0,oe,xe),ue.fillStyle="#ffb648",ue.font="700 26px monospace",ue.textAlign="center",ue.textBaseline="middle",ue.fillText("\xA5130",oe/2,xe/2+1)}),toneMapped:!1}));me.position.set(-.31,.55,.353),c.add(me);let He=$g(t,h),Oe=new ae({map:He,emissiveMap:He,emissive:16777215,emissiveIntensity:.16,roughness:.5,metalness:.15}),Ae=new q(new Me(1,.44),Oe);Ae.position.set(0,.25,.336),c.add(Ae);let ze=new q(new k(.74,.2,.06),e.dark);ze.position.set(0,.3,.36),c.add(ze);let V=new q(new k(.76,.025,.16),e.metalDark);V.position.set(0,.2,.415),c.add(V);let xt=new q(new k(.03,.2,.16),e.metalDark);xt.position.set(-.375,.3,.415),c.add(xt);let be=new q(new k(.03,.2,.16),e.metalDark);be.position.set(.375,.3,.415),c.add(be);let Be=new q(new k(.78,.025,.17),e.metalDark);Be.position.set(0,.41,.41),c.add(Be);let Ee=new Je;Ee.position.set(0,.405,.485),c.add(Ee);let it=new q(new Me(.7,.17),new ae({color:1184792,roughness:.5,metalness:.3,side:Ot,transparent:!0,opacity:.92}));it.rotation.x=-Math.PI/2,it.position.z=-.08,Ee.add(it);let Ue=b[h?0:4],C=new q(new we(.036,.036,.12,12),Ue);C.position.set(0,.78,.4),C.visible=!1,c.add(C);let T=Math.abs(Math.sin(n.ry))>.5,W=T?.4:.56,ne=T?.56:.4;r(n.x-W,n.x+W,n.y,n.y+1.9,n.z-ne,n.z+ne,"vending");let ie=Math.sin(n.ry),se=Math.cos(n.ry);return{x:n.x,z:n.z,y:n.y,ry:n.ry,frontX:n.x+ie*.74,frontZ:n.z+se*.74,frontDirX:ie,frontDirZ:se,group:c,frontMat:Oe,glowMat:ee,glow:K,can:C,topMat:Y,lightPanelMat:M,flap:Ee,showcaseCans:F,cooldownUntil:0,canTimer:0,dispenseAnim:0,variant:n.variant}}function Kg(s,e,t,n){t.hemi=new Kr(8360877,790034,.3),s.add(t.hemi),t.ambient=new eo(3818576,.3),s.add(t.ambient);let i=(m,y=2)=>new ae({color:16777215,emissive:m,emissiveIntensity:y,roughness:.4,metalness:.1}),r=e.metalDark,o=(m,y,g,d=1.9,u="concourse",_=null,x=0,P=16773590,A=!1)=>{let M=new Je;M.position.set(m,y,g),M.rotation.y=x,s.add(M);let S=new q(new k(d+.15,.09,.36),r);S.position.y=.03,M.add(S);let H=i(P,A?.08:2),E=new q(new k(d,.05,.28),H);E.position.y=-.035,M.add(E);for(let B of[-d/2+.15,d/2-.15]){let D=new q(new we(.012,.012,.28,5),r);D.position.set(B,.16,0),M.add(D)}let b=null;return _&&!A&&(b=new di(_.color||16771268,_.intensity,_.distance||22,2),b.position.set(m,y-.35,g),s.add(b)),t.lamps.push({mat:H,light:b,baseIntensity:_?_.intensity:0,baseEmissive:A?.08:2,group:u,name:`${u}@${m},${g}`,flicker:0,flickerProne:_?!!_.prone:!1}),{mat:H,light:b}};for(let m of[-26,-15.5,-5.2,5.2,15.5,26])o(m,4.82,4,2.2,"platform",m===-15.5?{intensity:17,distance:18,color:16771528,prone:!0}:m===5.2?{intensity:19,distance:19,color:16770754}:m===26?{intensity:16,distance:17,color:16771528}:null);let a=new Set(["-24,21","0,21","24,21","-12,30","0,30","12,30","-24,39","0,39","24,39"]),l=new Set(["-24,21","0,21","12,30","24,39"]);for(let m of[21,30,39])for(let y of[-24,-12,0,12,24]){let g=`${y},${m}`,d=a.has(g),u=y===-12&&m===21||y===12&&m===21||y===-12&&m===39||y===12&&m===39,_=d?{intensity:34,distance:28,color:16771270,prone:l.has(g)}:null;o(y,10.02,m,2.4,"concourse",_,0,16773590,u)}o(-25.5,7.84,36.5,1.6,"restroom",{intensity:12.5,distance:11,color:13822207,prone:!0},Math.PI/2,14676735);for(let m of[-23.75,23.75])o(m,8.9,10.6,1.8,"stair",{intensity:11,distance:13,color:16772559,prone:m<0},0);o(0,8.08,21,1.5,"booth",{intensity:14,distance:9.5,color:16770746},0,16773328);let c=new ae({color:16777215,emissive:15987694,emissiveIntensity:1.6,roughness:.5});n(new k(.3,.7,.3),c,0,8.75,24.35),t.lamps.push({mat:c,light:null,baseIntensity:0,baseEmissive:1.6,group:"booth",name:"boothLamp"});let h=new ae({color:14673646,emissive:13623538,emissiveIntensity:1.25,roughness:.5}),f=[[-20.2,9.2,16.3,0],[20.2,9.2,16.3,0],[-24,9.3,43.6,Math.PI],[0,9.4,43.6,Math.PI],[24,9.3,43.6,Math.PI],[-29.5,9.2,24,Math.PI/2],[29.5,9.2,34,-Math.PI/2],[-24,4.4,7.8,Math.PI],[24,4.4,7.8,Math.PI],[-14.5,4.4,7.8,Math.PI],[14.5,4.4,7.8,Math.PI]];for(let[m,y,g,d]of f){let u=n(new k(.5,.16,.14),e.metalDark,m,y,g,0,d);n(new k(.36,.07,.05),h,m+Math.sin(d)*.07,y-.02,g+Math.cos(d)*.07,0,d)}t.lamps.push({mat:h,light:null,baseIntensity:0,baseEmissive:1.25,group:"emergency",name:"emergencyLamps"}),t.emergencyLights=[];for(let[m,y,g,d,u]of[[0,8.4,27,5,24]]){let _=new di(12571882,d,u,2);_.position.set(m,y,g),s.add(_),t.emergencyLights.push({light:_,base:d})}let p=new di(16773592,5.5,6.5,2);p.position.set(0,2.1,-1.45),s.add(p),t.trainLight=p}function jg(s,e,t,n,i,r,o,a,l,c){let h=l(c.stationSignTex());n.stationSignMat=h,i(new Me(4.4,.95),h,-7.5,3.95,4.2),i(new Me(4.4,.95),h,7.5,3.95,4.2);for(let D of[-7.5,7.5])i(new we(.02,.02,1,6),e.metalDark,D-1.6,4.45,4.2),i(new we(.02,.02,1,6),e.metalDark,D+1.6,4.45,4.2);i(new Me(4.2,.9),h,0,4.15,7.82,0,Math.PI),i(new Me(4.2,.9),h,12,8.5,16.12),i(new Me(4.2,.9),h,-16,8.5,16.12);let f=l(c.dirSignTex("\u2190 1\uBC88 \uCD9C\uAD6C \xB7 2\uBC88 \uCD9C\uAD6C \u2193","\u51FA\u53E3 1 / \u51FA\u53E3 2  |  \uC548\uC804\uAD6C\uC5ED\uC740 \uC911\uC559"));i(new Me(4.6,.68),f,-9,9.2,30);let p=l(c.dirSignTex("3\uBC88 \uCD9C\uAD6C \u2193 \xB7 4\uBC88 \uCD9C\uAD6C \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5  |  \uD654\uC7A5\uC2E4 \u2192"));i(new Me(4.6,.68),p,9,9.2,30);for(let D of[-9,9])i(new we(.018,.018,1,6),e.metalDark,D-1.8,9.75,30),i(new we(.018,.018,1,6),e.metalDark,D+1.8,9.75,30);let m=l(c.dirSignTex("\uB300\uD569\uC2E4 CONCOURSE \u2191  \u51FA\u53E3 1~5","\u5168\u51FA\u53E3\u306F\u4E0A\u306E\u968E"));i(new Me(3.6,.55),m,-23.75,4.3,7.82,0,Math.PI),i(new Me(3.6,.55),m,23.75,4.3,7.82,0,Math.PI);let y=l(c.dirSignTex("\u2190 1 \xB7 2\uBC88 \uCD9C\uAD6C      \uB300\uD569\uC2E4 CONCOURSE \u2191      3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 1 / \u51FA\u53E3 2                    STAIRS                   \u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5"));i(new Me(4.8,.66),y,0,3,7.86,0,Math.PI);let g=D=>wt(512,160,(F,w,L)=>{F.clearRect(0,0,w,L),F.fillStyle="rgba(216,178,32,0.92)",F.strokeStyle="rgba(216,178,32,0.92)",F.lineWidth=14,F.lineCap="square",F.font=`900 64px ${nt}`,F.textAlign="center",F.textBaseline="middle",D<0?(F.beginPath(),F.moveTo(150,80),F.lineTo(48,80),F.moveTo(86,40),F.lineTo(44,80),F.lineTo(86,120),F.stroke(),F.fillText("1 \xB7 2\uBC88 \uCD9C\uAD6C",330,82)):(F.beginPath(),F.moveTo(w-150,80),F.lineTo(w-48,80),F.moveTo(w-86,40),F.lineTo(w-44,80),F.lineTo(w-86,120),F.stroke(),F.fillText("3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C",w-330,82))}),d=i(new Me(2.4,.75),new lt({map:g(-1),transparent:!0,depthWrite:!1,opacity:.85}),-4.2,.03,2.1,-Math.PI/2,0,0),u=i(new Me(2.4,.75),new lt({map:g(1),transparent:!0,depthWrite:!1,opacity:.85}),4.2,.03,2.1,-Math.PI/2,0,0);d.renderOrder=2,u.renderOrder=2;let _=(D,F,w,L,U,G,X=0,Y=.26)=>{let Q=t.single[D],ee=new ae({map:Q,emissiveMap:Q,emissive:16777215,emissiveIntensity:Y,roughness:.45});i(new k(F+.14,w+.14,.07),e.frame,L,U,G,0,X);let K=Math.sin(X)*.048,O=Math.cos(X)*.048;i(new Me(F,w),ee,L+K,U,G+O,0,X)};_("poster_platform",1.7,1,-15.5,1.72,7.86,Math.PI,.3),_("poster_lasttrain",1.5,1.05,15.5,1.72,7.86,Math.PI,.3),_("poster_train",1.6,1.15,3,1.8,7.87,Math.PI,.24),_("poster_platform",1.5,.95,-25.2,1.7,7.86,Math.PI,.3),_("poster_train",1.6,1.15,25.2,1.75,7.86,Math.PI,.3),_("poster_train",1.9,1.4,29.9,7.35,19.1,-Math.PI/2,.28),_("poster_platform",1.9,1.1,29.9,7.3,40.8,-Math.PI/2,.28);let x=(D,F,w,L,U,G,X)=>{let Y=new Je;Y.position.set(D,5,F),Y.rotation.y=w,s.add(Y);let Q=new q(a(L,U,.08,1.6),G);Q.position.set(0,U/2,0),Y.add(Q);let ee=new q(new k(L+.2,.34,.24),e.metalDark);ee.position.set(0,U+.17,.08),Y.add(ee);for(let O of[-L/2-.05,L/2+.05]){let j=new q(new k(.12,U+.2,.14),e.metalDark);j.position.set(O,(U+.2)/2,.07),Y.add(j)}if(X){let O=new q(new Me(Math.min(L,2.8),Math.min(L,2.8)*.25),l(X));O.position.set(0,U+.62,.106),Y.add(O);let j=new q(new k(Math.min(L,2.8)+.1,Math.min(L,2.8)*.25+.1,.05),e.frame);j.position.set(0,U+.62,.075),Y.add(j)}let K=new q(new k(L,.14,.1),e.dark);K.position.set(0,.07,.02),Y.add(K)};x(-23.2,43.84,Math.PI,4.6,2.9,e.shutterRust,c.shutterSignTex("\u58F2\u5E97 KIOSK","\u55B6\u696D\u7D42\u4E86 \xB7 CLOSED","#8a6a52")),x(-6.4,43.84,Math.PI,3.6,2.9,e.shutter,c.shutterSignTex("\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC","COIN LOCKERS \xB7 \u5229\u7528\u505C\u6B62","#6b8a9a")),x(6.4,43.84,Math.PI,3.6,2.9,e.shutterRust,c.shutterSignTex("\u30E9\u30FC\u30E1\u30F3 \u9752\u8449","CLOSED \xB7 \u6DF1\u591C\u55B6\u696D\u4E2D\u6B62","#a07050")),x(21.5,43.84,Math.PI,4.6,2.9,e.shutter,c.shutterSignTex("\u4E0D\u52D5\u7523 \u99C5\u524D\u6848\u5185","CLOSED \xB7 00:00 \u9589\u5E97","#6b7a84")),x(-18.2,16.12,0,2.6,2.9,e.shutterRust,c.shutterSignTex("\u5B9A\u671F\u5238\u3046\u308A\u3070","TICKETS \xB7 \u55B6\u696D\u7D42\u4E86","#8a6a52")),x(24.4,16.12,0,2.4,2.9,e.shutter,c.shutterSignTex("\u5FD8\u308C\u7269\u9810\u304B\u308A\u6240","LOST & FOUND \xB7 CLOSED","#6b8a9a"));{let D=new Je;D.position.set(10.6,5,16.1),s.add(D);let F=new q(new k(1.1,2.2,.08),new ae({color:5067864,roughness:.5,metalness:.45}));F.position.set(0,1.1,0),D.add(F);let w=new q(new k(1.26,2.32,.05),e.frame);w.position.set(0,1.14,-.03),D.add(w);let L=new q(new we(.035,.035,.1,8),e.metal);L.position.set(.4,1.05,.07),L.rotation.x=Math.PI/2,D.add(L);let U=new q(new Me(.7,.24),l(c.shutterSignTex("\uAD00\uACC4\uC790 \uC678 \uCD9C\uC785\uAE08\uC9C0","STAFF ONLY","#9aa6ae")));U.position.set(0,1.75,.05),D.add(U)}for(let D=0;D<3;D++){let F=5.35+D*1.12,w=16.42,L=new Je;L.position.set(F,5,w),s.add(L);let U=new q(new k(1,1.78,.6),new ae({color:3949385,roughness:.45,metalness:.5}));U.position.set(0,.89,0),L.add(U);let G=new q(new Me(.92,1.68),new ae({map:c.ticketFrontTex(D),emissiveMap:c.ticketFrontTex(D),emissive:16777215,emissiveIntensity:.55,roughness:.4}));G.position.set(0,.9,.306),L.add(G);let X=new q(new k(.9,.05,.06),new ae({color:16777215,emissive:14216447,emissiveIntensity:1.8}));X.position.set(0,1.82,.3),L.add(X),r(F-.52,F+.52,5,6.8,16.1,16.74,"ticket")}{let D=new Je;D.position.set(23.9,7.3,16.14),s.add(D);let F=new q(new k(3.4,1.75,.08),e.frame);F.position.set(0,0,0),D.add(F);let w=new q(new Me(3.24,1.6),new ae({map:c.routeMapTex(),emissiveMap:c.routeMapTex(),emissive:16777215,emissiveIntensity:.45,roughness:.5}));w.position.set(0,0,.05),D.add(w);let L=new q(new k(2.4,.05,.1),new ae({color:16777215,emissive:16773848,emissiveIntensity:1.4}));L.position.set(0,1.02,.14),D.add(L)}{let D=new Je;D.position.set(-22.6,2.25,7.85),D.rotation.y=Math.PI,s.add(D);let F=new q(new k(2.8,1.45,.08),e.frame);D.add(F);let w=new q(new Me(2.66,1.32),new ae({map:c.routeMapTex(),emissive:16777215,emissiveIntensity:.35,roughness:.5}));w.material.emissiveMap=w.material.map,w.position.set(0,0,.05),D.add(w)}{let w=new Je;w.position.set(28.1,5,18.6),s.add(w);for(let[O,j]of[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]]){let ce=new q(new k(.07,2.3,.07),e.metalDark);ce.position.set(O,1.15,j),w.add(ce)}let L=new q(new k(1.06,.14,1.06),e.greenPaint);L.position.set(0,2.36,0),w.add(L);let U=new q(new k(1.14,.06,1.14),e.metalDark);U.position.set(0,2.46,0),w.add(U);let G=new q(new Me(.86,1.9),new ae({color:12574936,transparent:!0,opacity:.16,roughness:.08,metalness:.2,side:Ot,depthWrite:!1}));G.rotation.y=Math.PI/2,G.position.set(-.44,1.25,0),w.add(G);let X=G.clone();X.position.set(.44,1.25,0),w.add(X);let Y=new q(new k(.86,2,.05),e.greenPaint);Y.position.set(0,1.2,-.45),w.add(Y);let Q=new q(new k(.36,.5,.16),new ae({color:10133668,roughness:.4,metalness:.6}));Q.position.set(0,1.35,-.34),w.add(Q);let ee=new q(new k(.08,.26,.08),e.frame);ee.position.set(-.24,1.4,-.28),w.add(ee);let K=new q(new Me(.9,.2),l(c.shutterSignTex("\u516C\u8846\u96FB\u8A71","PUBLIC TELEPHONE \xB7 2004","#7aa89a")));K.position.set(0,2.05,.47),w.add(K),r(28.1-.52,28.1+.52,5,7.5,18.6-.52,18.6+.52,"payphone")}let P=(D,F,w=0,L=e.seat)=>{let U=new Je;U.position.set(D,0,F),U.rotation.y=w,s.add(U);let G=new q(a(2.6,.1,.46,1),L);G.position.y=.46,U.add(G);let X=new q(a(2.6,.5,.08,1),L);X.position.set(0,.8,-.22),U.add(X);for(let Y of[-1.05,1.05]){let Q=new q(new k(.08,.44,.4),e.metalDark);Q.position.set(Y,.22,0),U.add(Q)}};P(-4.2,7.5),P(4.2,7.5),r(-5.6,-2.8,0,.9,7.15,7.85,"bench"),r(2.8,5.6,0,.9,7.15,7.85,"bench");let A=(D,F,w,L,U)=>{let G=new Je;G.position.set(D,F,w),G.rotation.y=L,s.add(G);let X=new q(a(2.6,.1,.46,1),U);X.position.y=.46,G.add(X);let Y=new q(a(2.6,.5,.08,1),U);Y.position.set(0,.8,.22),G.add(Y);for(let Q of[-1.05,1.05]){let ee=new q(new k(.08,.44,.4),e.metalDark);ee.position.set(Q,.22,0),G.add(ee)}};A(-8.4,5,16.55,0,e.seat),r(-9.75,-7.05,5,5.9,16.3,16.85,"bench"),A(8.4,5,16.55,0,e.seatRed),r(7.05,9.75,5,5.9,16.3,16.85,"bench"),A(-6.4,5,43.1,Math.PI,e.seat),r(-7.75,-5.05,5,5.9,42.8,43.4,"bench"),A(6.4,5,43.1,Math.PI,e.seatRed),r(5.05,7.75,5,5.9,42.8,43.4,"bench");for(let[D,F,w]of[[-9.3,0,7.5],[7.8,0,7.5],[-17.6,5,16.5],[12.6,5,16.5],[-20.3,5,43.2],[20.3,5,43.2]])i(new we(.24,.2,.78,12),e.metal,D,F+.39,w),i(new we(.26,.26,.06,12),e.metalDark,D,F+.8,w),i(new we(.19,.19,.02,12),e.dark,D,F+.84,w),r(D-.28,D+.28,F,F+.85,w-.28,w+.28,"bin");let M=new ae({map:c.wetFloorSignTex(),roughness:.6,emissive:16777215,emissiveIntensity:.12}),S=(D,F,w,L)=>{let U=new Je;U.position.set(D,F,w),U.rotation.y=L,s.add(U);let G=new q(new Me(.44,.66),M);G.position.set(0,.34,.1),G.rotation.x=-.2,U.add(G);let X=new q(new Me(.44,.66),M);X.position.set(0,.34,-.1),X.rotation.x=.2,X.rotation.y=Math.PI,U.add(X);for(let Y of[-1,1]){let Q=new q(new Me(.2,.66),new ae({color:13215258,roughness:.6,side:Ot}));Q.rotation.y=Math.PI/2,Q.position.set(Y*.21,.34,0),U.add(Q)}};S(-20.2,5,35.5,Math.PI/2),S(-19.6,5,36.9,Math.PI/2),S(1.4,0,4.6,.4);let H=new ae({color:9071688,roughness:.95}),E=new ae({color:7099448,roughness:.95}),b=(D,F,w,L,U,G,X,Y)=>{i(new k(L,U,G),Y,D,F+U/2,w,0,X,0),r(D-Math.max(L,G)/2,D+Math.max(L,G)/2,F,F+U,w-Math.max(L,G)/2,w+Math.max(L,G)/2,"boxes")};b(-29,5,27.2,.8,.7,.7,.2,H),b(-28.6,5.7,27.3,.6,.5,.55,-.15,E),b(28.9,0,2,.9,.8,.7,.1,H),b(29,5,30.3,.7,.6,.7,.3,E),b(-20.4,5,31,.6,.55,.6,.5,H);{i(new k(.7,.5,.9),e.yellowLine,-20.2,5.55,38.2,0,.1,0),i(new k(.72,.06,.92),new ae({color:2763823,roughness:.6}),-20.2,5.82,38.2,0,.1,0);for(let[w,L]of[[-.28,-.36],[.28,-.36],[-.28,.36],[.28,.36]])i(new we(.04,.04,.05,8),e.dark,-20.2+w,5.05,38.2+L),i(new we(.015,.015,.9,6),e.metal,-20.2+w,5.5,38.2+L);i(new we(.02,.02,1.4,6),e.rust,-20.2+.1,6.45,38.2-.2,0,0,.2),r(-20.2-.45,-20.2+.45,5,6.2,38.2-.55,38.2+.55,"cart")}let B=new lt({map:c.clockTex(),transparent:!0,toneMapped:!1,side:Ot});i(new fi(.42,32),B,0,9.35,33.5),i(new we(.012,.012,.8,6),e.metalDark,0,9.85,33.5),i(new fi(.42,32),B,0,4.05,6),i(new we(.012,.012,.6,6),e.metalDark,0,4.55,6);for(let[D,F,w,L]of[[-19.4,.75,7.82,Math.PI],[25,5.75,16.6,0],[-20.92,5.75,40.5,Math.PI/2],[29.82,5.75,21.2,-Math.PI/2]])i(new k(.7,.9,.22),e.redPaint,D,F,w,0,L),i(new Me(.5,.66),l(wt(128,160,(U,G,X)=>{U.fillStyle="#b32420",U.fillRect(0,0,G,X),U.strokeStyle="#f2f2ec",U.lineWidth=4,U.strokeRect(6,6,G-12,X-12),U.fillStyle="#f2f2ec",U.font=`900 26px ${nt}`,U.textAlign="center",U.fillText("\u6D88\u706B\u5668",G/2,62),U.font=`700 20px ${nt}`,U.fillText("FIRE",G/2,100)})),D+Math.sin(L)*.115,F,w+Math.cos(L)*.115,0,L);for(let[D,F,w]of[[-12,4.6,2.2],[12,4.6,6.5],[-10,9.9,26],[10,9.9,38],[0,9.9,20],[-27,9.9,34]])i(new Dt(.14,10,8),e.dark,D,F,w),i(new we(.06,.06,.1,8),e.metalDark,D,F+.12,w);i(new we(.2,.18,.55,12),e.metal,-9.9,.3,7.55),r(-10.15,-9.65,0,.9,7.3,7.8,"bin")}function Qg(s,e){let t=new Je,n=new ae({color:3818317,roughness:.8,emissive:1975598,emissiveIntensity:1}),i=new ae({color:2435891,roughness:.86,emissive:1185307,emissiveIntensity:.85}),r=new ae({color:14074540,roughness:.6,emissive:4865844,emissiveIntensity:.75}),o=new ae({color:1709844,roughness:.75,emissive:789e3,emissiveIntensity:.6}),a=new lt({color:16774098,toneMapped:!1}),l=new lt({color:5929620,transparent:!0,opacity:.35,side:Vt,blending:$n,depthWrite:!1});for(let B of[-.11,.11]){let D=new q(new yn(.085,.62,4,8),i);D.position.set(B,.42,0),t.add(D);let F=new q(new k(.14,.09,.28),o);F.position.set(B,.05,.04),t.add(F)}let c=new q(new yn(.21,.42,4,10),n);c.scale.set(1.08,1,.72),c.position.y=1.1,t.add(c);let h=new q(new yn(.225,.44,4,10),l);h.scale.set(1.1,1,.75),h.position.y=1.1,t.add(h);let f=new q(new we(.13,.17,.1,10),new ae({color:2896440,roughness:.8}));f.position.y=1.44,t.add(f);let p=new Je;p.position.set(-.27,1.36,0);let m=new q(new yn(.062,.46,4,8),n);m.position.y=-.28,p.add(m);let y=new q(new Dt(.05,8,6),r);y.position.y=-.56,p.add(y),t.add(p);let g=new Je;g.position.set(.27,1.36,0);let d=new q(new yn(.062,.46,4,8),n);d.position.set(0,-.24,.06),d.rotation.x=.9,g.add(d);let u=new q(new yn(.05,.34,4,8),n);u.position.set(-.02,-.26,.34),u.rotation.x=1.5,g.add(u);let _=new q(new Dt(.05,8,6),r);_.position.set(-.03,-.26,.54),g.add(_);let x=new q(new we(.028,.034,.22,10),o);x.rotation.x=Math.PI/2,x.position.set(-.03,-.24,.68),g.add(x);let P=new q(new fi(.036,12),a);P.position.set(-.03,-.24,.795),g.add(P);let A=new ui({map:Wh("rgba(255,238,200,0.95)"),blending:$n,transparent:!0,depthWrite:!1,opacity:.85}),M=new Ci(A);M.scale.set(.55,.55,1),M.position.set(-.03,-.24,.82),g.add(M),t.add(g);let S=new Je;S.position.y=1.6;let H=new q(new Dt(.115,14,12),r);H.scale.set(.92,1.08,.96),S.add(H);let E=new q(new Dt(.122,14,10,0,Math.PI*2,0,Math.PI*.58),o);E.position.y=.012,E.rotation.x=-.16,S.add(E);let b=new q(new Dt(.127,14,10),l);b.scale.set(.94,1.1,.98),S.add(b),t.add(S),t.traverse(B=>{B.layers.set(1)}),t.position.set(0,0,-1.5),s.add(t),e.proxy={group:t,armL:p,armR:g,head:S,torso:c,torchGlow:M}}function ey(s){let e=[[-25,4],[-15,4],[-5,4],[5,4],[15,4],[25,4],[-23.7,6.5],[-23.7,10.5],[-23.7,14.5],[-23.7,18.2],[23.7,6.5],[23.7,10.5],[23.7,14.5],[23.7,18.2],[-15,19.5],[-8,19.5],[8,19.5],[15,19.5],[-15,26],[-8,26],[0,26.6],[8,26],[15,26],[25,26],[-17,31],[-8,31],[0,31],[8,31],[15,31],[25,31],[-17,37],[-8,37],[0,37.5],[8,37],[15,37],[25,37],[-15,41.3],[-8,41.3],[0,42.2],[8,41.3],[15,41.3],[-23,24.5],[27.2,34],[-13,41.9],[0,43],[13,41.9]],t=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[8,9],[5,10],[10,11],[11,12],[12,13],[9,14],[13,17],[14,15],[15,16],[16,17],[18,19],[19,20],[20,21],[21,22],[22,23],[24,25],[25,26],[26,27],[27,28],[28,29],[30,31],[31,32],[32,33],[33,34],[34,35],[36,37],[37,38],[38,39],[39,40],[14,18],[15,19],[16,21],[17,22],[18,24],[19,25],[20,26],[21,27],[22,28],[23,29],[24,30],[25,31],[26,32],[27,33],[28,34],[29,35],[30,36],[31,37],[32,38],[33,39],[34,40],[41,18],[42,29],[42,35],[43,36],[43,37],[44,38],[45,40],[45,39]];s.waypoints=e.map(([n,i])=>({x:n,z:i})),s.graph=e.map(()=>[]);for(let[n,i]of t)s.graph[n].push(i),s.graph[i].push(n)}function Hn(s,e,t){return t<8?t<-.1&&(e<-14.6||e>14.6)?-1.15:0:t<16?e>=-27.6&&e<=-19.9||e>=19.9&&e<=27.6?Math.max(0,Math.min(5,(t-8)/8*5)):0:5}function fo(s,e,t){let n=s.safeZone;return e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ}function po(s,e,t,n,i,r,o){let a=e.x+t;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||a+i>c.minX&&a-i<c.maxX&&e.z+i>c.minZ&&e.z-i<c.maxZ&&(t>0?a=c.minX-i:t<0&&(a=c.maxX+i)));e.x=a;let l=e.z+n;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||e.x+i>c.minX&&e.x-i<c.maxX&&l+i>c.minZ&&l-i<c.maxZ&&(n>0?l=c.minZ-i:n<0&&(l=c.maxZ+i)));e.z=l}function fl(s,e,t,n,i,r,o){let a=i-e,l=r-t,c=o-n,h=Math.hypot(a,c),f=Math.max(2,Math.ceil(h/.8));for(let p=1;p<f;p++){let m=p/f,y=e+a*m,g=t+l*m,d=n+c*m;for(let u of s.colliders)if(u.enabled&&!(u.tag==="edge"||u.tag==="vending"||u.tag==="bench"||u.tag==="bin"||u.tag==="counter"||u.tag==="ticket"||u.tag==="boxes"||u.tag==="cart")&&y>u.minX&&y<u.maxX&&g>u.minY&&g<u.maxY&&d>u.minZ&&d<u.maxZ)return!1}return!0}function Yh(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,s),n.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Nn(e);return i.colorSpace=dt,i}var dl=null,pl=null,ml=null;function ty(s){let e=s==="guardian";dl||(dl=Yh("rgba(255,70,45,0.95)")),pl||(pl=Yh("rgba(215,255,232,0.92)")),ml||(ml=new lt({color:1582644,transparent:!0,opacity:.3,side:Vt,blending:$n,depthWrite:!1}));let t=new ae({color:e?722696:658705,roughness:.4,metalness:.28,emissive:e?1376772:263946,emissiveIntensity:.55}),n=new ae({color:e?12168604:13025456,roughness:.5,metalness:.05,emissive:1184014,emissiveIntensity:.45}),i=new ae({color:12564644,roughness:.5,emissive:1381135,emissiveIntensity:.35}),r=new ae({color:197637,roughness:.55}),o=new ae({color:2754056,roughness:.5,emissive:2753028,emissiveIntensity:.8}),a=e?16722970:14483432,l=new lt({color:a,toneMapped:!1}),c=(K,O,j,ce,_e)=>{let me=new q(O,ml);return me.position.copy(j),ce&&me.rotation.set(ce[0],ce[1],ce[2]),_e&&me.scale.set(_e[0],_e[1],_e[2]),me.layers.set(0),K.add(me),me},h=new Je,f=K=>{let O=new Je;O.position.set(K*.125,1.02,0);let j=new we(.072,.054,.5,8),ce=new q(j,t);ce.position.y=-.25,O.add(ce),c(O,new we(.086,.066,.5,8),new I(0,-.25,0));let _e=new Je;_e.position.y=-.5;let me=new q(new Dt(.06,8,6),t);_e.add(me);let He=new we(.048,.034,.48,8),Oe=new q(He,t);Oe.position.y=-.24,_e.add(Oe),c(_e,new we(.06,.044,.48,8),new I(0,-.24,0));let Ae=new Je;Ae.position.y=-.48;let ze=new q(new k(.095,.045,.25),r);ze.position.set(0,-.02,.07),Ae.add(ze);for(let V=-1;V<=1;V++){let xt=new q(new an(.016,.07,5),i);xt.position.set(V*.03,-.025,.21),xt.rotation.x=Math.PI/2,Ae.add(xt)}return _e.add(Ae),O.add(_e),h.add(O),{hip:O,knee:_e,ankle:Ae}},p=f(-1),m=f(1),y=new Je;y.position.y=1.02,h.add(y);let g=new q(new Dt(.17,10,8),t);g.scale.set(1.15,.72,.78),g.position.y=.02,y.add(g);let d=new Je;d.position.y=.08,y.add(d);let u=new q(new we(.105,.13,.3,10),t);u.position.y=.14,u.scale.z=.72,d.add(u);let _=new yn(.2,.3,5,12),x=new q(_,t);x.scale.set(1.22,1,.72),x.position.y=.44,d.add(x),c(d,new yn(.225,.32,5,12),new I(0,.44,0),null,[1.22,1,.74]);for(let K=0;K<3;K++){let O=new q(new hs(.212-K*.012,.013,5,14),new ae({color:3027510,roughness:.65}));O.rotation.x=Math.PI/2,O.position.set(0,.5-K*.11,.02),O.scale.set(1.18,.72,1),d.add(O)}let P=new q(new yn(.075,.46,4,8),t);P.rotation.z=Math.PI/2,P.position.set(0,.64,.01),P.scale.z=.85,d.add(P);let A=e?5:3;for(let K=0;K<A;K++){let O=new q(new an(e?.04:.024,e?.26:.13,5),e?r:n);O.position.set(0,.62-K*.13,-.15-(e?.02*K:0)),O.rotation.x=-1-K*.08,d.add(O)}if(e){let K=new q(new k(.13,.34,.02),o);K.position.set(.02,.4,.145),K.rotation.z=.12,d.add(K);for(let O=0;O<3;O++){let j=new q(new k(.16,.018,.03),i);j.position.set(.02,.32+O*.085,.15),j.rotation.z=.12,d.add(j)}}let M=new q(new we(.045,.058,.24,8),t);M.position.set(0,.74,.03),M.rotation.x=.34,d.add(M),c(d,new we(.058,.07,.24,8),new I(0,.74,.03),[.34,0,0]);let S=new Je;S.position.set(0,.86,.085),S.rotation.x=.18,d.add(S);let H=new q(new Dt(.145,14,12),t);H.scale.set(.86,1.22,.96),H.position.set(0,.09,0),S.add(H),c(S,new Dt(.16,14,12),new I(0,.09,0),null,[.88,1.22,.96]);let E=new q(new k(.19,.038,.06),t);if(E.position.set(0,.155,.115),E.rotation.x=.2,S.add(E),e)for(let K of[-1,1]){let O=new q(new Dt(.07,8,6),n);O.position.set(K*.075,.03,.095),O.scale.set(.7,.9,.4),S.add(O)}else{let K=new q(new Dt(.128,14,12),n);K.scale.set(.72,1.05,.42),K.position.set(0,.075,.082),S.add(K);for(let O of[-1,1]){let j=new q(new Dt(.045,8,6),r);j.position.set(O*.062,.015,.135),j.scale.set(.7,.8,.4),S.add(j)}}let b=[];for(let K of[-.058,.058]){let O=new q(new Dt(.042,8,6),r);O.position.set(K,.1,.118),O.scale.set(1.05,.85,.5),S.add(O);let j=new q(new Dt(e?.024:.02,8,6),l);j.position.set(K,.1,.146),S.add(j),b.push(j)}let B=new ui({map:e?dl:pl,blending:$n,transparent:!0,depthWrite:!1,opacity:.55}),D=new Ci(B);D.scale.set(.44,.22,1),D.position.set(0,.1,.18),S.add(D);let F=new q(new k(.105,.05,.07),o);F.position.set(0,-.005,.115),S.add(F);for(let K=0;K<5;K++){let O=new q(new an(.009,.04,4),i);O.position.set(-.04+K*.02,-.02,.148),O.rotation.x=Math.PI,S.add(O)}let w=new Je;w.position.set(0,.005,.02),S.add(w);let L=new q(new k(.115,.05,.16),e?n:t);L.position.set(0,-.062,.085),w.add(L);let U=new q(new an(.05,.1,6),t);U.rotation.x=Math.PI/2,U.position.set(0,-.07,.19),U.scale.set(.9,1,.6),w.add(U);for(let K=0;K<5;K++){let O=new q(new an(.0085,.038,4),i);O.position.set(-.04+K*.02,-.03,.144),w.add(O)}let G=new q(new k(.03,.016,.16),o);if(G.position.set(0,-.045,.08),G.rotation.x=-.15,w.add(G),e)for(let K of[-1,1]){let O=new q(new an(.036,.3,6),r);O.position.set(K*.095,.25,-.01),O.rotation.z=K*-.42,O.rotation.x=-.18,S.add(O)}else for(let K=0;K<5;K++){let O=new q(new an(.012,.2+K%2*.08,4),r);O.position.set(-.06+K*.03,.02,-.11),O.rotation.x=.65,S.add(O)}let X=K=>{let O=new Je;O.position.set(K*.345,.615,.02),d.add(O);let j=new q(new Dt(.085,8,6),t);O.add(j);let ce=new we(.048,.038,.42,8),_e=new q(ce,t);_e.position.y=-.21,O.add(_e),c(O,new we(.058,.048,.42,8),new I(0,-.21,0));let me=new Je;me.position.y=-.42,O.add(me);let He=new q(new Dt(.046,8,6),t);me.add(He);let Oe=new we(.04,.03,.46,8),Ae=new q(Oe,t);Ae.position.y=-.23,me.add(Ae),c(me,new we(.05,.038,.46,8),new I(0,-.23,0));let ze=new Je;ze.position.y=-.46,me.add(ze);let V=new q(new k(.072,.085,.038),t);V.position.y=-.045,ze.add(V);let xt=[];for(let it=-1;it<=1;it++){let Ue=new Je;Ue.position.set(it*.027,-.085,.005),Ue.rotation.z=it*.16,ze.add(Ue);let C=new q(new we(.011,.009,.11,5),t);C.position.y=-.055,Ue.add(C);let T=new Je;T.position.y=-.11,Ue.add(T);let W=new q(new we(.009,.006,.1,5),t);W.position.y=-.05,T.add(W);let ne=new q(new an(.012,.09,5),n);ne.position.y=-.14,ne.rotation.x=Math.PI,T.add(ne),Ue.userData.knuckle=T,xt.push(Ue)}let be=new Je;be.position.set(-K*.04,-.03,.01),be.rotation.z=-K*.9,ze.add(be);let Be=new q(new we(.012,.008,.1,5),t);Be.position.y=-.05,be.add(Be);let Ee=new q(new an(.012,.07,5),n);return Ee.position.y=-.13,Ee.rotation.x=Math.PI,be.add(Ee),{shoulder:O,elbow:me,wrist:ze,fingers:xt,thumb:be}},Y=X(-1),Q=X(1),ee=e?1.18:1;return h.scale.setScalar(ee),{group:h,hips:y,torso:d,head:S,jaw:w,eyeMat:l,eyeGlow:D,glowMat:B,eyes:b,legL:p,legR:m,armL:Y,armR:Q,scale:ee}}var gs=class{constructor(e,t,n={}){if(this.world=t,this.kind=n.kind||"roamer",this.guardian=this.kind==="guardian",this.exit=n.exit||null,this.rig=ty(this.kind),this.mesh=this.rig.group,this.eyeMat=this.rig.eyeMat,this.eyeGlow=this.rig.eyeGlow,this.glowMat=this.rig.glowMat,e.add(this.mesh),this.time=Math.random()*100,this.phase=Math.random()*6,this.jawCur=.08,this.armReach=0,this.scareT=0,this.twitchT=0,this.nextTwitch=1.5+Math.random()*4,this.dark=0,this.eyeTarget=1,this.eyeBase=this.guardian?1:.8,this.guardian)this.x=this.exit.guard.x,this.z=this.exit.guard.z,this.y=5,this.homeX=this.x,this.homeZ=this.z,this.homeYaw=this.exit.guard.yaw,this.yaw=this.homeYaw,this.state="guard",this.alerted=!1,this.lungeCd=0,this.lungeT=0,this.attackCd=0,this.exhausted=!1,this.radius=.45,this.speed=0,this.aggro=0;else{let i=n.start||t.waypoints[n.startNode||0];this.node=n.startNode||0,this.x=i.x+(Math.random()-.5)*.6,this.z=i.z+(Math.random()-.5)*.6,this.y=Hn(t,this.x,this.z),this.yaw=Math.random()*Math.PI*2,this.targetNode=t.graph[this.node][Math.floor(Math.random()*t.graph[this.node].length)]||this.node,this.prevNode=this.node,this.state="wander",this.radius=.4,this.speed=0,this.growlT=2+Math.random()*6,this.footT=0,this.detectT=0,this.lostT=0,this.stuckT=0,this.lastX=this.x,this.lastZ=this.z,this.attackCd=0,this.lungeAnim=0,this.returnNode=null}this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}_face(e,t,n,i=8){if(Math.abs(e)+Math.abs(t)<1e-4)return;let o=Math.atan2(e,t)-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,n*i)}_moveToward(e,t,n,i){let r=e-this.x,o=t-this.z,a=Math.hypot(r,o);if(a<.001)return this.speed=0,a;let l=r/a,c=o/a,h=Math.min(a,n*i),f={x:this.x,z:this.z};po(this.world,f,l*h,c*h,this.radius,1.8,this.y);let p=Math.hypot(f.x-this.x,f.z-this.z);return this.x=f.x,this.z=f.z,this.y=Hn(this.world,this.x,this.z),this._face(r,o,i,this.state==="chase"?10:5),this.speed=i>0?p/i:0,a}scare(){this.scareT=1,this.jawCur=.85,this._applyPose(.016)}_applyPose(e){let t=this.rig,n=this.state==="chase"||this.state==="lunge"||this.state==="retreat",i=this.scareT>0,r=this.speed>.15,o=this.phase,a=Math.sin(o),l=Math.min(1.35,this.speed/1.5);this.time+=e;let c=n?.78:.5;t.legL.hip.rotation.x=a*c*l-(n?.18:.04),t.legR.hip.rotation.x=-a*c*l-(n?.18:.04),t.legL.hip.rotation.z=-.05,t.legR.hip.rotation.z=.05,t.legL.knee.rotation.x=Math.max(0,-a)*.95*l+.08+(n?.15:0),t.legR.knee.rotation.x=Math.max(0,a)*.95*l+.08+(n?.15:0),t.legL.ankle.rotation.x=-Math.max(0,a)*.3*l,t.legR.ankle.rotation.x=-Math.max(0,-a)*.3*l;let h=Math.abs(Math.cos(o))*.04*l,f=Math.sin(this.time*1.4)*.012;t.hips.position.y=1.02+h+f-(n?.05:0),t.hips.rotation.z=Math.sin(o)*.05*l,t.hips.rotation.y=-a*.08*l;let m=(this.guardian?.2:.14)+Math.sin(this.time*.9)*.03+(n?.32:0)+l*.12;i&&(m=.5),t.torso.rotation.x=m,t.torso.rotation.z=Math.sin(o)*.085*l+Math.sin(this.time*.7)*.03,t.torso.rotation.y=a*.11*l,this.nextTwitch-=e,this.nextTwitch<=0&&(this.nextTwitch=1.2+Math.random()*4.5,this.twitchT=.16+Math.random()*.22),this.twitchT>0&&(this.twitchT-=e);let y=Math.sin(this.time*.63)*.2+Math.sin(o*.5)*.1,g=Math.sin(this.time*.47)*.16+(this.guardian?.06:0);this.twitchT>0&&(y+=Math.sin(this.time*80)*.22,g+=Math.cos(this.time*65)*.2),n&&(y=Math.sin(o)*.14+Math.sin(this.time*23)*.05,g=Math.sin(this.time*11)*.12),i&&(y=Math.sin(this.time*90)*.26,g=Math.cos(this.time*75)*.24),t.head.rotation.y=y,t.head.rotation.z=g,t.head.rotation.x=(n?-.3:-.12)+Math.sin(this.time*1.1)*.05+(i?-.1:0);let d=i?1:n?.92:this.alerted&&this.guardian?.4:0;this.armReach+=(d-this.armReach)*Math.min(1,e*7);let u=this.armReach,_=a*.42*l,x=-.08+Math.sin(this.time*1.3)*.05,P=-1.35-(i?.65:0)-Math.sin(o*2)*.08,A=x+_*(1-u)+P*u,M=x-_*(1-u)+P*u;t.armL.shoulder.rotation.x=A,t.armR.shoulder.rotation.x=M;let S=.14+(i?.55:0)+u*.16+Math.sin(this.time*.8)*.04;t.armL.shoulder.rotation.z=S,t.armR.shoulder.rotation.z=-S;let H=-.16-u*.45+Math.sin(o*.5)*.06-(i?.3:0);t.armL.elbow.rotation.x=H,t.armR.elbow.rotation.x=H+Math.sin(o)*.08*(1-u),t.armL.elbow.rotation.z=.12+(1-u)*.08,t.armR.elbow.rotation.z=-.12-(1-u)*.08;let E=i?-.65:n?-.35+Math.sin(this.time*17)*.16:-.12+Math.sin(this.time*2.1)*.12;for(let L of[t.armL,t.armR]){L.wrist.rotation.x=-.25-u*.35+Math.sin(this.time*1.7)*.08,L.wrist.rotation.z=Math.sin(this.time*1.1+(L===t.armL?0:1.3))*.14;for(let U=0;U<L.fingers.length;U++){let G=L.fingers[U];G.rotation.x=E+Math.sin(this.time*3.1+U*1.7)*.1,G.userData.knuckle.rotation.x=E*.9-.1}L.thumb.rotation.x=E*.6}let b=.05+Math.sin(this.time*1.1)*.025;this.alerted&&this.guardian&&!n&&(b=.24+Math.sin(this.time*3.4)*.06),n&&(b=.38+Math.sin(this.time*9)*.14),this.state==="lunge"&&(b=.62+Math.sin(this.time*22)*.16),i&&(b=.82+Math.sin(this.time*35)*.1),this.jawCur+=(b-this.jawCur)*Math.min(1,e*12),t.jaw.rotation.x=this.jawCur;let B=t.jaw.children[t.jaw.children.length-1];B&&(B.rotation.x=-.15-u*.35+Math.sin(this.time*6)*.1);let D=(this.alerted?1:0)*(this.guardian?1:0)+(n?1:0)+(i?1:0),F=this.dark||0,w=this.guardian?.5:.45;if(this.glowMat){this.glowMat.opacity=Math.min(1,w+D*.35+F*.35+Math.sin(this.time*5)*.05);let L=1+F*.7+D*.35;this.eyeGlow.scale.set(.44*L,.22*L*(1+(i?.4:0)),1)}if(this.eyeMat)if(this.guardian){let L=this.alerted||n?1:.55;this.eyeMat.color.setRGB(1,.16*L,.09*L)}else this.eyeMat.color.setRGB(.86+F*.14,1,.9)}_animate(e){let t=this.speed>.15,n=this.state==="chase"||this.state==="lunge";this.phase+=e*(t?(n?10.5:6.2)*Math.min(1.4,.55+this.speed*.24):1.35),this._applyPose(e)}update(e,t){let n=t.player,i=t.cb,r=n.x,o=n.y,a=n.z;this.dark=t.dark||0;let l=Math.hypot(r-this.x,a-this.z),c=fo(this.world,r,a);if(this.lungeAnim=Math.max(0,this.lungeAnim-e),this.attackCd>0&&(this.attackCd-=e),this.frozen){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.scareT>0){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.guardian){let g=l<25&&fl(this.world,this.x,7.1,this.z,r,o+1.5,a);if(this.lungeCd>0&&(this.lungeCd-=e),this.state==="guard")if(l<9.6&&g)this.alerted||(this.alerted=!0,this.eyeTarget=3,i.onBlocked(this.exit),i.onGrowl(this,!0)),this._face(r-this.x,a-this.z,e,4),l<6.4&&this.lungeCd<=0?(this.state="lunge",this.lungeT=1.25,this.lungeCd=2.6,this.lungeAnim=1,i.onGrowl(this,!1)):l>14&&(this.alerted=!1),this.speed=0;else{let d=this.homeX-this.x,u=this.homeZ-this.z;Math.hypot(d,u)>.15?this._moveToward(this.homeX,this.homeZ,2.6,e):(this.speed=0,this._face(Math.sin(this.homeYaw),Math.cos(this.homeYaw),e,3)),this.alerted&&l>14&&(this.alerted=!1)}else if(this.state==="lunge"){this.lungeT-=e;let d=this._moveToward(r,a,5.4,e);if(d<1.55&&this.attackCd<=0&&!c){let u=(r-this.x)/(d||1),_=(a-this.z)/(d||1);i.onAttack(38,u,_,"guardian",this),this.attackCd=1.5,this.lungeT=.2}(this.lungeT<=0||d<1)&&(this.state="retreat")}else this.state==="retreat"&&this._moveToward(this.homeX,this.homeZ,3.4,e)<.4&&(this.state="guard",this.eyeTarget=this.alerted?3:1);this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}let h=this.y+1.65;this.detectT-=e,this.growlT-=e,this.footT-=e,this.detectT<=0&&(this.detectT=.18,this._los=l<26?fl(this.world,this.x,h,this.z,r,o+1.4,a):!1,this._distP=l);let f=this._distP!==void 0?this._distP:l,p=10.5+(n.sprinting?3.2:0)+(n.exhausted?1.5:0),m=!c&&f<p&&this._los;if(c?(this.state==="chase"||this.state==="lurk")&&(this.state="lurk",this.lostT+=e,this.lostT>5.5&&(this.state="return",this.lostT=0)):this.state==="wander"||this.state==="return"?(m||f<2.4)&&(this.state="chase",this.lostT=0,i.onGrowl(this,!1)):this.state==="chase"&&(m?this.lostT=0:this.lostT+=e,(f>24||this.lostT>4.5)&&(this.state="return",this.returnNode=null,this.lostT=0)),this.state==="wander"||this.state==="return"){let y;if(this.state==="return"&&this.returnNode===null){let g=0,d=1e9;for(let u=0;u<this.world.waypoints.length;u++){let _=this.world.waypoints[u];if(_.z<16&&this.y>2.5)continue;let x=(_.x-this.x)**2+(_.z-this.z)**2;x<d&&(d=x,g=u)}this.returnNode=g,this.targetNode=g}if(this.state==="wander"){if(this.targetNode===void 0||this.targetNode===null){let d=this.world.graph[this.node]||[0];this.targetNode=d[Math.floor(Math.random()*d.length)]}if(y=this.world.waypoints[this.targetNode],this._moveToward(y.x,y.z,1.55,e)<.65){this.prevNode=this.node,this.node=this.targetNode;let d=this.world.graph[this.node]||[0],u=d.filter(x=>x!==this.prevNode),_=u.length?u:d;this.targetNode=_[Math.floor(Math.random()*_.length)]}}else y=this.world.waypoints[this.returnNode],this._moveToward(y.x,y.z,2.4,e)<.8&&(this.node=this.returnNode,this.targetNode=null,this.returnNode=null,this.state="wander")}else if(this.state==="chase"){let y=this._moveToward(r,a,3.85,e);if(l<1.55&&this.attackCd<=0&&!c){let g=(r-this.x)/(l||1),d=(a-this.z)/(l||1);i.onAttack(26,g,d,"roamer",this),this.attackCd=1.6,this.lungeAnim=.6,this.speed=0}}else if(this.state==="lurk"){let y=this.world.safeZone,g=y.doorX+Math.sin(this.phase*.7)*1.6,d=y.doorZ+1.9;this._moveToward(g,d,1.4,e),this.growlT-=.02,this.growlT<=0&&(this.growlT=2.2+Math.random()*2,i.onBang(this))}if(this.stuckT+=e,this.stuckT>1.2){if(Math.hypot(this.x-this.lastX,this.z-this.lastZ)<.25&&this.state!=="lurk")if(this.state==="wander"){let g=this.world.graph[this.node]||[0];this.targetNode=g[Math.floor(Math.random()*g.length)]}else this.state==="return"&&this.returnNode!==null&&(this.returnNode=null);this.lastX=this.x,this.lastZ=this.z,this.stuckT=0}this.growlT<=0&&l<20&&(this.growlT=5+Math.random()*6,i.onGrowl(this,!1)),this.footT<=0&&this.speed>.4&&(this.footT=this.state==="chase"?.32:.52,l<16&&i.onFootstep(this)),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}};var ot=(s,e,t)=>Math.max(e,Math.min(t,s));var Rt=(s,e,t,n)=>s+(e-s)*Math.min(1,n*t),_t=(s,e)=>s+Math.random()*(e-s),he=s=>document.getElementById(s),ny=s=>1-Math.pow(1-ot(s,0,1),3);function jh(s){s=Math.max(0,Math.floor(s));let e=Math.floor(s/60),t=s%60;return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}var iy=3.35,sy=6.7,vl=1.5,ry=20,oy=6.3,Zs=1.65,ay=.36,ly=1.8,xs=100,cy=19,hy=27,vs=100,bl=60,Qh=10,Es=74,Et={BRAKE:5.25,STOP:6.45,CHIME:6.75,DOOR:7.65,UNLOCK:8.15,TIMEOUT:26},Ms=he("gl");Ms.addEventListener("webglcontextlost",s=>{s.preventDefault()});Ms.addEventListener("webglcontextrestored",()=>{try{sn.traverse(s=>{let e=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let t of e)for(let n of["map","emissiveMap"]){let i=t[n];i&&i.image&&typeof i.image.getContext=="function"&&(i.needsUpdate=!0)}})}catch{}});var Kn=new ks({canvas:Ms,antialias:!1,powerPreference:"high-performance",stencil:!1});Kn.setPixelRatio(1);Kn.outputColorSpace=dt;Kn.toneMapping=In;Kn.autoClear=!0;var sn=new cs;sn.background=new We(131844);sn.fog=new Wr(263690,.017);var st=new Ht(Es,window.innerWidth/window.innerHeight,.05,110);st.rotation.order="YXZ";sn.add(st);var Ss=new Qr(16771528,30,28,Math.PI/5.6,.62,1.45);Ss.position.set(.22,-.16,.05);Ss.target.position.set(0,-.1,-6);st.add(Ss);st.add(Ss.target);var wl=new di(16770764,.55,4.5,2);wl.position.set(0,0,.1);st.add(wl);var $s=new lo(Kn),Zh=new oo(Kn),Se=new ao;function Rl(){let s=window.innerWidth,e=window.innerHeight;st.aspect=s/e,st.updateProjectionMatrix(),$s.setSize(s,e)}window.addEventListener("resize",Rl);Rl();var Re="loading",Fn=!1,Le=0,qt=0,El=performance.now()/1e3,le=null,ut=[],Ml=new Set,Al={},Bn=!1,eu=!1,_s=[],Ut={startTime:0,blockedFound:0,vendUses:0,escapeTime:0,escapeExit:0,escapeHp:100,escapeMaxHp:100},Cn={active:!1,monster:null,t:0},xn={active:!1,exit:null,fromX:0,fromY:0,fromZ:0,yaw:0,dirX:0,dirZ:0},v={x:0,y:0,z:-1.5,vx:0,vz:0,vy:0,yaw:Math.PI,pitch:0,onGround:!0,hp:vs,maxHp:vs,stamina:xs,maxStamina:xs,exhausted:!1,buffUntil:0,sprinting:!1,bob:0,bobAmt:0,inSafe:!1,dmgFlash:0,shake:0,lastDamageT:-100,footT:0,yawVel:0,pitchVel:0,prevYaw:Math.PI,prevPitch:0,exhaustFx:0,speedCur:0,wasInSafe:!1,rollZ:0,fallV:0,deadT:0,winT:0,introT:0,introSway:1,deadYaw:0,deadPitch:0},re={mode:"on",nextOutage:24,flickerSeq:[],flickerIdx:0,flickerTimer:0,flickerOn:!0,offT:0,restoreT:0,restoreDur:2.6,factor:{platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},lampRestoreDelay:new Map,blackoutSmoothed:0,restoreTick:0},ht={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:0,power:0,exposure:1},On=0,Lt=0,go=0,Ii=0,Wt={},ys={x:0,y:0},Sl=!1,Tl=!1,$h=.0022;window.addEventListener("keydown",s=>{s.code==="Space"&&s.preventDefault(),Wt[s.code]=!0,s.code==="KeyE"&&Dl()});window.addEventListener("keyup",s=>{Wt[s.code]=!1});window.addEventListener("blur",()=>{for(let s in Wt)Wt[s]=!1});document.addEventListener("pointerlockchange",()=>{Tl=document.pointerLockElement===Ms,!Bn&&Re==="playing"&&qs(!Tl)});document.addEventListener("mousemove",s=>{Tl&&(Re!=="playing"&&Re!=="intro"||(v.yaw-=s.movementX*$h,v.pitch-=s.movementY*$h,v.pitch=ot(v.pitch,-1.45,1.45)))});function Cl(){if(!Bn&&!window.__SE_NOLOCK__)try{Ms.requestPointerLock&&Ms.requestPointerLock()}catch{}}function ln(s,e){_s.push({t:Le+s,fn:e})}var uy=0;function Sn(s,e=3.2,t=""){let n=he("toast-wrap");if(!n)return;let i=document.createElement("div");for(i.className="toast "+t,i.textContent=s,n.appendChild(i),uy++;n.children.length>4;)n.removeChild(n.firstChild);_s.push({t:Le+e,fn:()=>{i.classList.add("out"),setTimeout(()=>i.remove(),500)}})}function tu(s,e){let t=he(s);t&&(t.innerHTML=e.map(([n,i])=>`<div class="row"><span>${n}</span><b>${i}</b></div>`).join(""))}function vo(){Ml=new Set;for(let e of le.exits)e.hasMonster=!1,e.blocked=!1,e.discovered=!1,e.signMat.map=e.texGreen,e.signMat.needsUpdate=!0,e.lampMat.emissive.setHex(13172696),e.lampMat.emissiveIntensity=e.lampBaseEmissive;let s=[1,2,3,4,5];for(let e=s.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}for(let e=0;e<3;e++){Ml.add(s[e]);let t=Al[s[e]];t.hasMonster=!0}}function Eo(){for(let e of ut)sn.remove(e.mesh);ut=[];for(let e of le.exits){if(!e.hasMonster)continue;let t=new gs(sn,le,{kind:"guardian",exit:e});t.exitIndex=e.id,e.guardian=t,ut.push(t)}let s=[1,4,20,25,29];for(let e of s){let t=new gs(sn,le,{kind:"roamer",startNode:e});ut.push(t)}}function Pl(){he("death").classList.remove("on"),he("win").classList.remove("on"),he("pause").classList.remove("on"),he("title").classList.remove("on");let s=he("exit-tracker");if(s){s.innerHTML="";for(let t=1;t<=5;t++){let n=document.createElement("span");n.className="exit-chip",n.id="exit-chip-"+t,n.textContent=t,s.appendChild(n)}}let e=he("letterbox");e&&e.classList.remove("on")}function Ll(s){Se.stopTrainRumble(),Se.stopWind(),v.hp=vs,v.maxHp=vs,v.stamina=xs,v.maxStamina=xs,v.exhausted=!1,v.buffUntil=0,v.sprinting=!1,v.vx=v.vz=v.vy=0,v.onGround=!0,v.dmgFlash=0,v.shake=0,v.lastDamageT=-100,v.exhaustFx=0,v.deadT=0,v.winT=0,v.introT=0,v.introSway=1,v.pitch=0,v.rollZ=0,s||(v.x=0,v.y=0,v.z=-1.5,v.yaw=Math.PI),st.fov=Es,st.updateProjectionMatrix(),_s=[],re.mode="on",re.nextOutage=Le+24,re.flickerSeq=[],re.flickerIdx=0,re.flickerTimer=0,re.flickerOn=!0,re.offT=0,re.restoreT=0,re.factor={platform:1,concourse:1,restroom:1,stair:1,booth:1,train:1,emergency:1},re.blackoutSmoothed=0,On=0,Lt=0,go=0,Ii=0,Cn={active:!1,monster:null,t:0},xn.active=!1,Ut.startTime=0,Ut.blockedFound=0,Ut.vendUses=0;for(let t of le.vending)t.cooldownUntil=0,t.can.visible=!1,t.dispenseAnim=0,t.flap&&(t.flap.rotation.x=0);if(Il=null,le.doorCollider.enabled=!0,le.trainDoor.open=0,le.trainDoor.target=0,le.trainDoor.openAmount=0,le.trainDoor.left.position.x=-.475,le.trainDoor.right.position.x=.475,le.tunnel){le.tunnel.tex.offset.x=0,le.tunnel.mat.color.setScalar(.18);for(let t of le.tunnel.doorMats||[])t.color.setScalar(.18)}le.mirror&&(le.mirror.visible=!0),he("toast-wrap").innerHTML="",iu();let e=he("letterbox");e&&e.classList.remove("on"),he("buff-bar").classList.remove("on"),he("vend-bar").classList.remove("on"),he("safe-badge").classList.remove("on"),he("danger-indicator").classList.remove("on"),he("prompt").classList.remove("on")}function fy(){Re="title",he("loading").classList.remove("on"),he("title").classList.add("on"),he("hud").classList.remove("on"),he("touch-ui").classList.remove("on"),le.mirror&&(le.mirror.visible=!0),$s.resetHistory()}function nu(){Se.unlock(),Se.uiBeep(660,.1),Pl(),Ll(!1),vo(),Eo(),Re="intro",v.introT=0,Ii=1,he("title").classList.remove("on"),he("hud").classList.add("on"),Bn&&he("touch-ui").classList.add("on"),Cl();let s=he("letterbox");s&&s.classList.add("on"),Se.play("train_arrive",{volume:.55}),(window.__SE_DBG__||{}).noAudio||Se.startTrainRumble(),le.trainLight&&(le.trainLight.intensity=5.2),mo("2004.08.17  00:17 \u2014 \uC544\uC624\uBC14\uD589 \uB9C9\uCC28","\uC5B4\uB450\uC6B4 \uD130\uB110\uC744 \uB2EC\uB9AC\uACE0 \uC788\uB2E4. \uAC1D\uCC28\uAC00 \uB35C\uCEF9\uAC70\uB9B0\uB2E4...",2.7),ln(2.9,()=>mo("\xAB\uB2E4\uC74C \uC5ED\uC740 \uC544\uC624\uBC14\uC5ED. \uC544\uC624\uBC14\uC5ED \uC885\uCC29\uC5ED\uC785\uB2C8\uB2E4.\xBB","\uC18D\uB3C4\uAC00 \uC904\uC5B4\uB4E4\uBA70 \uBC14\uAE65 \uBD88\uBE5B\uC774 \uB290\uB824\uC9C4\uB2E4...",2.4)),ln(Et.BRAKE,()=>Se.play("brake",{volume:.6})),ln(Et.STOP,()=>{Se.stopTrainRumble(),Se.play("chime",{volume:.8}),mo("\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5 \u2014 00:17 AM","\uCD5C\uC885 \uC5F4\uCC28\uAC00 \uB9C9 \uB3C4\uCC29\uD588\uB2E4. \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uC788\uB2E4...",1.9)}),ln(Et.DOOR,()=>{le.trainDoor.setOpen(1),le.doorCollider.enabled=!1,Se.play("train_door",{volume:.95}),Lt=.22,s&&s.classList.remove("on"),mo("\uBB38\uC774 \uC5F4\uB838\uB2E4 \u2014 \uC2B9\uAC15\uC7A5\uC73C\uB85C \uB0B4\uB824\uAC00\uB77C","\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C",4.2)})}function mo(s,e,t){let n=he("intro-main"),i=he("intro-sub"),r=he("intro-text");n&&(n.textContent=s,i.textContent=e||"",r.classList.add("on"),ln(t||3,()=>{r.classList.contains("on")&&r.classList.remove("on")}))}function iu(){let s=he("intro-text");s&&s.classList.remove("on")}function dy(){if(Se.unlock(),Pl(),Ll(!1),vo(),Eo(),Re="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,le.doorCollider.enabled=!1,le.trainDoor.open=1,le.trainDoor.target=1,le.trainDoor.openAmount=1,le.trainDoor.left.position.x=-.475-.95,le.trainDoor.right.position.x=.475+.95,Ii=0,le.tunnel){le.tunnel.mat.color.setScalar(.18);for(let s of le.tunnel.doorMats||[])s.color.setScalar(.18)}he("title").classList.remove("on"),he("hud").classList.add("on"),Bn&&he("touch-ui").classList.add("on")}function yo(){if(Se.unlock(),Pl(),Ll(!1),vo(),Eo(),Re="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,le.doorCollider.enabled=!1,le.trainDoor.open=1,le.trainDoor.target=1,le.trainDoor.openAmount=1,le.trainDoor.left.position.x=-.475-.95,le.trainDoor.right.position.x=.475+.95,le.tunnel){le.tunnel.mat.color.setScalar(.18);for(let s of le.tunnel.doorMats||[])s.color.setScalar(.18)}Ii=.8,Ut.startTime=Le,he("hud").classList.add("on"),Bn&&he("touch-ui").classList.add("on"),Cl(),lu("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),Sn("\uB2E4\uC2DC \uB3C4\uC804 \u2014 \uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544\uB77C",4)}function qs(s){if(Re!=="playing"&&Re!=="intro"){Fn=!1;return}Fn=s,he("pause").classList.toggle("on",s)}function su(s,e){if(Re!=="playing"&&Re!=="intro")return;Re="dead",v.deadT=0,he("hud").classList.remove("on"),Lt=.6,v.dmgFlash=1,Se.play("jumpscare",{volume:1}),Se.play("power_down",{volume:.55});try{document.exitPointerLock&&document.exitPointerLock()}catch{}let t=Le-(Ut.startTime||Le);if(tu("stats-death",[["\uC0DD\uC874 \uC2DC\uAC04",jh(t)],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${Ut.blockedFound}\uACF3`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${Ut.vendUses}\uD68C`]]),Cn={active:!1,monster:null,t:0},e&&e.mesh){let n=v.x-e.x,i=v.z-e.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r,l=1.22*(e.guardian?1.16:1);e.x=v.x-o*l,e.z=v.z-a*l,e.y=v.y,e.yaw=Math.atan2(o,a),e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.yaw;let c=e.guardian?.56:.42,h=e.y+(e.guardian?2.2:1.86),f=e.x-o*c,p=e.z-a*c,m=f-v.x,y=p-v.z,g=Math.hypot(m,y)||.3;v.deadYaw=Math.atan2(-m,-y),v.deadPitch=Math.atan2(h-(v.y+Zs),g),e.scare(),Cn={active:!0,monster:e,t:0}}else v.deadYaw=v.yaw,v.deadPitch=v.pitch;he("death").classList.remove("on")}function py(s){v.deadT+=s;let e=Cn;if(e.active&&e.monster){e.t+=s;let o=e.monster,a=ot(e.t/.5,0,1),l=v.x-o.x,c=v.z-o.z,h=Math.hypot(l,c)||1,f=l/h,p=c/h;if(e.t<1.05){o.x+=f*s*.35,o.z+=p*s*.35,o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(f,p);let m=o.guardian?.56:.42,y=o.y+(o.guardian?2.2:1.86),g=o.x+f*m,d=o.z+p*m,u=g-v.x,_=d-v.z,x=Math.hypot(u,_)||.3;v.deadYaw=Math.atan2(-u,-_),v.deadPitch=Math.atan2(y-(v.y+Zs),x),o.yaw=Math.atan2(-u,-_),o.update(s,{player:{x:v.x,y:v.y,z:v.z},cb:{}}),o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(f,p),Lt=Math.max(Lt,.55+.35*Math.sin(e.t*31)),v.dmgFlash=Math.max(v.dmgFlash,e.t<.14?1:.25+.2*Math.sin(e.t*27))}else o.mesh.visible=!1}let t=v.y+Zs-Math.min(1.25,Math.max(0,v.deadT-1)*1.9),n=0,i=0,r=0;if(Cn.active&&Cn.t<1.1){let o=1-Math.max(0,Cn.t-.7)/.4;n=(Math.random()-.5)*.16*o,i=(Math.random()-.5)*.14*o,r=(Math.random()-.5)*.12*o;let a=ot(Cn.t*7,0,1);st.fov=Es-16*a}else st.fov=Es;st.updateProjectionMatrix(),st.position.set(v.x+n,t+i,v.z),st.rotation.set(v.deadPitch,v.deadYaw+(Cn.active&&Cn.t<1.1?(Math.random()-.5)*.08:0),r),v.deadT>1.55&&!he("death").classList.contains("on")&&he("death").classList.add("on")}function ru(s){if(Re!=="playing")return;Re="win",v.winT=0,he("hud").classList.remove("on"),Lt=.25;try{document.exitPointerLock&&document.exitPointerLock()}catch{}let e=Al[s];Ut.escapeTime=Le-(Ut.startTime||Le),Ut.escapeExit=s,Ut.escapeHp=Math.ceil(v.hp),Ut.escapeMaxHp=Math.round(v.maxHp);let t=e.cx+(e.axis==="x"?e.dir*1:0),n=e.cz+(e.axis==="z"?e.dir*1:0);xn={active:!0,exit:e,fromX:t,fromY:5,fromZ:n,yaw:v.yaw,dirX:e.axis==="x"?e.dir:0,dirZ:e.axis==="z"?e.dir:0},Se.play("chime",{volume:.85}),Se.play("metal_creak",{volume:.22,rate:1.45}),Se.startWind(),v.yaw=Math.atan2(-xn.dirX,-xn.dirZ),xn.yaw=v.yaw,v.pitch=.1,tu("stats-win",[["\uD0C8\uCD9C \uC2DC\uAC04",jh(Ut.escapeTime)],["\uD0C8\uCD9C\uD55C \uCD9C\uAD6C",`${s}\uBC88 \uCD9C\uAD6C`],["\uC790\uD310\uAE30 \uC0AC\uC6A9",`${Ut.vendUses}\uD68C`],["\uB0A8\uC740 \uCCB4\uB825",`${Ut.escapeHp} / ${Ut.escapeMaxHp}`],["\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",`${Ut.blockedFound}\uACF3`]]),he("win").classList.remove("on")}function my(s){v.winT+=s;let e=v.winT,t=xn.exit;if(xn.active&&t){let n=ny(ot(e/2.1,0,1)),i=1.55*n,r=Math.min(5,i/7*5),o=xn.fromX+xn.dirX*i,a=xn.fromZ+xn.dirZ*i,l=Math.sin(e*13.5)*.035*(1-.5*n);st.position.set(o,5+Zs+r+l,a),st.rotation.set(.06+.3*n+Math.sin(e*2.2)*.025,xn.yaw,Math.sin(e*7.5)*.018*(1-n)),st.fov=Es+9*n,st.updateProjectionMatrix(),e<2.1&&Math.floor((e-s)/.3)!==Math.floor(e/.3)&&Se.play("footsteps",{volume:.42,rate:_t(.88,1.04)}),e>1.3&&Math.floor((e-s)*3.5)!==Math.floor(e*3.5)&&Se.play("chime",{volume:.14,rate:1.5})}e>2.35&&!he("win").classList.contains("on")&&he("win").classList.add("on")}function ou(){if(re.mode!=="on")return;re.mode="flicker";let s=[],e=0,t=0;for(;e<1.5&&t++<30;){let n=_t(.035,.13)+(s.length>4?.02:.05),i=_t(.045,.16)+(s.length>8?.08:0);s.push({on:!0,d:n},{on:!1,d:i}),e+=n+i}re.flickerSeq=s,re.flickerIdx=0,re.flickerTimer=s[0].d,re.flickerOn=!0,Se.play("flicker_on",{volume:.55}),Se.play("flicker",{volume:.8}),Sn("\uD615\uAD11\uB4F1\uC774 \uAE5C\uBE61\uC778\uB2E4...",1.6,"warn")}function Jh(s){let e=re.factor;if(Re==="playing"||Re==="intro"){if(re.mode==="on")Re==="playing"&&Le>re.nextOutage&&ou();else if(re.mode==="flicker"){if(re.flickerTimer-=s,re.flickerTimer<=0)if(re.flickerIdx++,re.flickerIdx>=re.flickerSeq.length)re.mode="off",re.offT=_t(8.5,13.5),re.flickerOn=!1,Se.play("power_cut",{volume:1}),Se.play("power_down",{volume:.65}),Lt=.4,Sn("\uC815\uC804 \u2014 \uC190\uC804\uB4F1\uC73C\uB85C \uBC84\uD168\uB77C!",3.2,"danger");else{let i=re.flickerSeq[re.flickerIdx];re.flickerOn=i.on,re.flickerTimer=i.d,i.on?Se.play("switch_click",{volume:_t(.32,.52),rate:_t(.86,1.15)}):Se.play("flicker",{volume:_t(.42,.78),rate:_t(.9,1.3)}),Lt=Math.max(Lt,.08)}}else if(re.mode==="off"){if(re.offT-=s,re.offT<=0){re.mode="restore",re.restoreT=0,re.restoreDur=2.7,re.restoreTick=0,re.lampRestoreDelay=new Map;for(let i of le.lamps)re.lampRestoreDelay.set(i,_t(0,1.9));Se.play("flicker_on",{volume:.7})}}else if(re.mode==="restore"){if(re.restoreT+=s,re.restoreTick-=s,re.restoreTick<=0){re.restoreTick=.16;let i=0;for(let r of le.lamps){let o=re.lampRestoreDelay.get(r)??.5;re.restoreT>=o&&re.restoreT<o+.18&&i++}i>0&&Math.random()<.8&&Se.play("switch_click",{volume:.28,rate:_t(.9,1.1)})}re.restoreT>re.restoreDur&&(re.mode="on",re.nextOutage=Le+_t(20,36),Sn("\uC804\uB825 \uBCF5\uAD6C",1.8))}}if(re.mode==="off")e.platform=e.concourse=e.restroom=e.stair=e.booth=0;else if(re.mode==="flicker"){let i=re.flickerOn?1:.012;e.platform=e.concourse=e.restroom=e.stair=e.booth=i}else re.mode==="restore"?e.platform=e.concourse=e.restroom=e.stair=e.booth=0:e.platform=e.concourse=e.restroom=e.stair=e.booth=1;e.train=1,e.emergency=1;for(let i of le.lamps){let r;if(i.group==="emergency")r=re.mode==="flicker"?re.flickerOn?1:.35:1;else if(i.group==="train")r=1;else if(re.mode==="restore"){let o=re.lampRestoreDelay.get(i)??.5;re.restoreT<o?r=0:r=Math.sin(Le*83+o*31)>.15||re.restoreT>o+.55?1:.08}else re.mode==="flicker"?(r=re.flickerOn?1:.012,r>.5&&Math.random()<.05&&(r*=.35),re.flickerOn&&Math.sin(Le*47+i.name.length*2.3)<-.86&&(r=.25)):r=e[i.group]??1;i.localFlicker>0?(i.localFlicker-=s,Math.random()>.55&&(r*=.15)):re.mode==="on"&&i.flickerProne&&Math.random()<s*.32&&(i.localFlicker=_t(.15,.5),Se.play3d("switch_click",{x:0,y:0,z:0},{volume:.16,range:18})),i.light&&(i.light.intensity=i.baseIntensity*r),i.mat.emissiveIntensity=Math.max(.03,i.baseEmissive*r)}for(let i of le.exits)i.blocked?(i.lampMat.emissive.setHex(16726560),i.lampMat.emissiveIntensity=1.6+(re.mode==="off"?-.4:0),i.portalMat&&i.portalMat.color.setHex(8003864)):(i.lampMat.emissiveIntensity=i.lampBaseEmissive*Math.max(.08,e.concourse),i.portalMat&&i.portalMat.color.setHex(13623538));let t=re.mode==="off"?1:re.mode==="flicker"?.55:re.mode==="restore"?Math.max(0,.6-re.restoreT*.35):0;re.blackoutSmoothed=Rt(re.blackoutSmoothed,t,8,s);let n=re.blackoutSmoothed;for(let i of le.emergencyLights||[]){let r=.3+n*1;re.mode==="flicker"&&(r*=re.flickerOn?1:.45),i.light.intensity=i.base*r}Ss.intensity=30+n*20,wl.intensity=.6+n*.3}function gy(s){if(Re!=="intro")return;let e=v.introT,t;if(e<Et.BRAKE)t=27;else if(e<Et.STOP){let r=1-(e-Et.BRAKE)/(Et.STOP-Et.BRAKE);t=27*r*r}else t=0;let n=le.tunnel,i=window.__SE_DBG__||{};if(i.noAudio||Se.setTrainSpeed(t/27),n&&!i.noScroll&&(n.tex.offset.x=(n.tex.offset.x+t*s*.052)%1),n&&!i.noColor){let r=e<Et.STOP?.72+.28*Math.min(1,t/27):.17;n.bright=Rt(n.bright===void 0?r:n.bright,r,4,s),n.mat.color.setScalar(n.bright);for(let o of n.doorMats||[])o.color.setScalar(n.bright)}if(!i.noLamp)for(let r of le.lamps){if(r.group!=="train")continue;let o=1;e<Et.STOP?(o=.78+.22*Math.sin(Le*31)*Math.sin(Le*7.3),Math.random()<s*2.4&&(o=.18),e>Et.BRAKE+.3&&e<Et.STOP&&(o*=Math.random()>.45?1:.28)):e<Et.DOOR+.8&&(o=.9+.1*Math.sin(Le*9)),r.mat.emissiveIntensity=r.baseEmissive*Math.max(.1,o),le.trainLight&&(le.trainLight.intensity=(Re==="intro"?5:4.2)*(.6+.4*o))}}var Js=null,Il=null;function yy(s){let e=re.mode==="off"||re.mode==="flicker"&&!re.flickerOn||re.mode==="restore"&&re.restoreT<1;for(let a of le.vending){let l=Le<v.buffUntil;if(a.showcaseLight&&(a.showcaseLight.intensity=(e?.9:2.3)+Math.sin(Le*2.1+a.x)*.16+(l?.35*Math.sin(Le*7):0)),a.lightPanelMat&&a.lightPanelMat.color.setScalar(e?.28:.66),a.topMat&&(a.topMat.emissiveIntensity=(e?.9:2)+(l?.4*Math.sin(Le*9):0)),a.glowMat&&(a.glowMat.opacity=(e?.26:.4)+(l?.14*Math.sin(Le*7):0)+Math.sin(Le*2.3+a.x)*.04),a.frontMat&&(a.frontMat.emissiveIntensity=e?.05:.16),a.dispenseAnim>0){a.dispenseAnim=Math.max(0,a.dispenseAnim-s);let c=2.7-a.dispenseAnim;if(c>=.38)if(a.can.visible=!0,c<.8){let h=(c-.38)/.42;a.can.position.set(0,.8-.52*h*h,.4),a.can.rotation.set(h*.25,0,Math.sin(c*42)*.07)}else if(c<1.08){let h=(c-.8)/.28;a.can.position.set(0,.285+Math.sin(h*Math.PI)*.048,.425),a.can.rotation.set(.15*Math.sin(h*Math.PI)*(1-h),0,.2*(1-h))}else a.can.position.set(0,.285,.435),a.can.rotation.set(0,0,.16);if(a.flap){let h=ot(1-Math.abs(c-.62)/.36,0,1);a.flap.rotation.x=h*1.15}a.dispenseAnim<=0&&(a.can.visible=!1,a.flap&&(a.flap.rotation.x=0))}else a.flap&&a.flap.rotation.x!==0&&(a.flap.rotation.x=0)}if(Js=null,Re!=="playing"||!v.onGround){he("prompt").classList.remove("on");let a=he("btn-use");a&&a.classList.remove("ready"),Kh();return}let t=-Math.sin(v.yaw),n=-Math.cos(v.yaw),i=null,r=2.7;for(let a of le.vending){if(Math.abs(v.y-a.y)>1.2)continue;let l=a.frontX-v.x,c=a.frontZ-v.z,h=Math.hypot(l,c);h<r&&(l/(h||1)*t+c/(h||1)*n>.2||h<1.15)&&(i=a,r=h)}Js=i;let o=he("prompt");if(i){let a=i.cooldownUntil-Le;o.classList.add("on"),a>0?(o.innerHTML=`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804 \uC911 \xB7 <b>${Math.ceil(a)}\uCD08</b><span class="cdwrap"><i style="width:${ot(a/bl*100,0,100)}%"></i></span>`,o.classList.remove("ready")):(o.innerHTML=`<kbd>E</kbd> \uC790\uD310\uAE30\uC5D0\uC11C \uC74C\uB8CC \uBF51\uAE30 <span class="hint">${i.variant==="red"?"\u3064\u3081\u305F\u301C\u3044":"DRINK"} \xB7 \xA5130</span>`,o.classList.add("ready"));let l=he("btn-use");l&&l.classList.toggle("ready",a<=0)}else{o.classList.remove("on");let a=he("btn-use");a&&a.classList.remove("ready")}Kh()}function Kh(){let s=he("vend-bar");if(!s)return;let e=Js||Il,t=e?e.cooldownUntil-Le:0;t>0?(s.classList.add("on"),he("vend-fill").style.width=ot(t/bl*100,0,100)+"%",he("vend-text").textContent=`${Math.ceil(t)}s`):s.classList.remove("on")}function Dl(){if(Re!=="playing"||Fn||!Js)return;let s=Js;if(Le<s.cooldownUntil){Se.uiBeep(180,.14,.18),Sn(`\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804\uAE4C\uC9C0 ${Math.ceil(s.cooldownUntil-Le)}\uCD08 \uB0A8\uC74C`,1.4);return}s.cooldownUntil=Le+bl,Il=s,Ut.vendUses++;let e={x:s.frontX,y:s.y+1.2,z:s.frontZ};Se.play3d("vend_coin",e,{volume:.95,range:14}),Se.uiBeep(980,.07,.12),ln(.32,()=>Se.play3d("vend_coins",e,{volume:.5,range:14,rate:1.2})),ln(.58,()=>Se.play3d("switch_click",e,{volume:.5,range:10,rate:.8})),ln(.72,()=>{Se.play3d("vending_drop",e,{volume:1,range:18}),Lt=Math.max(Lt,.1)}),ln(1.02,()=>Se.play3d("thud_low",e,{volume:.78,range:12})),s.can.visible=!0,s.can.position.set(0,.8,.375),s.can.rotation.set(0,0,0),s.dispenseAnim=2.7,v.buffUntil=Le+Qh,v.maxHp=vs*vl,v.maxStamina=xs*vl,v.hp=Math.min(v.maxHp,v.hp+32),v.stamina=v.maxStamina,v.exhausted=!1,v.exhaustFx=0,Sn("\uC5D0\uB108\uC9C0 \uB4DC\uB9C1\uD06C \uD68D\uB4DD \u2014 10\uCD08\uAC04 \uCCB4\uB825\xB7\uC2A4\uD504\uB9B0\uD2B8\xB7\uD68C\uBCF5 \xD71.5",3.2,"buff"),Se.uiBeep(1320,.16,.14),ln(.12,()=>Se.uiBeep(1760,.2,.14))}function _y(s,e,t,n,i){if(Re!=="playing"||eu)return;v.hp-=s,v.lastDamageT=Le,v.dmgFlash=1,v.shake=1,Lt=Math.max(Lt,.36),v.exhaustFx=Math.max(v.exhaustFx,.7);let r=n==="guardian"?9.5:6.2;v.vx=e*r,v.vz=t*r,v.onGround&&(v.vy=2.4,v.onGround=!1),Se.play(n==="guardian"?"gate_hit":"thud_low",{volume:1}),Se.play("thud_low",{volume:.85}),v.hp<=0&&(v.hp=0,su(n,i))}function xy(s,e,t,n,i){_y(s,e,t,n,i),Re==="playing"&&(n==="guardian"?Sn(`${i.exit.id}\uBC88 \uCD9C\uAD6C\uB294 \uAD34\uBB3C\uC774 \uB9C9\uACE0 \uC788\uB2E4!`,2.6,"danger"):Sn("\uAD34\uBB3C\uC758 \uACF5\uACA9\uC744 \uBC1B\uC558\uB2E4!",2.2,"danger"))}function au(s){if(s.blocked)return;s.blocked=!0,s.discovered=!0,s.signMat.map=s.texRed,s.signMat.needsUpdate=!0,s.lampMat.emissive.setHex(16726560),s.lampMat.emissiveIntensity=1.8;let e=he("exit-chip-"+s.id);e&&(e.classList.add("blocked"),e.textContent=s.id+"\u2715"),Ut.blockedFound++,Lt=Math.max(Lt,.3),Sn(`${s.id}\uBC88 \uCD9C\uAD6C \uBD09\uC1C4 \u2014 \uAD34\uBB3C\uC774 \uCD9C\uAD6C\uB97C \uB9C9\uACE0 \uC788\uB2E4!`,3.4,"danger")}function vy(s,e){if(Re!=="playing")return;let t=Math.hypot(s.x-v.x,s.z-v.z);if(e)Se.play3d("monster_growl_long",{x:s.x,y:s.y+1.6,z:s.z},{volume:1,range:26});else{let n=["monster_growl","monster_growl2","monster_growl3"][Math.floor(Math.random()*3)];Se.play3d(n,{x:s.x,y:s.y+1.6,z:s.z},{volume:.85,range:22,rate:_t(.85,1.1)})}t<9&&(Lt=Math.max(Lt,e?.3:.14))}function Ey(s){Se.play3d("thud_low",{x:s.x,y:s.y,z:s.z},{volume:s.guardian?1:.8,range:15,rate:_t(.75,1)})}function My(s){Se.play3d("door_bang",{x:s.x,y:s.y+1,z:s.z},{volume:.8,range:18,rate:_t(.8,1.1)}),v.shake=Math.max(v.shake,.25)}var gl=8,yl=4;function Sy(s){if(Re==="playing"){if(gl-=s,gl<=0){gl=_t(7,15);let e=["creak","knock","bang","dada"][Math.floor(Math.random()*4)],t=Math.random()*Math.PI*2,n=_t(8,20),i=v.x+Math.cos(t)*n,r=v.z+Math.sin(t)*n,o=r<8?0:r<16?Hn(le,ot(i,-27,-20),12):5,a={x:i,y:o+1.2,z:r};if(e==="creak"){let l=["metal_creak","metal_creak2","metal_scrape"][Math.floor(Math.random()*3)];Se.play3d(l,a,{volume:.95,range:28,rate:_t(.8,1.15)})}else if(e==="knock"){for(let l=0;l<3;l++)ln(l*.26,()=>Se.play3d("thud_knock",a,{volume:1,range:30,rate:_t(.75,.95)}));ln(.02,()=>Se.play3d("pipe_thud",a,{volume:.55,range:26,rate:_t(.7,.9)}))}else if(e==="bang"){let l=["metal_bang","door_bang","bang_echo","gate_hit"][Math.floor(Math.random()*4)];for(let c=0;c<2;c++)ln(c*.34,()=>Se.play3d(l,a,{volume:1,range:30,rate:_t(.8,1.05)}))}else{let l=["flicker","flicker_on"][Math.floor(Math.random()*2)];Se.play3d(l,a,{volume:.9,range:24,rate:_t(.9,1.3)}),ln(.3,()=>Se.play3d("fluorescent_hum",a,{volume:.4,range:20}));for(let c of le.lamps)c.group==="train"||c.group==="emergency"||Math.hypot(c.light?c.light.position.x-v.x:999,c.light?c.light.position.z-v.z:999)<12&&Math.random()<.6&&(c.localFlicker=_t(.4,1.1))}}if(yl-=s,yl<=0){yl=_t(2.5,5.5);let e=null,t=11;for(let n of ut){let i=Math.hypot(n.x-v.x,n.z-v.z);i<t&&(t=i,e=n)}e&&Se.play3d("monster_breath",{x:e.x,y:e.y+1.5,z:e.z},{volume:.8,range:13})}}}var _l=!1;function Ty(){return Re==="playing"||Re==="intro"&&v.introT>Et.UNLOCK}function by(s){let e=Ty()&&!Fn,t=0,n=0;e&&(t=(Wt.KeyW||Wt.ArrowUp?1:0)-(Wt.KeyS||Wt.ArrowDown?1:0),n=(Wt.KeyD||Wt.ArrowRight?1:0)-(Wt.KeyA||Wt.ArrowLeft?1:0),Bn&&(t+=-ys.y,n+=ys.x));let i=Math.hypot(t,n);i>1&&(t/=i,n/=i);let r=e&&(Wt.ShiftLeft||Wt.ShiftRight||Sl)&&i>.15,o=Le<v.buffUntil,a=o?vl:1;v.maxStamina=xs*a,v.maxHp=vs*a,v.hp>v.maxHp&&(v.hp=v.maxHp),v.exhausted&&v.stamina>=v.maxStamina-.01&&(v.exhausted=!1,Sn("\uC228\uC744 \uB3CC\uB838\uB2E4 \u2014 \uB2E4\uC2DC \uB2EC\uB9B4 \uC218 \uC788\uB2E4",1.6)),v.sprinting=r&&!v.exhausted&&v.stamina>0,v.sprinting?(v.stamina-=cy*s,v.stamina<=0&&(v.stamina=0,v.exhausted=!0,v.sprinting=!1,v.exhaustFx=1,Lt=Math.max(Lt,.55),Se.play("breath_panic",{volume:.9}),Sn("\uD0C8\uC9C4 \u2014 \uC644\uC804\uD788 \uD68C\uBCF5\uB420 \uB54C\uAE4C\uC9C0 \uB2EC\uB9B4 \uC218 \uC5C6\uB2E4",2.6,"danger"))):v.stamina=Math.min(v.maxStamina,v.stamina+hy*a*s),v.stamina=ot(v.stamina,0,v.maxStamina),v.hp<v.maxHp&&(v.inSafe?v.hp=Math.min(v.maxHp,v.hp+9*a*s):Le-v.lastDamageT>8&&Re==="playing"&&(v.hp=Math.min(v.maxHp,v.hp+1.1*a*s)));let l=v.sprinting?sy*a:iy*(o?1.15:1),c=-Math.sin(v.yaw),h=-Math.cos(v.yaw),f=Math.cos(v.yaw),p=-Math.sin(v.yaw),m=c*t+f*n,y=h*t+p*n,g=Math.hypot(m,y);g>1e-4?(m/=g,y/=g):(m=0,y=0);let d=v.onGround?13:3.5;v.vx=Rt(v.vx,m*l,d,s),v.vz=Rt(v.vz,y*l,d,s),g<.01&&v.onGround&&(v.vx=Rt(v.vx,0,6,s),v.vz=Rt(v.vz,0,6,s)),e&&v.onGround&&(Wt.Space||Wt.KeyJ)&&(v.vy=oy,v.onGround=!1,Se.play("jump",{volume:.5,rate:_t(.95,1.08)}),Wt.Space=!1);let u=Hn(le,v.x,v.z);if(v.onGround){let L=Hn(le,v.x,v.z);Math.abs(L-v.y)<1.2&&(v.y=L)}else if(v.vy-=ry*s,v.y+=v.vy*s,v.y<=u){let L=Math.abs(v.vy);v.y=u,v.vy=0,v.onGround=!0,Se.play("land",{volume:ot(L/9,.25,.8)}),L>5&&(Se.play("thud_low",{volume:.35}),v.shake=Math.max(v.shake,.2))}let _={x:v.x,z:v.z};po(le,_,v.vx*s,v.vz*s,ay,ly,v.y),v.x=ot(_.x,-37.5,37.5),v.z=ot(_.z,-2.85,53.5),v.onGround&&(v.y=Hn(le,v.x,v.z));let x=Math.hypot(v.vx,v.vz);v.speedCur=x;let P=x>.6&&v.onGround;if(v.bobAmt=Rt(v.bobAmt,P?1:0,8,s),P){if(v.bob+=s*(v.sprinting?11.5:7.6)*ot(x/3.3,.5,1.6),v.footT-=s,v.footT<=0){v.footT=v.sprinting?.305:.5,_l=!_l;let L=v.z<.05,U=(v.sprinting?.62:.4)*(L?.7:1);Se.play(_l?"footsteps":"footsteps_alt",{volume:U,rate:_t(.86,1.15)*(v.sprinting?1.06:1)})}}else v.footT=0;let A=v.inSafe;if(v.inSafe=fo(le,v.x,v.z)&&v.onGround&&v.y>4.5,v.inSafe&&!A){Se.uiBeep(760,.1,.12);let L=he("safe-badge");L&&L.classList.add("on")}else if(!v.inSafe&&A){let L=he("safe-badge");L&&L.classList.remove("on")}Re==="intro"&&(v.introT+=s,v.introT<Et.UNLOCK&&((window.__SE_DBG__||{}).noLock||(v.yaw=Rt(v.yaw,Math.PI,2.2,s),v.pitch=Rt(v.pitch,.02,2.2,s))),v.introT>Et.UNLOCK&&(v.z>1.6||v.introT>Et.TIMEOUT)&&(Re="playing",Ut.startTime=Le,iu(),v.z<=1.6&&(v.z=2.2,v.x=0,v.y=0),lu("\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C"),Sn("\uCD9C\uAD6C\uB294 1~5\uBC88 \xB7 \uAD34\uBB3C\uC774 \uC788\uB294 \uCD9C\uAD6C\uB294 \uB9C9\uD600 \uC788\uB2E4 \xB7 \uC790\uD310\uAE30(E)\uB85C \uB2A5\uB825 \uAC15\uD654",4.6)));let M=wy(v.yaw-v.prevYaw),S=v.pitch-v.prevPitch;v.yawVel=Rt(v.yawVel,M/Math.max(s,.001),12,s),v.pitchVel=Rt(v.pitchVel,S/Math.max(s,.001),12,s),v.prevYaw=v.yaw,v.prevPitch=v.pitch;let H=Math.sin(v.bob*2)*.032*v.bobAmt,E=Math.cos(v.bob)*.022*v.bobAmt,b=v.x+f*E,B=v.z+p*E,D=v.y+Zs+H,F=-n*.012-(v.sprinting?Math.sin(v.bob)*.004:0);if(Re==="intro"&&!(window.__SE_DBG__||{}).noRattle){let L=v.introT,U=L<Et.STOP?1-Math.pow(ot((L-Et.BRAKE)/(Et.STOP-Et.BRAKE),0,1),1.7):0,G=L>=Et.STOP?Math.max(0,1-(L-Et.STOP)/1.3):0;b+=Math.sin(Le*41)*.01*U+(Math.random()-.5)*.007*U+Math.sin(Le*2.1)*.014*G,D+=Math.sin(Le*33.5)*.015*U+Math.sin(Le*2.8)*.02*G,F+=Math.sin(Le*19.3)*.011*U+Math.sin(Le*3.3)*.006*G}if(Re==="playing"&&On>.12){let L=On;b+=Math.sin(Le*23.7)*.007*L+(Math.random()-.5)*.004*L,D+=Math.sin(Le*19.3)*.006*L,F+=Math.sin(Le*14.1)*.005*L}if(v.shake>0){v.shake=Math.max(0,v.shake-s*2.8);let L=v.shake*v.shake;b+=(Math.random()-.5)*.13*L,D+=(Math.random()-.5)*.11*L,F+=(Math.random()-.5)*.055*L}st.position.set(b,D,B),st.rotation.set(v.pitch,v.yaw,F);let w=Es+(v.sprinting?3.5:0);if(Math.abs(st.fov-w)>.05&&(st.fov=Rt(st.fov,w,6,s),st.updateProjectionMatrix()),Ss.target.position.set(Math.sin(v.bob)*.08,-.1+Math.sin(Le*1.3)*.03,-6),le.proxy){let L=le.proxy;L.group.position.set(v.x,v.y,v.z),L.group.rotation.y=v.yaw+Math.PI,L.armL.rotation.x=Math.sin(v.bob)*.35*v.bobAmt,L.armR.rotation.x=-Math.sin(v.bob)*.12*v.bobAmt,L.head.rotation.x=v.pitch*.6,L.torso.rotation.x=v.sprinting?.12:.03+Math.sin(v.bob*2)*.02*v.bobAmt,L.group.visible=!v.inSafe}}function wy(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function Ry(s){let e=le.trainDoor;if(e.open<e.target){e.open=Math.min(e.target,e.open+s/2.2);let t=e.open<.5?2*e.open*e.open:1-Math.pow(-2*e.open+2,2)/2;e.left.position.x=-.475-t*.95,e.right.position.x=.475+t*.95}}function Ay(s){if(Re==="playing")for(let e of le.exits){let t=e.trigger;if(v.x>t.minX&&v.x<t.maxX&&v.z>t.minZ&&v.z<t.maxZ&&v.y>4)if(e.hasMonster){let n=e.guardian;n&&n.lungeCd<=0&&n.attackCd<=.5&&(n.alerted=!0,au(e),n.state!=="lunge"&&(n.state="lunge",n.lungeT=1.2,n.lungeCd=2.4,n.lungeAnim=1))}else ru(e.id)}}function Cy(s){if(Re!=="playing"&&!(Re==="intro"&&v.introT>Et.UNLOCK)||Fn)return;let e={player:{x:v.x,y:v.y,z:v.z,sprinting:v.sprinting,exhausted:v.exhausted},dark:re.blackoutSmoothed,cb:{onAttack:xy,onBlocked:au,onGrowl:vy,onFootstep:Ey,onBang:My}};for(let t of ut)t.update(s,e)}function Py(){let s=999;for(let e of ut){let t=Math.hypot(e.x-v.x,e.z-v.z);t<s&&(s=t)}return s}var Ys=null,_o=null,xo=null;function Ly(){Ys=Se.makeLoop("ambience_station",{volume:.3}),_o=Se.makeLoop("heartbeat",{volume:0}),xo=Se.makeLoop("breath_panic",{volume:0}),Ys.start(),_o.start(),xo.start()}function Iy(s){let e=Py(),t=ot(1-(e-1.8)/11.5,0,1);v.inSafe&&(t*=.12),Re==="title"&&(t=0),ut.some(l=>!l.guardian&&l.state==="chase"&&!v.inSafe)&&(t=Math.max(t,.75)),On=Rt(On,t,3.5,s);let i=v.exhausted?1:ot((1-v.stamina/v.maxStamina)*.7,0,.55);ht.exhaust=Rt(ht.exhaust,i,5,s);let r=ot(1-v.hp/(v.maxHp*.45),0,1),o=Re==="playing"?ot(Math.max(On*1,v.exhausted?.85:0,r*.65),0,1):0;_o.setVolume(o),_o.setRate(.85+On*.75+(v.exhausted?.35:0));let a=Re==="playing"?v.exhausted?1:v.stamina<v.maxStamina*.4?.42:On>.6?.35:0:0;xo.setVolume(a),xo.setRate(.95+(v.exhausted?.2:0)),Ys&&(Ys.setVolume(re.mode==="off"?.5:.3),Ys.setRate(re.mode==="off"?.86:1))}var Dy="\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C";function lu(s){Dy=s;let e=he("objective");e&&(e.textContent=s)}var xl=0;function Uy(s){if(xl+=s,xl<.05)return;xl=0;let e=17*60+Math.floor(Re==="title"?0:Le%3600),t=String(Math.floor(e/3600)%24).padStart(2,"0"),n=String(Math.floor(e/60)%60).padStart(2,"0"),i=String(e%60).padStart(2,"0"),r=he("rec-time");r&&(r.textContent=`2004.08.17  ${t}:${n}:${i}`);let o=ot(v.hp/v.maxHp*100,0,100),a=ot(v.stamina/v.maxStamina*100,0,100),l=he("hp-fill");l&&(l.style.width=o+"%");let c=he("hp-text");c&&(c.textContent=`${Math.ceil(v.hp)} / ${Math.round(v.maxHp)}`);let h=he("st-fill");h&&(h.style.width=a+"%",h.classList.toggle("low",v.exhausted||a<25),h.classList.toggle("buff",Le<v.buffUntil));let f=he("st-text");f&&(f.textContent=v.exhausted?"\uD0C8\uC9C4 \u2014 \uD68C\uBCF5 \uC911":v.sprinting?"\uC2A4\uD504\uB9B0\uD2B8":`${Math.round(v.stamina)} / ${Math.round(v.maxStamina)}`);let p=he("stamina-box");p&&p.classList.toggle("exhausted",v.exhausted);let m=he("buff-bar");if(m){let d=v.buffUntil-Le;d>0?(m.classList.add("on"),he("buff-fill").style.width=ot(d/Qh*100,0,100)+"%",he("buff-text").textContent=`${d.toFixed(1)}s`):m.classList.remove("on")}let y=he("danger-indicator");if(y){let d=ut.some(u=>!u.guardian&&u.state==="chase"&&!v.inSafe);y.classList.toggle("on",(On>.5||d)&&Re==="playing"),y.textContent=d?"\u25B2 \uAD34\uBB3C\uC774 \uB2F9\uC2E0\uC744 \uCAD3\uACE0 \uC788\uB2E4!":"\u25B2 \uAD34\uBB3C\uC774 \uAC00\uAE5D\uB2E4 \u2014 \uC11C\uB458\uB7EC\uB77C"}if(Re==="playing"){let d=0,u=999;for(let _ of le.exits){let x=Math.hypot(_.cx-v.x,_.cz-v.z);x<u&&(u=x,d=_.id)}for(let _=1;_<=5;_++){let x=he("exit-chip-"+_);x&&x.classList.toggle("near",_===d&&u<9&&!x.classList.contains("blocked"))}}let g=he("crosshair");g&&g.classList.toggle("on",Re==="playing")}function Ny(s){let e=Le<v.buffUntil,t=ht.exhaust,i=(v.exhausted?1:ot(v.exhaustFx,0,1))*(.0062+.0026*Math.sin(Le*9.5))+(v.exhaustFx>0?v.exhaustFx*.0045:0);ht.chroma=Rt(ht.chroma,Math.max(i,0),10,s),v.exhaustFx=Math.max(0,v.exhaustFx-s*.9);let r=Math.hypot(v.yawVel,v.pitchVel),o=ot(-v.yawVel*.0075,-.05,.05),a=ot(v.pitchVel*.0075,-.04,.04);ht.blurX=Rt(ht.blurX,o,14,s),ht.blurY=Rt(ht.blurY,a,14,s);let l=v.speedCur||0,c=ot(v.sprinting?(l-2)*.005:Math.max(0,(l-1.5)*.003),0,.032);ht.radial=Rt(ht.radial,Math.max(0,c),10,s);let h=ot(r*.05+(v.sprinting?.12:Math.max(0,l-2)*.028),0,.46);ht.trail=Rt(ht.trail,h,h>ht.trail?18:7,s),Lt=Math.max(0,Lt-s*1.8);let f=0;for(let y of ut)if(!y.guardian&&y.state==="chase"&&!v.inSafe){let g=Math.hypot(y.x-v.x,y.z-v.z);g<7&&(f=Math.max(f,(1-g/7)*.16))}ht.glitch=ot(Lt+f+(re.mode==="flicker"?.1*Math.random():0),0,1),v.dmgFlash=Math.max(0,v.dmgFlash-s*3.6),ht.flash=Rt(ht.flash,v.dmgFlash,20,s),ht.buff=Rt(ht.buff,e?.75:0,6,s),ht.danger=On,ht.power=re.blackoutSmoothed,ht.time=Le;let p=0,m=0;Re==="title"?p=0:Re==="intro"?p=(window.__SE_DBG__||{}).noBlack?0:v.introT<1?1-v.introT/1:0:Re==="dead"?p=ot((v.deadT-1.15)*1.1,0,.82):Re==="win"&&(m=ot((v.winT-.95)/1,0,1)),Ii=Rt(Ii,p,Re==="dead"?9:10,s),go=Rt(go,m,5,s),ht.black=Ii,ht.white=go,ht.exposure=1.05+ht.power*.05}function Hy(){Bn=("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.matchMedia("(pointer: coarse)").matches,window.addEventListener("touchstart",()=>{!Bn&&Re!=="loading"&&(Bn=!0,he("touch-ui").classList.add("on"))},{once:!0,passive:!0});let s=he("joy-zone"),e=he("joy-knob"),t=he("joy-base"),n=null,i=0,r=0,o=y=>{let g=y.changedTouches?y.changedTouches[0]:y;n=g.identifier!==void 0?g.identifier:"mouse";let d=t.getBoundingClientRect();i=d.left+d.width/2,r=d.top+d.height/2,a(y)},a=y=>{if(n===null)return;let g=null;if(y.changedTouches)for(let P of y.changedTouches)P.identifier===n&&(g=P);else g=y;if(!g)return;let d=g.clientX-i,u=g.clientY-r,_=46,x=Math.hypot(d,u);x>_&&(d=d/x*_,u=u/x*_),ys.x=d/_,ys.y=u/_,e.style.transform=`translate(${d}px, ${u}px)`,y.preventDefault&&y.preventDefault()},l=y=>{if(y.changedTouches){let g=!1;for(let d of y.changedTouches)d.identifier===n&&(g=!0);if(!g)return}n=null,ys.x=0,ys.y=0,e.style.transform="translate(0px,0px)"};s.addEventListener("touchstart",o,{passive:!1}),s.addEventListener("touchmove",a,{passive:!1}),s.addEventListener("touchend",l),s.addEventListener("touchcancel",l);let c=he("look-zone"),h=null,f=0,p=0;c.addEventListener("touchstart",y=>{let g=y.changedTouches[0];h=g.identifier,f=g.clientX,p=g.clientY},{passive:!0}),c.addEventListener("touchmove",y=>{let g=null;for(let _ of y.changedTouches)_.identifier===h&&(g=_);if(!g)return;let d=g.clientX-f,u=g.clientY-p;f=g.clientX,p=g.clientY,(Re==="playing"||Re==="intro"&&v.introT>Et.UNLOCK)&&(v.yaw-=d*.0046,v.pitch-=u*.0042,v.pitch=ot(v.pitch,-1.45,1.45)),y.preventDefault()},{passive:!1}),c.addEventListener("touchend",y=>{for(let g of y.changedTouches)g.identifier===h&&(h=null)});let m=(y,g,d)=>{let u=he(y);u&&(u.addEventListener("touchstart",_=>{_.preventDefault(),_.stopPropagation(),g&&g()},{passive:!1}),u.addEventListener("touchend",_=>{_.preventDefault(),_.stopPropagation(),d&&d()}),u.addEventListener("touchcancel",_=>{d&&d()}),u.addEventListener("click",_=>{_.preventDefault(),g&&g(),d&&d()}))};m("btn-jump",()=>{Wt.Space=!0},null),m("btn-sprint",()=>{Sl=!0},()=>{Sl=!1}),m("btn-use",()=>{Dl()},null)}function cu(){requestAnimationFrame(cu);let s=performance.now()/1e3,e=s-El;if(El=s,e>.08&&(e=.08),qt=e,Fn||(Le+=qt),_s.length){let t=[];_s=_s.filter(n=>n.t<=Le?(t.push(n),!1):!0);for(let n of t)try{n.fn()}catch{}}le&&Re!=="loading"&&(Fn||(Re!=="dead"&&Re!=="win"?(Jh(qt),Ry(qt),gy(qt),by(qt),Cy(qt),Ay(qt),yy(qt),Sy(qt)):(Jh(qt),Re==="dead"&&py(qt),Re==="win"&&my(qt))),Iy(qt),Se.update(qt),Ny(qt),Uy(qt),le.mirror&&(le.mirror.visible=v.x<-17.5&&v.z>28&&v.z<45),le.wetFloor&&(le.wetFloor.visible=v.z>7&&!(v.x<-19&&v.z>28.5),le.wetFloor.material.uniforms.uTime.value=Le),le.mirror&&(le.mirror.material.uniforms.uTime.value=Le),$s.render(sn,st,ht))}window.__SE__={get state(){return Re},get paused(){return Fn},player:v,power:re,fx:ht,stats:Ut,get world(){return le},get monsters(){return ut},get exitMonsterIds(){return Ml},get audio(){return Se},get time(){return Le},get jumpscare(){return Cn},get winSeq(){return xn},startDebug:()=>dy(),startTitleFlow:()=>{he("title").classList.remove("on"),nu()},teleport:(s,e,t,n,i=0)=>{v.x=s,v.y=e,v.z=t,n!==void 0&&(v.yaw=n,v.prevYaw=n),v.pitch=i,v.vx=v.vz=v.vy=0},triggerOutage:()=>{re.nextOutage=0,ou()},setPowerMode:s=>{re.mode=s,s==="off"&&(re.offT=999),s==="on"&&(re.flickerOn=!0)},setPaused:(s,e)=>{Fn=!!s,e||he("pause").classList.toggle("on",!!s)},setState:s=>{Re=s},setIntroT:s=>{v.introT=s},setInvincible:s=>{eu=!!s},win:s=>ru(s||1),die:()=>su("debug",null),restart:()=>yo(),interact:()=>Dl(),clearMonsters:()=>{for(let s of ut)sn.remove(s.mesh);ut=[]},spawnAt:(s,e,t={})=>{let n=new gs(sn,le,t.kind==="guardian"?{kind:"guardian",exit:le.exits[0]}:{kind:"roamer",startNode:20});return n.x=s,n.z=e,n.y=Hn(le,s,e),n.mesh.position.set(n.x,n.y,n.z),t.yaw!==void 0&&(n.yaw=t.yaw,n.mesh.rotation.y=n.yaw),t.state&&(n.state=t.state),t.speed!==void 0&&(n.speed=t.speed),t.jaw!==void 0&&(n.jawCur=t.jaw),t.alerted!==void 0&&(n.alerted=t.alerted),t.scare&&n.scare(),t.freeze&&(n.frozen=!0),ut.push(n),n},pose:(s,e={})=>{e.x!==void 0&&(s.x=e.x),e.z!==void 0&&(s.z=e.z),s.y=Hn(le,s.x,s.z),e.yaw!==void 0&&(s.yaw=e.yaw),e.state&&(s.state=e.state),e.speed!==void 0&&(s.speed=e.speed),e.jaw!==void 0&&(s.jawCur=e.jaw),e.alerted!==void 0&&(s.alerted=e.alerted),e.scare&&s.scare(),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y=s.yaw}};function Oy(){Hy(),Ly();let s=he("loading-bar"),e=he("loading-text"),t=he("loading-pct"),n=0,i=0,r=73,o=()=>{let c=Math.min(100,Math.round((n+i)/r*100));s&&(s.style.width=c+"%"),t&&(t.textContent=c+"%"),e&&(e.textContent=c<100?"\uC544\uC624\uBC14\uC5ED \uB370\uC774\uD130 \uBD88\uB7EC\uC624\uB294 \uC911...":"\uC544\uC624\uBC14\uC5ED \uC9C4\uC785 \uC900\uBE44 \uC644\uB8CC")},a=Zh.init((c,h)=>{n=h*(c/h),o()}),l=Se.preload(c=>{i=Math.round(c/38*38),o()});Promise.all([a,l]).then(async()=>{try{e&&(e.textContent="\uC544\uC624\uBC14\uC5ED \uAD6C\uC870\uBB3C \uC0DD\uC131 \uC911..."),await new Promise(c=>setTimeout(c,30)),le=qh(sn,Zh);for(let c of le.exits)Al[c.id]=c;le.mirror&&le.mirror.camera&&le.mirror.camera.layers.enable(1),e&&(e.textContent="\uC870\uBA85 \xB7 \uC170\uC774\uB354 \uC900\uBE44 \uC911..."),await new Promise(c=>setTimeout(c,30)),Rl();try{vo(),Eo(),ut[0]&&(ut[0].x=-.9,ut[0].z=28.5,ut[0].y=5,ut[0].mesh.position.set(-.9,5,28.5),ut[0].mesh.rotation.y=0),ut[3]&&(ut[3].x=1.1,ut[3].z=30.5,ut[3].y=5,ut[3].mesh.position.set(1.1,5,30.5),ut[3].mesh.rotation.y=0)}catch{}try{st.position.set(0,5.4,13.5),st.lookAt(0,5.5,44),typeof Kn.compileAsync=="function"?await Kn.compileAsync(sn,st):Kn.compile(sn,st)}catch{}try{let c={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:1,power:0,exposure:1},h=[[[0,5.4,13.5],[0,5.4,44],!0,!1],[[0,5.4,37],[0,5.2,16],!0,!1],[[0,1.65,2.2],[0,1.5,8],!1,!1],[[-8,1.65,4],[-28,1.2,7],!1,!1],[[-24.5,6.65,36.5],[-29.8,6.5,36.5],!1,!0],[[0,6.4,24],[.5,6.6,30.5],!0,!1]];for(let[f,p,m,y]of h)le.wetFloor&&(le.wetFloor.visible=m),le.mirror&&(le.mirror.visible=y),st.position.set(f[0],f[1],f[2]),st.lookAt(p[0],p[1],p[2]),$s.render(sn,st,c);le.wetFloor&&(le.wetFloor.visible=!0),le.mirror&&(le.mirror.visible=!1);for(let f of ut)sn.remove(f.mesh);ut=[]}catch{}$s.resetHistory(),fy()}catch(c){console.error("world build failed",c);let h=he("loading-text");h&&(h.textContent="\uBE4C\uB4DC \uC624\uB958: "+c.message),window.__SE_ERROR__=String(c&&c.stack||c)}}),he("btn-start")?.addEventListener("click",()=>{nu()}),he("btn-retry")?.addEventListener("click",()=>{yo()}),he("btn-again")?.addEventListener("click",()=>{yo()}),he("pause-resume")?.addEventListener("click",()=>{Se.unlock(),Cl(),Bn&&qs(!1)}),he("pause-restart")?.addEventListener("click",()=>{qs(!1),yo()}),he("btn-pause")?.addEventListener("click",()=>{(Re==="playing"||Re==="intro")&&qs(!Fn)}),El=performance.now()/1e3,requestAnimationFrame(cu)}Oy();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
