(()=>{var nx=Object.create;var Lu=Object.defineProperty;var ix=Object.getOwnPropertyDescriptor;var sx=Object.getOwnPropertyNames;var rx=Object.getPrototypeOf,ox=Object.prototype.hasOwnProperty;var ax=(s,e)=>()=>(e||s((e={exports:{}}).exports,e),e.exports),cx=(s,e)=>{for(var t in e)Lu(s,t,{get:e[t],enumerable:!0})},lx=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of sx(e))!ox.call(s,i)&&i!==t&&Lu(s,i,{get:()=>e[i],enumerable:!(n=ix(e,i))||n.enumerable});return s};var hx=(s,e,t)=>(t=s!=null?nx(rx(s)):{},lx(e||!s||!s.__esModule?Lu(t,"default",{value:s,enumerable:!0}):t,s));var Xp=ax((Wp,Du)=>{(function(){"use strict";var s=Math.PI,e=Math.sin,t=Math.cos,n=Math.tan,i=Math.asin,r=Math.atan2,o=Math.acos,a=s/180,c=1e3*60*60*24,l=2440588,h=2451545;function f(Q){return Q.valueOf()/c-.5+l}function u(Q){return new Date((Q+.5-l)*c)}function d(Q){return f(Q)-h}var p=a*23.4397;function x(Q,se){return r(e(Q)*t(p)-n(se)*e(p),t(Q))}function g(Q,se){return i(e(se)*t(p)+t(se)*e(p)*e(Q))}function m(Q,se,fe){return r(e(Q),t(Q)*e(se)-n(fe)*t(se))}function _(Q,se,fe){return i(e(se)*e(fe)+t(se)*t(fe)*t(Q))}function y(Q,se){return a*(280.16+360.9856235*Q)-se}function v(Q){return Q<0&&(Q=0),2967e-7/Math.tan(Q+.00312536/(Q+.08901179))}function A(Q){return a*(357.5291+.98560028*Q)}function E(Q){var se=a*(1.9148*e(Q)+.02*e(2*Q)+3e-4*e(3*Q)),fe=a*102.9372;return Q+se+fe+s}function R(Q){var se=A(Q),fe=E(se);return{dec:g(fe,0),ra:x(fe,0)}}var S={};S.getPosition=function(Q,se,fe){var Ge=a*-fe,Ce=a*se,K=d(Q),oe=R(K),Pe=y(K,Ge)-oe.ra;return{azimuth:m(Pe,Ce,oe.dec),altitude:_(Pe,Ce,oe.dec)}};var M=S.times=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];S.addTime=function(Q,se,fe){M.push([Q,se,fe])};var w=9e-4;function D(Q,se){return Math.round(Q-w-se/(2*s))}function U(Q,se,fe){return w+(Q+se)/(2*s)+fe}function z(Q,se,fe){return h+Q+.0053*e(se)-.0069*e(2*fe)}function V(Q,se,fe){return o((e(Q)-e(se)*e(fe))/(t(se)*t(fe)))}function ie(Q){return-2.076*Math.sqrt(Q)/60}function J(Q,se,fe,Ge,Ce,K,oe){var Pe=V(Q,fe,Ge),_e=U(Pe,se,Ce);return z(_e,K,oe)}S.getTimes=function(Q,se,fe,Ge){Ge=Ge||0;var Ce=a*-fe,K=a*se,oe=ie(Ge),Pe=d(Q),_e=D(Pe,Ce),Ze=U(0,Ce,_e),nt=A(Ze),We=E(nt),$e=g(We,0),he=z(Ze,nt,We),ge,L,Ve,pe,Fe,ve,Le={solarNoon:u(he),nadir:u(he-.5)};for(ge=0,L=M.length;ge<L;ge+=1)Ve=M[ge],pe=(Ve[0]+oe)*a,Fe=J(pe,Ce,K,$e,_e,nt,We),ve=he-(Fe-he),Le[Ve[1]]=u(ve),Le[Ve[2]]=u(Fe);return Le};function re(Q){var se=a*(218.316+13.176396*Q),fe=a*(134.963+13.064993*Q),Ge=a*(93.272+13.22935*Q),Ce=se+a*6.289*e(fe),K=a*5.128*e(Ge),oe=385001-20905*t(fe);return{ra:x(Ce,K),dec:g(Ce,K),dist:oe}}S.getMoonPosition=function(Q,se,fe){var Ge=a*-fe,Ce=a*se,K=d(Q),oe=re(K),Pe=y(K,Ge)-oe.ra,_e=_(Pe,Ce,oe.dec),Ze=r(e(Pe),n(Ce)*t(oe.dec)-e(oe.dec)*t(Pe));return _e=_e+v(_e),{azimuth:m(Pe,Ce,oe.dec),altitude:_e,distance:oe.dist,parallacticAngle:Ze}},S.getMoonIllumination=function(Q){var se=d(Q||new Date),fe=R(se),Ge=re(se),Ce=149598e3,K=o(e(fe.dec)*e(Ge.dec)+t(fe.dec)*t(Ge.dec)*t(fe.ra-Ge.ra)),oe=r(Ce*e(K),Ge.dist-Ce*t(K)),Pe=r(t(fe.dec)*e(fe.ra-Ge.ra),e(fe.dec)*t(Ge.dec)-t(fe.dec)*e(Ge.dec)*t(fe.ra-Ge.ra));return{fraction:(1+t(oe))/2,phase:.5+.5*oe*(Pe<0?-1:1)/Math.PI,angle:Pe}};function $(Q,se){return new Date(Q.valueOf()+se*c/24)}S.getMoonTimes=function(Q,se,fe,Ge){var Ce=new Date(Q);Ge?Ce.setUTCHours(0,0,0,0):Ce.setHours(0,0,0,0);for(var K=.133*a,oe=S.getMoonPosition(Ce,se,fe).altitude-K,Pe,_e,Ze,nt,We,$e,he,ge,L,Ve,pe,Fe,ve,Le=1;Le<=24&&(Pe=S.getMoonPosition($(Ce,Le),se,fe).altitude-K,_e=S.getMoonPosition($(Ce,Le+1),se,fe).altitude-K,We=(oe+_e)/2-Pe,$e=(_e-oe)/2,he=-$e/(2*We),ge=(We*he+$e)*he+Pe,L=$e*$e-4*We*Pe,Ve=0,L>=0&&(ve=Math.sqrt(L)/(Math.abs(We)*2),pe=he-ve,Fe=he+ve,Math.abs(pe)<=1&&Ve++,Math.abs(Fe)<=1&&Ve++,pe<-1&&(pe=Fe)),Ve===1?oe<0?Ze=Le+pe:nt=Le+pe:Ve===2&&(Ze=Le+(ge<0?Fe:pe),nt=Le+(ge<0?pe:Fe)),!(Ze&&nt));Le+=2)oe=_e;var Ue={};return Ze&&(Ue.rise=$(Ce,Ze)),nt&&(Ue.set=$(Ce,nt)),!Ze&&!nt&&(Ue[ge>0?"alwaysUp":"alwaysDown"]=!0),Ue},typeof Wp=="object"&&typeof Du<"u"?Du.exports=S:typeof define=="function"&&define.amd?define(S):window.SunCalc=S})()});var _p=hx(Xp());var su={};cx(su,{ACESFilmicToneMapping:()=>qh,AddEquation:()=>Bs,AddOperation:()=>Y0,AdditiveAnimationBlendMode:()=>sp,AdditiveBlending:()=>zs,AgXToneMapping:()=>Yh,AlphaFormat:()=>Qd,AlwaysCompare:()=>cg,AlwaysDepth:()=>pl,AlwaysStencilFunc:()=>Tf,AmbientLight:()=>Lh,AnimationAction:()=>kh,AnimationClip:()=>Lr,AnimationLoader:()=>nd,AnimationMixer:()=>_d,AnimationObjectGroup:()=>vd,AnimationUtils:()=>$w,ArcCurve:()=>ch,ArrayCamera:()=>Kl,ArrowHelper:()=>Vd,AttachedBindMode:()=>Ef,Audio:()=>Oh,AudioAnalyser:()=>gd,AudioContext:()=>tc,AudioListener:()=>pd,AudioLoader:()=>fd,AxesHelper:()=>Gd,BackSide:()=>Dn,BasicDepthPacking:()=>j0,BasicShadowMap:()=>mx,BatchedMesh:()=>ih,Bone:()=>Oa,BooleanKeyframeTrack:()=>ws,Box2:()=>Cd,Box3:()=>Nn,Box3Helper:()=>Hd,BoxGeometry:()=>Wt,BoxHelper:()=>Od,BufferAttribute:()=>dt,BufferGeometry:()=>ct,BufferGeometryLoader:()=>zh,ByteType:()=>Jd,Cache:()=>us,Camera:()=>yo,CameraHelper:()=>zd,CanvasTexture:()=>Kf,CapsuleGeometry:()=>dh,CatmullRomCurve3:()=>Gn,CineonToneMapping:()=>Xh,CircleGeometry:()=>Eo,ClampToEdgeWrapping:()=>wi,Clock:()=>Po,Color:()=>ee,ColorKeyframeTrack:()=>Ka,ColorManagement:()=>Lt,CompressedArrayTexture:()=>Jf,CompressedCubeTexture:()=>$f,CompressedTexture:()=>bo,CompressedTextureLoader:()=>id,ConeGeometry:()=>fi,ConstantAlphaFactor:()=>W0,ConstantColorFactor:()=>V0,Controls:()=>Xd,CubeCamera:()=>Jl,CubeReflectionMapping:()=>ms,CubeRefractionMapping:()=>Os,CubeTexture:()=>wr,CubeTextureLoader:()=>sd,CubeUVReflectionMapping:()=>Lo,CubicBezierCurve:()=>ka,CubicBezierCurve3:()=>lh,CubicInterpolant:()=>Rh,CullFaceBack:()=>wf,CullFaceFront:()=>A0,CullFaceFrontBack:()=>px,CullFaceNone:()=>T0,Curve:()=>ui,CurvePath:()=>fh,CustomBlending:()=>R0,CustomToneMapping:()=>Z0,CylinderGeometry:()=>jt,Cylindrical:()=>Ad,Data3DTexture:()=>Ia,DataArrayTexture:()=>xo,DataTexture:()=>ii,DataTextureLoader:()=>rd,DataUtils:()=>Av,DecrementStencilOp:()=>Cx,DecrementWrapStencilOp:()=>Ix,DefaultLoadingManager:()=>Eg,DepthFormat:()=>xr,DepthStencilFormat:()=>Mr,DepthTexture:()=>Ua,DetachedBindMode:()=>J0,DirectionalLight:()=>Co,DirectionalLightHelper:()=>Bd,DiscreteInterpolant:()=>Ch,DodecahedronGeometry:()=>ph,DoubleSide:()=>Kt,DstAlphaFactor:()=>B0,DstColorFactor:()=>O0,DynamicCopyUsage:()=>qx,DynamicDrawUsage:()=>Hx,DynamicReadUsage:()=>Gx,EdgesGeometry:()=>mh,EllipseCurve:()=>So,EqualCompare:()=>sg,EqualDepth:()=>gl,EqualStencilFunc:()=>Nx,EquirectangularReflectionMapping:()=>wa,EquirectangularRefractionMapping:()=>ba,Euler:()=>Fn,EventDispatcher:()=>bi,ExtrudeGeometry:()=>Bi,FileLoader:()=>zi,Float16BufferAttribute:()=>Nf,Float32BufferAttribute:()=>Oe,FloatType:()=>ni,Fog:()=>Mo,FogExp2:()=>Ql,FramebufferTexture:()=>Zf,FrontSide:()=>ps,Frustum:()=>br,GLBufferAttribute:()=>bd,GLSL1:()=>Zx,GLSL3:()=>Af,GreaterCompare:()=>rg,GreaterDepth:()=>vl,GreaterEqualCompare:()=>ag,GreaterEqualDepth:()=>xl,GreaterEqualStencilFunc:()=>Ox,GreaterStencilFunc:()=>Bx,GridHelper:()=>Nd,Group:()=>Pt,HalfFloatType:()=>ri,HemisphereLight:()=>Ao,HemisphereLightHelper:()=>Ud,IcosahedronGeometry:()=>ys,ImageBitmapLoader:()=>ud,ImageLoader:()=>Dr,ImageUtils:()=>Yl,IncrementStencilOp:()=>Rx,IncrementWrapStencilOp:()=>Px,InstancedBufferAttribute:()=>Vs,InstancedBufferGeometry:()=>Bh,InstancedInterleavedBuffer:()=>wd,InstancedMesh:()=>vs,Int16BufferAttribute:()=>Df,Int32BufferAttribute:()=>Uf,Int8BufferAttribute:()=>Pf,IntType:()=>Jh,InterleavedBuffer:()=>wo,InterleavedBufferAttribute:()=>Tr,Interpolant:()=>Rr,InterpolateDiscrete:()=>Ta,InterpolateLinear:()=>ql,InterpolateSmooth:()=>hl,InvertStencilOp:()=>Lx,KeepStencilOp:()=>hr,KeyframeTrack:()=>di,LOD:()=>eh,LatheGeometry:()=>Fi,Layers:()=>vo,LessCompare:()=>ig,LessDepth:()=>ml,LessEqualCompare:()=>rp,LessEqualDepth:()=>_r,LessEqualStencilFunc:()=>Fx,LessStencilFunc:()=>Ux,Light:()=>Ki,LightProbe:()=>Nh,Line:()=>$i,Line3:()=>Pd,LineBasicMaterial:()=>Bn,LineCurve:()=>Va,LineCurve3:()=>hh,LineDashedMaterial:()=>Ah,LineLoop:()=>oh,LineSegments:()=>Si,LinearFilter:()=>fn,LinearInterpolant:()=>$a,LinearMipMapLinearFilter:()=>_x,LinearMipMapNearestFilter:()=>vx,LinearMipmapLinearFilter:()=>qi,LinearMipmapNearestFilter:()=>fa,LinearSRGBColorSpace:()=>Ur,LinearToneMapping:()=>Gh,LinearTransfer:()=>sc,Loader:()=>Wn,LoaderUtils:()=>ec,LoadingManager:()=>Qa,LoopOnce:()=>$0,LoopPingPong:()=>Q0,LoopRepeat:()=>K0,LuminanceAlphaFormat:()=>tp,LuminanceFormat:()=>ep,MOUSE:()=>fx,Material:()=>Cn,MaterialLoader:()=>Fh,MathUtils:()=>uv,Matrix2:()=>Rd,Matrix3:()=>St,Matrix4:()=>ft,MaxEquation:()=>L0,Mesh:()=>le,MeshBasicMaterial:()=>si,MeshDepthMaterial:()=>Na,MeshDistanceMaterial:()=>Fa,MeshLambertMaterial:()=>Eh,MeshMatcapMaterial:()=>Th,MeshNormalMaterial:()=>Sh,MeshPhongMaterial:()=>wh,MeshPhysicalMaterial:()=>Pn,MeshStandardMaterial:()=>gt,MeshToonMaterial:()=>bh,MinEquation:()=>I0,MirroredRepeatWrapping:()=>Ea,MixOperation:()=>q0,MultiplyBlending:()=>Sf,MultiplyOperation:()=>nc,NearestFilter:()=>Un,NearestMipMapLinearFilter:()=>xx,NearestMipMapNearestFilter:()=>gx,NearestMipmapLinearFilter:()=>co,NearestMipmapNearestFilter:()=>Zd,NeutralToneMapping:()=>Io,NeverCompare:()=>ng,NeverDepth:()=>dl,NeverStencilFunc:()=>Dx,NoBlending:()=>Ni,NoColorSpace:()=>cs,NoToneMapping:()=>fs,NormalAnimationBlendMode:()=>tu,NormalBlending:()=>gr,NotEqualCompare:()=>og,NotEqualDepth:()=>_l,NotEqualStencilFunc:()=>zx,NumberKeyframeTrack:()=>Cr,Object3D:()=>Ot,ObjectLoader:()=>hd,ObjectSpaceNormalMap:()=>tg,OctahedronGeometry:()=>Ja,OneFactor:()=>U0,OneMinusConstantAlphaFactor:()=>X0,OneMinusConstantColorFactor:()=>G0,OneMinusDstAlphaFactor:()=>z0,OneMinusDstColorFactor:()=>H0,OneMinusSrcAlphaFactor:()=>fl,OneMinusSrcColorFactor:()=>F0,OrthographicCamera:()=>ks,PCFShadowMap:()=>Yd,PCFSoftShadowMap:()=>Vh,PMREMGenerator:()=>Sr,Path:()=>_s,PerspectiveCamera:()=>mn,Plane:()=>Wi,PlaneGeometry:()=>xs,PlaneHelper:()=>kd,PointLight:()=>Ih,PointLightHelper:()=>Dd,Points:()=>ah,PointsMaterial:()=>Ha,PolarGridHelper:()=>Fd,PolyhedronGeometry:()=>Gs,PositionalAudio:()=>md,PropertyBinding:()=>Gt,PropertyMixer:()=>Hh,QuadraticBezierCurve:()=>Ga,QuadraticBezierCurve3:()=>Wa,Quaternion:()=>Zt,QuaternionKeyframeTrack:()=>Pr,QuaternionLinearInterpolant:()=>Ph,RED_GREEN_RGTC2_Format:()=>Wl,RED_RGTC1_Format:()=>ip,REVISION:()=>ux,RGBADepthPacking:()=>eg,RGBAFormat:()=>Ln,RGBAIntegerFormat:()=>eu,RGBA_ASTC_10x10_Format:()=>zl,RGBA_ASTC_10x5_Format:()=>Nl,RGBA_ASTC_10x6_Format:()=>Fl,RGBA_ASTC_10x8_Format:()=>Bl,RGBA_ASTC_12x10_Format:()=>Ol,RGBA_ASTC_12x12_Format:()=>Hl,RGBA_ASTC_4x4_Format:()=>Al,RGBA_ASTC_5x4_Format:()=>Rl,RGBA_ASTC_5x5_Format:()=>Cl,RGBA_ASTC_6x5_Format:()=>Pl,RGBA_ASTC_6x6_Format:()=>Il,RGBA_ASTC_8x5_Format:()=>Ll,RGBA_ASTC_8x6_Format:()=>Dl,RGBA_ASTC_8x8_Format:()=>Ul,RGBA_BPTC_Format:()=>xa,RGBA_ETC2_EAC_Format:()=>Tl,RGBA_PVRTC_2BPPV1_Format:()=>bl,RGBA_PVRTC_4BPPV1_Format:()=>wl,RGBA_S3TC_DXT1_Format:()=>pa,RGBA_S3TC_DXT3_Format:()=>ma,RGBA_S3TC_DXT5_Format:()=>ga,RGBDepthPacking:()=>Sx,RGBFormat:()=>jd,RGBIntegerFormat:()=>yx,RGB_BPTC_SIGNED_Format:()=>kl,RGB_BPTC_UNSIGNED_Format:()=>Vl,RGB_ETC1_Format:()=>Sl,RGB_ETC2_Format:()=>El,RGB_PVRTC_2BPPV1_Format:()=>Ml,RGB_PVRTC_4BPPV1_Format:()=>yl,RGB_S3TC_DXT1_Format:()=>da,RGDepthPacking:()=>Ex,RGFormat:()=>np,RGIntegerFormat:()=>jh,RawShaderMaterial:()=>To,Ray:()=>Hs,Raycaster:()=>Sd,RectAreaLight:()=>Dh,RedFormat:()=>Qh,RedIntegerFormat:()=>ic,ReinhardToneMapping:()=>Wh,RenderTarget:()=>Zl,RepeatWrapping:()=>Sa,ReplaceStencilOp:()=>Ax,ReverseSubtractEquation:()=>P0,RingGeometry:()=>gh,SIGNED_RED_GREEN_RGTC2_Format:()=>Xl,SIGNED_RED_RGTC1_Format:()=>Gl,SRGBColorSpace:()=>ti,SRGBTransfer:()=>zt,Scene:()=>Er,ShaderChunk:()=>Rt,ShaderLib:()=>Ui,ShaderMaterial:()=>Qt,ShadowMaterial:()=>Mh,Shape:()=>Jn,ShapeGeometry:()=>xh,ShapePath:()=>Wd,ShapeUtils:()=>Zi,ShortType:()=>$d,Skeleton:()=>nh,SkeletonHelper:()=>Ld,SkinnedMesh:()=>th,Source:()=>hs,Sphere:()=>Rn,SphereGeometry:()=>Yt,Spherical:()=>Td,SphericalHarmonics3:()=>Uh,SplineCurve:()=>Xa,SpotLight:()=>Ro,SpotLightHelper:()=>Id,Sprite:()=>jl,SpriteMaterial:()=>za,SrcAlphaFactor:()=>ul,SrcAlphaSaturateFactor:()=>k0,SrcColorFactor:()=>N0,StaticCopyUsage:()=>Xx,StaticDrawUsage:()=>Ra,StaticReadUsage:()=>Vx,StereoCamera:()=>dd,StreamCopyUsage:()=>Yx,StreamDrawUsage:()=>kx,StreamReadUsage:()=>Wx,StringKeyframeTrack:()=>bs,SubtractEquation:()=>C0,SubtractiveBlending:()=>bf,TOUCH:()=>dx,TangentSpaceNormalMap:()=>Ws,TetrahedronGeometry:()=>vh,Texture:()=>_n,TextureLoader:()=>od,TextureUtils:()=>rw,TorusGeometry:()=>Ms,TorusKnotGeometry:()=>_h,Triangle:()=>Xi,TriangleFanDrawMode:()=>bx,TriangleStripDrawMode:()=>wx,TrianglesDrawMode:()=>Mx,TubeGeometry:()=>Ei,UVMapping:()=>Zh,Uint16BufferAttribute:()=>La,Uint32BufferAttribute:()=>Da,Uint8BufferAttribute:()=>If,Uint8ClampedBufferAttribute:()=>Lf,Uniform:()=>yd,UniformsGroup:()=>Md,UniformsLib:()=>qe,UniformsUtils:()=>Ss,UnsignedByteType:()=>Ji,UnsignedInt248Type:()=>yr,UnsignedInt5999Type:()=>Kd,UnsignedIntType:()=>gs,UnsignedShort4444Type:()=>$h,UnsignedShort5551Type:()=>Kh,UnsignedShortType:()=>mo,VSMShadowMap:()=>Gi,Vector2:()=>ce,Vector3:()=>I,Vector4:()=>Bt,VectorKeyframeTrack:()=>Ir,VideoTexture:()=>Yf,WebGL3DRenderTarget:()=>Cf,WebGLArrayRenderTarget:()=>Rf,WebGLCoordinateSystem:()=>Yi,WebGLCubeRenderTarget:()=>$l,WebGLMultipleRenderTargets:()=>qd,WebGLRenderTarget:()=>gn,WebGLRenderer:()=>Ba,WebGLUtils:()=>vg,WebGPUCoordinateSystem:()=>Ca,WireframeGeometry:()=>yh,WrapAroundEnding:()=>Aa,ZeroCurvatureEnding:()=>dr,ZeroFactor:()=>D0,ZeroSlopeEnding:()=>pr,ZeroStencilOp:()=>Tx,createCanvasElement:()=>hg});var ux="170",fx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},dx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},T0=0,wf=1,A0=2,px=3,mx=0,Yd=1,Vh=2,Gi=3,ps=0,Dn=1,Kt=2,Ni=0,gr=1,zs=2,bf=3,Sf=4,R0=5,Bs=100,C0=101,P0=102,I0=103,L0=104,D0=200,U0=201,N0=202,F0=203,ul=204,fl=205,B0=206,z0=207,O0=208,H0=209,k0=210,V0=211,G0=212,W0=213,X0=214,dl=0,pl=1,ml=2,_r=3,gl=4,xl=5,vl=6,_l=7,nc=0,q0=1,Y0=2,fs=0,Gh=1,Wh=2,Xh=3,qh=4,Z0=5,Yh=6,Io=7,Ef="attached",J0="detached",Zh=300,ms=301,Os=302,wa=303,ba=304,Lo=306,Sa=1e3,wi=1001,Ea=1002,Un=1003,Zd=1004,gx=1004,co=1005,xx=1005,fn=1006,fa=1007,vx=1007,qi=1008,_x=1008,Ji=1009,Jd=1010,$d=1011,mo=1012,Jh=1013,gs=1014,ni=1015,ri=1016,$h=1017,Kh=1018,yr=1020,Kd=35902,Qd=1021,jd=1022,Ln=1023,ep=1024,tp=1025,xr=1026,Mr=1027,Qh=1028,ic=1029,np=1030,jh=1031,yx=1032,eu=1033,da=33776,pa=33777,ma=33778,ga=33779,yl=35840,Ml=35841,wl=35842,bl=35843,Sl=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Ul=37815,Nl=37816,Fl=37817,Bl=37818,zl=37819,Ol=37820,Hl=37821,xa=36492,kl=36494,Vl=36495,ip=36283,Gl=36284,Wl=36285,Xl=36286,$0=2200,K0=2201,Q0=2202,Ta=2300,ql=2301,hl=2302,dr=2400,pr=2401,Aa=2402,tu=2500,sp=2501,Mx=0,wx=1,bx=2,j0=3200,eg=3201,Sx=3202,Ex=3203,Ws=0,tg=1,cs="",ti="srgb",Ur="srgb-linear",sc="linear",zt="srgb",Tx=0,hr=7680,Ax=7681,Rx=7682,Cx=7683,Px=34055,Ix=34056,Lx=5386,Dx=512,Ux=513,Nx=514,Fx=515,Bx=516,zx=517,Ox=518,Tf=519,ng=512,ig=513,sg=514,rp=515,rg=516,og=517,ag=518,cg=519,Ra=35044,Hx=35048,kx=35040,Vx=35045,Gx=35049,Wx=35041,Xx=35046,qx=35050,Yx=35042,Zx="100",Af="300 es",Yi=2e3,Ca=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,vr=Math.PI/180,go=180/Math.PI;function hi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function un(s,e,t){return Math.max(e,Math.min(t,s))}function op(s,e){return(s%e+e)%e}function Jx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function $x(s,e,t){return s!==e?(t-s)/(e-s):0}function va(s,e,t){return(1-t)*s+t*e}function Kx(s,e,t,n){return va(s,e,1-Math.exp(-t*n))}function Qx(s,e=1){return e-Math.abs(op(s,e*2)-e)}function jx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ev(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function nv(s,e){return s+Math.random()*(e-s)}function iv(s){return s*(.5-Math.random())}function sv(s){s!==void 0&&(qp=s);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rv(s){return s*vr}function ov(s){return s*go}function av(s){return(s&s-1)===0&&s!==0}function cv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*f,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*f,a*l);break;case"ZXZ":s.set(c*f,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var uv={DEG2RAD:vr,RAD2DEG:go,generateUUID:hi,clamp:un,euclideanModulo:op,mapLinear:Jx,inverseLerp:$x,lerp:va,damp:Kx,pingpong:Qx,smoothstep:jx,smootherstep:ev,randInt:tv,randFloat:nv,randFloatSpread:iv,seededRandom:sv,degToRad:rv,radToDeg:ov,isPowerOfTwo:av,ceilPowerOfTwo:cv,floorPowerOfTwo:lv,setQuaternionFromProperEuler:hv,normalize:Tt,denormalize:Zn},ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],y=i[4],v=i[7],A=i[2],E=i[5],R=i[8];return r[0]=o*x+a*_+c*A,r[3]=o*g+a*y+c*E,r[6]=o*m+a*v+c*R,r[1]=l*x+h*_+f*A,r[4]=l*g+h*y+f*E,r[7]=l*m+h*v+f*R,r[2]=u*x+d*_+p*A,r[5]=u*g+d*y+p*E,r[8]=u*m+d*v+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uu.makeScale(e,t)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new St;function lg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var fv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function lo(s,e){return new fv[s](e)}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hg(){let s=Pa("canvas");return s.style.display="block",s}var Yp={};function la(s){s in Yp||(Yp[s]=!0,console.warn(s))}function dv(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pv(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mv(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Lt={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?sc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zp=[.64,.33,.3,.6,.15,.06],Jp=[.2126,.7152,.0722],$p=[.3127,.329],Kp=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qp=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Lt.define({[Ur]:{primaries:Zp,whitePoint:$p,transfer:sc,toXYZ:Kp,fromXYZ:Qp,luminanceCoefficients:Jp,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:Zp,whitePoint:$p,transfer:zt,toXYZ:Kp,fromXYZ:Qp,luminanceCoefficients:Jp,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}});var Wr,Yl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wr===void 0&&(Wr=Pa("canvas")),Wr.width=e.width,Wr.height=e.height;let n=Wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gv=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nu(i[o].image)):r.push(Nu(i[o]))}else r=Nu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xv=0,_n=class s extends bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wi,i=wi,r=fn,o=qi,a=Ln,c=Ji,l=s.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=hi(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Zh;_n.DEFAULT_ANISOTROPY=1;var Bt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,A=(m+1)/2,E=(h+u)/4,R=(f+x)/4,S=(p+g)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=R/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=R/r,i=S/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new hs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Un,this.minFilter=Un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rf=class extends gn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new xo(null,e,t,n),this.texture.isRenderTargetTexture=!0}},Ia=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Un,this.minFilter=Un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=class extends gn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ia(null,e,t,n),this.texture.isRenderTargetTexture=!0}},Zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(f!==x||c!==u||l!==d||h!==p){let g=1-a,m=c*u+l*d+h*p+f*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),E=Math.atan2(A,m*_);g=Math.sin(g*E)/A,a=Math.sin(a*E)/A}let v=a*_;if(c=c*g+u*v,l=l*g+d*v,h=h*g+p*v,f=f*g+x*v,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),u=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new I,jp=new Zt,Nn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_c.copy(n.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),yc.subVectors(this.max,Ko),Xr.subVectors(e.a,Ko),qr.subVectors(e.b,Ko),Yr.subVectors(e.c,Ko),Ps.subVectors(qr,Xr),Is.subVectors(Yr,qr),Ks.subVectors(Xr,Yr);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-Ks.z,Ks.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,Ks.z,0,-Ks.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-Ks.y,Ks.x,0];return!Bu(t,Xr,qr,Yr,yc)||(t=[1,0,0,0,1,0,0,0,1],!Bu(t,Xr,qr,Yr,yc))?!1:(Mc.crossVectors(Ps,Is),t=[Mc.x,Mc.y,Mc.z],Bu(t,Xr,qr,Yr,yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new I,new I,new I,new I,new I,new I,new I,new I],Ii=new I,_c=new Nn,Xr=new I,qr=new I,Yr=new I,Ps=new I,Is=new I,Ks=new I,Ko=new I,yc=new I,Mc=new I,Qs=new I;function Bu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qs.fromArray(s,r);let a=i.x*Math.abs(Qs.x)+i.y*Math.abs(Qs.y)+i.z*Math.abs(Qs.z),c=e.dot(Qs),l=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var vv=new Nn,Qo=new I,zu=new I,Rn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(zu)),this.expandByPoint(Qo.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new I,Ou=new I,wc=new I,Ls=new I,Hu=new I,bc=new I,ku=new I,Hs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ou.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(Ou);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wc),a=Ls.dot(this.direction),c=-Ls.dot(wc),l=Ls.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ou).addScaledVector(wc,u),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),i=is.dot(is)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,i,r){Hu.subVectors(t,e),bc.subVectors(n,e),ku.crossVectors(Hu,bc);let o=this.direction.dot(ku),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,e);let c=a*this.direction.dot(bc.crossVectors(Ls,bc));if(c<0)return null;let l=a*this.direction.dot(Hu.cross(Ls));if(l<0||c+l>o)return null;let h=-a*Ls.dot(ku);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class s{constructor(e,t,n,i,r,o,a,c,l,h,f,u,d,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,f,u,d,p,x,g)}set(e,t,n,i,r,o,a,c,l,h,f,u,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zr.setFromMatrixColumn(e,0).length(),r=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_v,e,yv)}lookAt(e,t,n){let i=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ds.crossVectors(n,ci),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ds.crossVectors(n,ci)),Ds.normalize(),Sc.crossVectors(ci,Ds),i[0]=Ds.x,i[4]=Sc.x,i[8]=ci.x,i[1]=Ds.y,i[5]=Sc.y,i[9]=ci.y,i[2]=Ds.z,i[6]=Sc.z,i[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],A=n[15],E=i[0],R=i[4],S=i[8],M=i[12],w=i[1],D=i[5],U=i[9],z=i[13],V=i[2],ie=i[6],J=i[10],re=i[14],$=i[3],Q=i[7],se=i[11],fe=i[15];return r[0]=o*E+a*w+c*V+l*$,r[4]=o*R+a*D+c*ie+l*Q,r[8]=o*S+a*U+c*J+l*se,r[12]=o*M+a*z+c*re+l*fe,r[1]=h*E+f*w+u*V+d*$,r[5]=h*R+f*D+u*ie+d*Q,r[9]=h*S+f*U+u*J+d*se,r[13]=h*M+f*z+u*re+d*fe,r[2]=p*E+x*w+g*V+m*$,r[6]=p*R+x*D+g*ie+m*Q,r[10]=p*S+x*U+g*J+m*se,r[14]=p*M+x*z+g*re+m*fe,r[3]=_*E+y*w+v*V+A*$,r[7]=_*R+y*D+v*ie+A*Q,r[11]=_*S+y*U+v*J+A*se,r[15]=_*M+y*z+v*re+A*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*f-i*l*f-r*a*u+n*l*u+i*a*d-n*c*d)+x*(+t*c*d-t*l*u+r*o*u-i*o*d+i*l*h-r*c*h)+g*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-t*c*f+t*a*u+i*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=f*g*l-x*u*l+x*c*d-a*g*d-f*c*m+a*u*m,y=p*u*l-h*g*l-p*c*d+o*g*d+h*c*m-o*u*m,v=h*x*l-p*f*l+p*a*d-o*x*d-h*a*m+o*f*m,A=p*f*c-h*x*c-p*a*u+o*x*u+h*a*g-o*f*g,E=t*_+n*y+i*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=_*R,e[1]=(x*u*r-f*g*r-x*i*d+n*g*d+f*i*m-n*u*m)*R,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*R,e[3]=(f*c*r-a*u*r-f*i*l+n*u*l+a*i*d-n*c*d)*R,e[4]=y*R,e[5]=(h*g*r-p*u*r+p*i*d-t*g*d-h*i*m+t*u*m)*R,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*R,e[7]=(o*u*r-h*c*r+h*i*l-t*u*l-o*i*d+t*c*d)*R,e[8]=v*R,e[9]=(p*f*r-h*x*r-p*n*d+t*x*d+h*n*m-t*f*m)*R,e[10]=(o*x*r-p*a*r+p*n*l-t*x*l-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*d-t*a*d)*R,e[12]=A*R,e[13]=(h*x*i-p*f*i+p*n*u-t*x*u-h*n*g+t*f*g)*R,e[14]=(p*a*i-o*x*i-p*n*c+t*x*c+o*n*g-t*a*g)*R,e[15]=(o*f*i-h*a*i+h*n*c-t*f*c-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,x=o*h,g=o*f,m=a*f,_=c*l,y=c*h,v=c*f,A=n.x,E=n.y,R=n.z;return i[0]=(1-(x+m))*A,i[1]=(d+v)*A,i[2]=(p-y)*A,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(u+m))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(p+y)*R,i[9]=(g-_)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Zr.set(i[0],i[1],i[2]).length(),o=Zr.set(i[4],i[5],i[6]).length(),a=Zr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Li.copy(this);let l=1/r,h=1/o,f=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Yi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),d,p;if(a===Yi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ca)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Yi){let c=this.elements,l=1/(t-e),h=1/(n-i),f=1/(o-r),u=(t+e)*l,d=(n+i)*h,p,x;if(a===Yi)p=(o+r)*f,x=-2*f;else if(a===Ca)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new I,Li=new ft,_v=new I(0,0,0),yv=new I(1,1,1),Ds=new I,Sc=new I,ci=new I,em=new ft,tm=new Zt,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tm.setFromEuler(this),this.setFromQuaternion(tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mv=0,nm=new I,Jr=new Zt,ss=new ft,Ec=new I,jo=new I,wv=new I,bv=new Zt,im=new I(1,0,0),sm=new I(0,1,0),rm=new I(0,0,1),om={type:"added"},Sv={type:"removed"},$r={type:"childadded",child:null},Vu={type:"childremoved",child:null},Ot=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Fn,n=new Zt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new St}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(im,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(im,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ec.copy(e):Ec.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(jo,Ec,this.up):ss.lookAt(Ec,jo,this.up),this.quaternion.setFromRotationMatrix(ss),i&&(ss.extractRotation(i.matrixWorld),Jr.setFromRotationMatrix(ss),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(om),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sv),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(om),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new I(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new I,rs=new I,Gu=new I,os=new I,Kr=new I,Qr=new I,am=new I,Wu=new I,Xu=new I,qu=new I,Yu=new Bt,Zu=new Bt,Ju=new Bt,Xi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Di.subVectors(e,t),i.cross(Di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Di.subVectors(i,t),rs.subVectors(n,t),Gu.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(rs),c=Di.dot(Gu),l=rs.dot(rs),h=rs.dot(Gu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Yu.setScalar(0),Zu.setScalar(0),Ju.setScalar(0),Yu.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),Ju.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Yu,r.x),o.addScaledVector(Zu,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(e,t,n,i){return Di.subVectors(n,t),rs.subVectors(e,t),Di.cross(rs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Di.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Kr.subVectors(i,n),Qr.subVectors(r,n),Wu.subVectors(e,n);let c=Kr.dot(Wu),l=Qr.dot(Wu);if(c<=0&&l<=0)return t.copy(n);Xu.subVectors(e,i);let h=Kr.dot(Xu),f=Qr.dot(Xu);if(h>=0&&f<=h)return t.copy(i);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Kr,o);qu.subVectors(e,r);let d=Kr.dot(qu),p=Qr.dot(qu);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Qr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return am.subVectors(r,i),a=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(am,a);let m=1/(g+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(Kr,o).addScaledVector(Qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function $u(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=op(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$u(o,r,e+1/3),this.g=$u(o,r,e),this.b=$u(o,r,e-1/3)}return Lt.toWorkingColorSpace(this,i),this}setStyle(e,t=ti){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let n=ug[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Lt.fromWorkingColorSpace(kn.copy(this),e),Math.round(un(kn.r*255,0,255))*65536+Math.round(un(kn.g*255,0,255))*256+Math.round(un(kn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(kn.copy(this),t);let n=kn.r,i=kn.g,r=kn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ti){Lt.fromWorkingColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,i=kn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Tc);let n=va(Us.h,Tc.h,t),i=va(Us.s,Tc.s,t),r=va(Us.l,Tc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new ee;ee.NAMES=ug;var Ev=0,Cn=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=hi(),this.name="",this.blending=gr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},si=class extends Cn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=Tv();function Tv(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function ei(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=un(s,-65504,65504),ls.floatView[0]=s;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function ha(s){let e=s>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(s&1023)]+ls.exponentTable[e],ls.floatView[0]}var Av={toHalfFloat:ei,fromHalfFloat:ha},vn=new I,Ac=new ce,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}},Pf=class extends dt{constructor(e,t,n){super(new Int8Array(e),t,n)}},If=class extends dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Lf=class extends dt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Df=class extends dt{constructor(e,t,n){super(new Int16Array(e),t,n)}},La=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Uf=class extends dt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Da=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Nf=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=ha(this.array[e*this.itemSize]);return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=ei(t),this}getY(e){let t=ha(this.array[e*this.itemSize+1]);return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=ei(t),this}getZ(e){let t=ha(this.array[e*this.itemSize+2]);return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=ei(t),this}getW(e){let t=ha(this.array[e*this.itemSize+3]);return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=ei(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this.array[e+2]=ei(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this.array[e+2]=ei(i),this.array[e+3]=ei(r),this}},Oe=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rv=0,Mi=new ft,Ku=new Ot,jr=new I,li=new Nn,ea=new Nn,An=new I,ct=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?Da:La)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(li.min,ea.min),li.expandByPoint(An),An.addVectors(li.max,ea.max),li.expandByPoint(An)):(li.expandByPoint(ea.min),li.expandByPoint(ea.max))}li.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)An.fromBufferAttribute(a,l),c&&(jr.fromBufferAttribute(e,l),An.add(jr)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new I,c[S]=new I;let l=new I,h=new I,f=new I,u=new ce,d=new ce,p=new ce,x=new I,g=new I;function m(S,M,w){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,w),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,w),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(D),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(D),a[S].add(x),a[M].add(x),a[w].add(x),c[S].add(g),c[M].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,M=_.length;S<M;++S){let w=_[S],D=w.start,U=w.count;for(let z=D,V=D+U;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new I,v=new I,A=new I,E=new I;function R(S){A.fromBufferAttribute(i,S),E.copy(A);let M=a[S];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(E,M);let D=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,D)}for(let S=0,M=_.length;S<M;++S){let w=_[S],D=w.start,U=w.count;for(let z=D,V=D+U;z<V;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new dt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cm=new ft,js=new Hs,Rc=new Rn,lm=new I,Cc=new I,Pc=new I,Ic=new I,Qu=new I,Lc=new I,hm=new I,Dc=new I,le=class extends Ot{constructor(e=new ct,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Qu.fromBufferAttribute(f,e),o?Lc.addScaledVector(Qu,h):Lc.addScaledVector(Qu.sub(t),h))}t.add(Lc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(Rc.containsPoint(js.origin)===!1&&(js.intersectSphere(Rc,lm)===null||js.origin.distanceToSquared(lm)>(e.far-e.near)**2))&&(cm.copy(r).invert(),js.copy(e.ray).applyMatrix4(cm),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let E=a.getX(v),R=a.getX(v+1),S=a.getX(v+2);i=Uc(this,m,e,n,l,h,f,E,R,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Uc(this,o,e,n,l,h,f,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let E=v,R=v+1,S=v+2;i=Uc(this,m,e,n,l,h,f,E,R,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;i=Uc(this,o,e,n,l,h,f,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Cv(s,e,t,n,i,r,o,a){let c;if(e.side===Dn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ps,a),c===null)return null;Dc.copy(a),Dc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Dc);return l<t.near||l>t.far?null:{distance:l,point:Dc.clone(),object:s}}function Uc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Cc),s.getVertexPosition(c,Pc),s.getVertexPosition(l,Ic);let h=Cv(s,e,t,n,Cc,Pc,Ic,hm);if(h){let f=new I;Xi.getBarycoord(hm,Cc,Pc,Ic,f),i&&(h.uv=Xi.getInterpolatedAttribute(i,a,c,l,f,new ce)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,c,l,f,new ce)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};Xi.getNormal(Cc,Pc,Ic,u.normal),h.face=u,h.barycoord=f}return h}var Wt=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function p(x,g,m,_,y,v,A,E,R,S,M){let w=v/R,D=A/S,U=v/2,z=A/2,V=E/2,ie=R+1,J=S+1,re=0,$=0,Q=new I;for(let se=0;se<J;se++){let fe=se*D-z;for(let Ge=0;Ge<ie;Ge++){let Ce=Ge*w-U;Q[x]=Ce*_,Q[g]=fe*y,Q[m]=V,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Ge/R),f.push(1-se/S),re+=1}}for(let se=0;se<S;se++)for(let fe=0;fe<R;fe++){let Ge=u+fe+ie*se,Ce=u+fe+ie*(se+1),K=u+(fe+1)+ie*(se+1),oe=u+(fe+1)+ie*se;c.push(Ge,Ce,oe),c.push(Ce,K,oe),$+=6}a.addGroup(d,$,M),d+=$,u+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _o(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yn(s){let e={};for(let t=0;t<s.length;t++){let n=_o(s[t]);for(let i in n)e[i]=n[i]}return e}function Pv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fg(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Ss={clone:_o,merge:Yn},Iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Cn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iv,this.fragmentShader=Lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=Pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new I,um=new ce,fm=new ce,mn=class extends yo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,um,fm),t.subVectors(fm,um)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,Jl=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(eo,to,e,t);i.layers=this.layers,this.add(i);let r=new mn(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new mn(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new mn(eo,to,e,t);a.layers=this.layers,this.add(a);let c=new mn(eo,to,e,t);c.layers=this.layers,this.add(c);let l=new mn(eo,to,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wr=class extends _n{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ms,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ni});r.uniforms.tEquirect.value=t;let o=new le(i,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=fn),new Jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ju=new I,Dv=new I,Uv=new St,Wi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ju.subVectors(n,t).cross(Dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ju),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Uv.getNormalMatrix(e),i=this.coplanarPoint(ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Rn,Nc=new I,br=class{constructor(e=new Wi,t=new Wi,n=new Wi,i=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],u=i[7],d=i[8],p=i[9],x=i[10],g=i[11],m=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,u-l,g-d,v-m).normalize(),n[1].setComponents(c+r,u+l,g+d,v+m).normalize(),n[2].setComponents(c+o,u+h,g+p,v+_).normalize(),n[3].setComponents(c-o,u-h,g-p,v-_).normalize(),n[4].setComponents(c-a,u-f,g-x,v-y).normalize(),t===Yi)n[5].setComponents(c+a,u+f,g+x,v+y).normalize();else if(t===Ca)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Nc.x=i.normal.x>0?e.max.x:e.min.x,Nc.y=i.normal.y>0?e.max.y:e.min.y,Nc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Nv(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var xs=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let y=0;y<l;y++){let v=y*f-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+l*m,v=_+l*(m+1),A=_+1+l*(m+1),E=_+1+l*m;d.push(y,v,E),d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bv=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r_=`#define PI 3.141592653589793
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
} // validated`,o_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a_=`vec3 transformedNormal = objectNormal;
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
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A_=`uniform bool receiveShadow;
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
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D_=`PhysicalMaterial material;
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
#endif`,U_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,F_=`#if defined( RE_IndirectDiffuse )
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X_=`#if defined( USE_POINTS_UV )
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
#endif`,q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,eM=`#define MATCAP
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
}`,tM=`#define NORMAL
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
}`,nM=`#define NORMAL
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
}`,iM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,rM=`#define STANDARD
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
}`,oM=`#define STANDARD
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
}`,aM=`#define TOON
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
}`,cM=`#define TOON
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
}`,lM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,fM=`uniform vec3 color;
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
}`,dM=`uniform float rotation;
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
}`,pM=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Fv,alphahash_pars_fragment:Bv,alphamap_fragment:zv,alphamap_pars_fragment:Ov,alphatest_fragment:Hv,alphatest_pars_fragment:kv,aomap_fragment:Vv,aomap_pars_fragment:Gv,batching_pars_vertex:Wv,batching_vertex:Xv,begin_vertex:qv,beginnormal_vertex:Yv,bsdfs:Zv,iridescence_fragment:Jv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:e_,color_fragment:t_,color_pars_fragment:n_,color_pars_vertex:i_,color_vertex:s_,common:r_,cube_uv_reflection_fragment:o_,defaultnormal_vertex:a_,displacementmap_pars_vertex:c_,displacementmap_vertex:l_,emissivemap_fragment:h_,emissivemap_pars_fragment:u_,colorspace_fragment:f_,colorspace_pars_fragment:d_,envmap_fragment:p_,envmap_common_pars_fragment:m_,envmap_pars_fragment:g_,envmap_pars_vertex:x_,envmap_physical_pars_fragment:R_,envmap_vertex:v_,fog_vertex:__,fog_pars_vertex:y_,fog_fragment:M_,fog_pars_fragment:w_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:S_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:T_,lights_pars_begin:A_,lights_toon_fragment:C_,lights_toon_pars_fragment:P_,lights_phong_fragment:I_,lights_phong_pars_fragment:L_,lights_physical_fragment:D_,lights_physical_pars_fragment:U_,lights_fragment_begin:N_,lights_fragment_maps:F_,lights_fragment_end:B_,logdepthbuf_fragment:z_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:k_,map_fragment:V_,map_pars_fragment:G_,map_particle_fragment:W_,map_particle_pars_fragment:X_,metalnessmap_fragment:q_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:Z_,morphcolor_vertex:J_,morphnormal_vertex:$_,morphtarget_pars_vertex:K_,morphtarget_vertex:Q_,normal_fragment_begin:j_,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:oy,clearcoat_pars_fragment:ay,iridescence_pars_fragment:cy,opaque_fragment:ly,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:fy,dithering_fragment:dy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:vy,shadowmap_vertex:_y,shadowmask_pars_fragment:yy,skinbase_vertex:My,skinning_pars_vertex:wy,skinning_vertex:by,skinnormal_vertex:Sy,specularmap_fragment:Ey,specularmap_pars_fragment:Ty,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Uy,background_vert:Ny,background_frag:Fy,backgroundCube_vert:By,backgroundCube_frag:zy,cube_vert:Oy,cube_frag:Hy,depth_vert:ky,depth_frag:Vy,distanceRGBA_vert:Gy,distanceRGBA_frag:Wy,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:$y,meshlambert_vert:Ky,meshlambert_frag:Qy,meshmatcap_vert:jy,meshmatcap_frag:eM,meshnormal_vert:tM,meshnormal_frag:nM,meshphong_vert:iM,meshphong_frag:sM,meshphysical_vert:rM,meshphysical_frag:oM,meshtoon_vert:aM,meshtoon_frag:cM,points_vert:lM,points_frag:hM,shadow_vert:uM,shadow_frag:fM,sprite_vert:dM,sprite_frag:pM},qe={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ui={basic:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ee(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Yn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Yn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ee(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Yn([qe.points,qe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Yn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Yn([qe.common,qe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Yn([qe.sprite,qe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:Yn([qe.common,qe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:Yn([qe.lights,qe.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Ui.physical={uniforms:Yn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Fc={r:0,b:0,g:0},tr=new Fn,mM=new ft;function gM(s,e,t,n,i,r,o){let a=new ee(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=p(_);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===Lo)?(h===void 0&&(h=new le(new Wt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:_o(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),tr.copy(y.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mM.makeRotationFromEuler(tr)),h.material.toneMapped=Lt.getTransfer(v.colorSpace)!==zt,(f!==v||u!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new xs(2,2),new Qt({name:"BackgroundMaterial",uniforms:_o(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Fc,fg(s)),n.buffers.color.setClear(Fc.r,Fc.g,Fc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g}}function xM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(w,D,U,z,V){let ie=!1,J=f(z,U,D);r!==J&&(r=J,l(r.object)),ie=d(w,z,U,V),ie&&p(w,z,U,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,v(w,D,U,z),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function f(w,D,U){let z=U.wireframe===!0,V=n[w.id];V===void 0&&(V={},n[w.id]=V);let ie=V[D.id];ie===void 0&&(ie={},V[D.id]=ie);let J=ie[z];return J===void 0&&(J=u(c()),ie[z]=J),J}function u(w){let D=[],U=[],z=[];for(let V=0;V<t;V++)D[V]=0,U[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,D,U,z){let V=r.attributes,ie=D.attributes,J=0,re=U.getAttributes();for(let $ in re)if(re[$].location>=0){let se=V[$],fe=ie[$];if(fe===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;J++}return r.attributesNum!==J||r.index!==z}function p(w,D,U,z){let V={},ie=D.attributes,J=0,re=U.getAttributes();for(let $ in re)if(re[$].location>=0){let se=ie[$];se===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(se=w.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),V[$]=fe,J++}r.attributes=V,r.attributesNum=J,r.index=z}function x(){let w=r.newAttributes;for(let D=0,U=w.length;D<U;D++)w[D]=0}function g(w){m(w,0)}function m(w,D){let U=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;U[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),V[w]!==D&&(s.vertexAttribDivisor(w,D),V[w]=D)}function _(){let w=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==w[U]&&(s.disableVertexAttribArray(U),D[U]=0)}function y(w,D,U,z,V,ie,J){J===!0?s.vertexAttribIPointer(w,D,U,V,ie):s.vertexAttribPointer(w,D,U,z,V,ie)}function v(w,D,U,z){x();let V=z.attributes,ie=U.getAttributes(),J=D.defaultAttributeValues;for(let re in ie){let $=ie[re];if($.location>=0){let Q=V[re];if(Q===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){let se=Q.normalized,fe=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;let Ce=Ge.buffer,K=Ge.type,oe=Ge.bytesPerElement,Pe=K===s.INT||K===s.UNSIGNED_INT||Q.gpuType===Jh;if(Q.isInterleavedBufferAttribute){let _e=Q.data,Ze=_e.stride,nt=Q.offset;if(_e.isInstancedInterleavedBuffer){for(let We=0;We<$.locationSize;We++)m($.location+We,_e.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let We=0;We<$.locationSize;We++)g($.location+We);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let We=0;We<$.locationSize;We++)y($.location+We,fe/$.locationSize,K,se,Ze*oe,(nt+fe/$.locationSize*We)*oe,Pe)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)m($.location+_e,Q.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<$.locationSize;_e++)g($.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let _e=0;_e<$.locationSize;_e++)y($.location+_e,fe/$.locationSize,K,se,fe*oe,fe/$.locationSize*_e*oe,Pe)}}else if(J!==void 0){let se=J[re];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv($.location,se);break;case 3:s.vertexAttrib3fv($.location,se);break;case 4:s.vertexAttrib4fv($.location,se);break;default:s.vertexAttrib1fv($.location,se)}}}}_()}function A(){S();for(let w in n){let D=n[w];for(let U in D){let z=D[U];for(let V in z)h(z[V].object),delete z[V];delete D[U]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let U in D){let z=D[U];for(let V in z)h(z[V].object),delete z[V];delete D[U]}delete n[w.id]}function R(w){for(let D in n){let U=n[D];if(U[w.id]===void 0)continue;let z=U[w.id];for(let V in z)h(z[V].object),delete z[V];delete U[w.id]}}function S(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function vM(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _M(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Ln&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let S=R===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ji&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ni&&!S)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function yM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Wi,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,v=m.clippingState||null;c.value=v,v=h(p,u,y,d);for(let A=0;A!==y;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function MM(s){let e=new WeakMap;function t(o,a){return a===wa?o.mapping=ms:a===ba&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wa||a===ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=class extends yo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ho=4,dm=[.125,.215,.35,.446,.526,.582],fr=20,ef=new ks,pm=new ee,tf=null,nf=0,sf=0,rf=!1,ur=(1+Math.sqrt(5))/2,no=1/ur,mm=[new I(-ur,no,0),new I(ur,no,0),new I(-no,0,ur),new I(no,0,ur),new I(0,ur,-no),new I(0,ur,no),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,sf),this._renderer.xr.enabled=rf,e.scissorTest=!1,Bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ri,format:Ln,colorSpace:Ur,depthBuffer:!1},i=gm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wM(r)),this._blurMaterial=bM(r,e,t)}return i}_compileMaterial(e){let t=new le(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,n,i){let a=new mn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(pm),h.toneMapping=fs,h.autoClear=!1;let d=new si({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),p=new le(new Wt,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(pm),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;Bc(i,_*y,m>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ms||e.mapping===Os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Bc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ef)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mm[(i-r-1)%mm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):fr;g>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fr}`);let m=[],_=0;for(let R=0;R<fr;++R){let S=R/x,M=Math.exp(-S*S/2);m.push(M),R===0?_+=M:R<g&&(_+=2*M)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let v=this._sizeLods[i],A=3*v*(i>y-ho?i-y+ho:0),E=4*(this._cubeSize-v);Bc(t,A,E,3*v,2*v),c.setRenderTarget(t),c.render(f,ef)}};function wM(s){let e=[],t=[],n=[],i=s,r=s-ho+1+dm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ho?c=dm[o-s+ho-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),y=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,S=E>2?0:-1,M=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];_.set(M,x*p*E),y.set(u,g*p*E);let w=[E,E,E,E,E,E];v.set(w,m*p*E)}let A=new ct;A.setAttribute("position",new dt(_,x)),A.setAttribute("uv",new dt(y,g)),A.setAttribute("faceIndex",new dt(v,m)),e.push(A),i>ho&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gm(s,e,t){let n=new gn(s,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bM(s,e,t){let n=new Float32Array(fr),i=new I(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ap(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function xm(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ap(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function vm(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ap(){return`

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
	`}function SM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wa||c===ba,h=c===ms||c===Os;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Sr(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Sr(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function EM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&la("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function TM(s,e,t,n){let i={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}u.removeEventListener("dispose",o),delete i[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],s.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],E=_[y+1],R=_[y+2];u.push(A,E,E,R,R,A)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,E=y+1,R=y+2;u.push(A,E,E,R,R,A)}}else return;let g=new(lg(u)?Da:La)(u,1);g.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function AM(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*o,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(u,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function RM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function CM(s,e,t){let n=new WeakMap,i=new Bt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*f),R=new xo(E,v,A,f);R.type=ni,R.needsUpdate=!0;let S=y*4;for(let w=0;w<f;w++){let D=g[w],U=m[w],z=_[w],V=v*A*4*w;for(let ie=0;ie<D.count;ie++){let J=ie*S;d===!0&&(i.fromBufferAttribute(D,ie),E[V+J+0]=i.x,E[V+J+1]=i.y,E[V+J+2]=i.z,E[V+J+3]=0),p===!0&&(i.fromBufferAttribute(U,ie),E[V+J+4]=i.x,E[V+J+5]=i.y,E[V+J+6]=i.z,E[V+J+7]=0),x===!0&&(i.fromBufferAttribute(z,ie),E[V+J+8]=i.x,E[V+J+9]=i.y,E[V+J+10]=i.z,E[V+J+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:R,size:new ce(v,A)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function PM(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ua=class extends _n{constructor(e,t,n,i,r,o,a,c,l,h=xr){if(h!==xr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xr&&(n=gs),n===void 0&&h===Mr&&(n=yr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pg=new _n,_m=new Ua(1,1),mg=new xo,gg=new Ia,xg=new wr,ym=[],Mm=[],wm=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);function Do(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ym[i];if(r===void 0&&(r=new Float32Array(i),ym[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nu(s,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function IM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),wn(t,e)}}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),wn(t,e)}}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),wn(t,e)}}function NM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,n))return;Sm.set(n),s.uniformMatrix2fv(this.addr,!1,Sm),wn(t,n)}}function FM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,n))return;bm.set(n),s.uniformMatrix3fv(this.addr,!1,bm),wn(t,n)}}function BM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,n))return;wm.set(n),s.uniformMatrix4fv(this.addr,!1,wm),wn(t,n)}}function zM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),wn(t,e)}}function HM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),wn(t,e)}}function kM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),wn(t,e)}}function VM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function GM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),wn(t,e)}}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),wn(t,e)}}function XM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),wn(t,e)}}function qM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(_m.compareFunction=rp,r=_m):r=pg,t.setTexture2D(e||r,i)}function YM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gg,i)}function ZM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xg,i)}function JM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mg,i)}function $M(s){switch(s){case 5126:return IM;case 35664:return LM;case 35665:return DM;case 35666:return UM;case 35674:return NM;case 35675:return FM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return OM;case 35668:case 35672:return HM;case 35669:case 35673:return kM;case 5125:return VM;case 36294:return GM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}function KM(s,e){s.uniform1fv(this.addr,e)}function QM(s,e){let t=Do(e,this.size,2);s.uniform2fv(this.addr,t)}function jM(s,e){let t=Do(e,this.size,3);s.uniform3fv(this.addr,t)}function e1(s,e){let t=Do(e,this.size,4);s.uniform4fv(this.addr,t)}function t1(s,e){let t=Do(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function n1(s,e){let t=Do(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function i1(s,e){let t=Do(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s1(s,e){s.uniform1iv(this.addr,e)}function r1(s,e){s.uniform2iv(this.addr,e)}function o1(s,e){s.uniform3iv(this.addr,e)}function a1(s,e){s.uniform4iv(this.addr,e)}function c1(s,e){s.uniform1uiv(this.addr,e)}function l1(s,e){s.uniform2uiv(this.addr,e)}function h1(s,e){s.uniform3uiv(this.addr,e)}function u1(s,e){s.uniform4uiv(this.addr,e)}function f1(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||pg,r[o])}function d1(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||gg,r[o])}function p1(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||xg,r[o])}function m1(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||mg,r[o])}function g1(s){switch(s){case 5126:return KM;case 35664:return QM;case 35665:return jM;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$M(t.type)}},Bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},of=/(\w+)(\])?(\[|\.)?/g;function Em(s,e){s.seq.push(e),s.map[e.id]=e}function x1(s,e,t){let n=s.name,i=n.length;for(of.lastIndex=0;;){let r=of.exec(n),o=of.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Em(t,l===void 0?new Ff(a,s,e):new Bf(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new zf(a),Em(t,f)),t=f}}}var po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);x1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Tm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var v1=37297,_1=0;function y1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new St;function M1(s){Lt._getMatrix(Am,Lt.workingColorSpace,s);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case sc:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+y1(s.getShaderSource(e),o)}else return i}function w1(s,e){let t=M1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(s,e){let t;switch(e){case Gh:t="Linear";break;case Wh:t="Reinhard";break;case Xh:t="Cineon";break;case qh:t="ACESFilmic";break;case Yh:t="AgX";break;case Io:t="Neutral";break;case Z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new I;function S1(){Lt.getLuminanceCoefficients(zc);let s=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function T1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ua(s){return s!==""}function Cm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(s){return s.replace(R1,P1)}var C1=new Map;function P1(s,e){let t=Rt[e];if(t===void 0){let n=C1.get(e);if(n!==void 0)t=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Of(t)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(s){return s.replace(I1,L1)}function L1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lm(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function U1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ms:case Os:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function F1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case q0:e="ENVMAP_BLENDING_MIX";break;case Y0:e="ENVMAP_BLENDING_ADD";break}return e}function B1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=D1(t),l=U1(t),h=N1(t),f=F1(t),u=B1(t),d=E1(t),p=T1(r),x=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ua).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(g=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?Rt.tonemapping_pars_fragment:"",t.toneMapping!==fs?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,w1("linearToOutputTexel",t.outputColorSpace),S1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=Of(o),o=Cm(o,t),o=Pm(o,t),a=Of(a),a=Cm(a,t),a=Pm(a,t),o=Im(o),a=Im(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,A=Tm(i,i.VERTEX_SHADER,y),E=Tm(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(D){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(A).trim(),V=i.getShaderInfoLog(E).trim(),ie=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ie=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,E);else{let re=Rm(i,A,"vertex"),$=Rm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+re+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||V==="")&&(J=!1);J&&(D.diagnostics={runnable:ie,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:V,prefix:m}})}i.deleteShader(A),i.deleteShader(E),S=new po(i,x),M=A1(i,x)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,v1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var O1=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kf(e),t.set(e,n)),n}},kf=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function H1(s,e,t,n,i,r,o){let a=new vo,c=new Hf,l=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,D,U,z){let V=U.fog,ie=z.geometry,J=M.isMeshStandardMaterial?U.environment:null,re=(M.isMeshStandardMaterial?t:e).get(M.envMap||J),$=re&&re.mapping===Lo?re.image.height:null,Q=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let se=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,fe=se!==void 0?se.length:0,Ge=0;ie.morphAttributes.position!==void 0&&(Ge=1),ie.morphAttributes.normal!==void 0&&(Ge=2),ie.morphAttributes.color!==void 0&&(Ge=3);let Ce,K,oe,Pe;if(Q){let W=Ui[Q];Ce=W.vertexShader,K=W.fragmentShader}else Ce=M.vertexShader,K=M.fragmentShader,c.update(M),oe=c.getVertexShaderID(M),Pe=c.getFragmentShaderID(M);let _e=s.getRenderTarget(),Ze=s.state.buffers.depth.getReversed(),nt=z.isInstancedMesh===!0,We=z.isBatchedMesh===!0,$e=!!M.map,he=!!M.matcap,ge=!!re,L=!!M.aoMap,Ve=!!M.lightMap,pe=!!M.bumpMap,Fe=!!M.normalMap,ve=!!M.displacementMap,Le=!!M.emissiveMap,Ue=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,X=M.clearcoat>0,ue=M.dispersion>0,me=M.iridescence>0,ae=M.sheen>0,Ye=M.transmission>0,He=b&&!!M.anisotropyMap,Je=X&&!!M.clearcoatMap,pt=X&&!!M.clearcoatNormalMap,we=X&&!!M.clearcoatRoughnessMap,C=me&&!!M.iridescenceMap,ne=me&&!!M.iridescenceThicknessMap,de=ae&&!!M.sheenColorMap,xe=ae&&!!M.sheenRoughnessMap,Ke=!!M.specularMap,Xe=!!M.specularColorMap,mt=!!M.specularIntensityMap,N=Ye&&!!M.transmissionMap,Se=Ye&&!!M.thicknessMap,Y=!!M.gradientMap,te=!!M.alphaMap,Me=M.alphaTest>0,De=!!M.alphaHash,it=!!M.extensions,Dt=fs;M.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Dt=s.toneMapping);let G={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:K,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:Pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:We,batchingColor:We&&z._colorsTexture!==null,instancing:nt,instancingColor:nt&&z.instanceColor!==null,instancingMorph:nt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ur,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:he,envMap:ge,envMapMode:ge&&re.mapping,envMapCubeUVHeight:$,aoMap:L,lightMap:Ve,bumpMap:pe,normalMap:Fe,displacementMap:u&&ve,emissiveMap:Le,normalMapObjectSpace:Fe&&M.normalMapType===tg,normalMapTangentSpace:Fe&&M.normalMapType===Ws,metalnessMap:Ue,roughnessMap:P,anisotropy:b,anisotropyMap:He,clearcoat:X,clearcoatMap:Je,clearcoatNormalMap:pt,clearcoatRoughnessMap:we,dispersion:ue,iridescence:me,iridescenceMap:C,iridescenceThicknessMap:ne,sheen:ae,sheenColorMap:de,sheenRoughnessMap:xe,specularMap:Ke,specularColorMap:Xe,specularIntensityMap:mt,transmission:Ye,transmissionMap:N,thicknessMap:Se,gradientMap:Y,opaque:M.transparent===!1&&M.blending===gr&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:Me,alphaHash:De,combine:M.combine,mapUv:$e&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:Ve&&x(M.lightMap.channel),bumpMapUv:pe&&x(M.bumpMap.channel),normalMapUv:Fe&&x(M.normalMap.channel),displacementMapUv:ve&&x(M.displacementMap.channel),emissiveMapUv:Le&&x(M.emissiveMap.channel),metalnessMapUv:Ue&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:He&&x(M.anisotropyMap.channel),clearcoatMapUv:Je&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:C&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Ke&&x(M.specularMap.channel),specularColorMapUv:Xe&&x(M.specularColorMap.channel),specularIntensityMapUv:mt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:te&&x(M.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(Fe||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ie.attributes.uv&&($e||te),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ze,skinning:z.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&Lt.getTransfer(M.map.colorSpace)===zt,decodeVideoTextureEmissive:Le&&M.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(M.emissiveMap.colorSpace)===zt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:it&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&M.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return G.vertexUv1s=l.has(1),G.vertexUv2s=l.has(2),G.vertexUv3s=l.has(3),l.clear(),G}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)w.push(D),w.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=p[M.type],D;if(w){let U=Ui[w];D=Ss.clone(U.uniforms)}else D=M.uniforms;return D}function A(M,w){let D;for(let U=0,z=h.length;U<z;U++){let V=h[U];if(V.cacheKey===w){D=V,++D.usedTimes;break}}return D===void 0&&(D=new z1(s,w,M,r),h.push(D)),D}function E(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:S}}function k1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function V1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Um(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,u,d,p,x,g){let m=s[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},s[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),e++,m}function a(f,u,d,p,x,g){let m=o(f,u,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(f,u,d,p,x,g){let m=o(f,u,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(f,u){t.length>1&&t.sort(f||V1),n.length>1&&n.sort(u||Dm),i.length>1&&i.sort(u||Dm)}function h(){for(let f=e,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function G1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Um,s.set(n,[o])):i>=r.length?(o=new Um,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function W1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ee};break;case"SpotLight":t={position:new I,direction:new I,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function X1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var q1=0;function Y1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Z1(s){let e=new W1,t=X1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new ft,o=new ft;function a(l){let h=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,A=0,E=0,R=0;l.sort(Y1);for(let M=0,w=l.length;M<w;M++){let D=l[M],U=D.color,z=D.intensity,V=D.distance,ie=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*z,f+=U.g*z,u+=U.b*z;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],z);R++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,$=t.get(D);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=ie,n.directionalShadowMatrix[d]=D.shadow.matrix,_++}n.directional[d]=J,d++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(U).multiplyScalar(z),J.distance=V,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[x]=J;let re=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,re.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=re.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=ie,v++}x++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(U).multiplyScalar(z),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=J,g++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let re=D.shadow,$=t.get(D);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,$.shadowCameraNear=re.camera.near,$.shadowCameraFar=re.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=D.shadow.matrix,y++}n.point[p]=J,p++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(z),J.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[m]=J,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==A||S.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,S.directionalLength=d,S.pointLength=p,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=A,S.numLightProbes=R,n.version=q1++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let y=l[m];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Nm(s){let e=new Z1(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function J1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Nm(s),e.set(i,[a])):r>=o.length?(a=new Nm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Na=class extends Cn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function Q1(s,e,t){let n=new br,i=new ce,r=new ce,o=new Bt,a=new Na({depthPacking:eg}),c=new Fa,l={},h=t.maxTextureSize,f={[ps]:Dn,[Dn]:ps,[Kt]:Kt},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:$1,fragmentShader:K1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let m=this.type;this.render=function(E,R,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Ni),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=m!==Gi&&this.type===Gi,V=m===Gi&&this.type!==Gi;for(let ie=0,J=E.length;ie<J;ie++){let re=E[ie],$=re.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let Q=$.getFrameExtents();if(i.multiply(Q),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,$.mapSize.y=r.y)),$.map===null||z===!0||V===!0){let fe=this.type!==Gi?{minFilter:Un,magFilter:Un}:{};$.map!==null&&$.map.dispose(),$.map=new gn(i.x,i.y,fe),$.map.texture.name=re.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let se=$.getViewportCount();for(let fe=0;fe<se;fe++){let Ge=$.getViewport(fe);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),U.viewport(o),$.updateMatrices(re,fe),n=$.getFrustum(),v(R,S,$.camera,re,this.type)}$.isPointLightShadow!==!0&&this.type===Gi&&_($,S),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,w,D)};function _(E,R){let S=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,S,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,S,d,x,null)}function y(E,R,S,M){let w=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)w=D;else if(w=S.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=w.uuid,z=R.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let ie=V[z];ie===void 0&&(ie=w.clone(),V[z]=ie,R.addEventListener("dispose",A)),w=ie}if(w.visible=R.visible,w.wireframe=R.wireframe,M===Gi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:f[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=s.properties.get(w);U.light=S}return w}function v(E,R,S,M,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let z=e.update(E),V=E.material;if(Array.isArray(V)){let ie=z.groups;for(let J=0,re=ie.length;J<re;J++){let $=ie[J],Q=V[$.materialIndex];if(Q&&Q.visible){let se=y(E,Q,M,w);E.onBeforeShadow(s,E,R,S,z,se,$),s.renderBufferDirect(S,null,z,se,E,$),E.onAfterShadow(s,E,R,S,z,se,$)}}}else if(V.visible){let ie=y(E,V,M,w);E.onBeforeShadow(s,E,R,S,z,ie,null),s.renderBufferDirect(S,null,z,ie,E,null),E.onAfterShadow(s,E,R,S,z,ie,null)}}let U=E.children;for(let z=0,V=U.length;z<V;z++)v(U[z],R,S,M,w)}function A(E){E.target.removeEventListener("dispose",A);for(let S in l){let M=l[S],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var j1={[dl]:pl,[ml]:vl,[gl]:_l,[_r]:xl,[pl]:dl,[vl]:ml,[_l]:gl,[xl]:_r};function ew(s,e){function t(){let N=!1,Se=new Bt,Y=null,te=new Bt(0,0,0,0);return{setMask:function(Me){Y!==Me&&!N&&(s.colorMask(Me,Me,Me,Me),Y=Me)},setLocked:function(Me){N=Me},setClear:function(Me,De,it,Dt,G){G===!0&&(Me*=Dt,De*=Dt,it*=Dt),Se.set(Me,De,it,Dt),te.equals(Se)===!1&&(s.clearColor(Me,De,it,Dt),te.copy(Se))},reset:function(){N=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let N=!1,Se=!1,Y=null,te=null,Me=null;return{setReversed:function(De){if(Se!==De){let it=e.get("EXT_clip_control");Se?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Me;Me=null,this.setClear(Dt)}Se=De},getReversed:function(){return Se},setTest:function(De){De?_e(s.DEPTH_TEST):Ze(s.DEPTH_TEST)},setMask:function(De){Y!==De&&!N&&(s.depthMask(De),Y=De)},setFunc:function(De){if(Se&&(De=j1[De]),te!==De){switch(De){case dl:s.depthFunc(s.NEVER);break;case pl:s.depthFunc(s.ALWAYS);break;case ml:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case xl:s.depthFunc(s.GEQUAL);break;case vl:s.depthFunc(s.GREATER);break;case _l:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=De}},setLocked:function(De){N=De},setClear:function(De){Me!==De&&(Se&&(De=1-De),s.clearDepth(De),Me=De)},reset:function(){N=!1,Y=null,te=null,Me=null,Se=!1}}}function i(){let N=!1,Se=null,Y=null,te=null,Me=null,De=null,it=null,Dt=null,G=null;return{setTest:function(W){N||(W?_e(s.STENCIL_TEST):Ze(s.STENCIL_TEST))},setMask:function(W){Se!==W&&!N&&(s.stencilMask(W),Se=W)},setFunc:function(W,Be,ke){(Y!==W||te!==Be||Me!==ke)&&(s.stencilFunc(W,Be,ke),Y=W,te=Be,Me=ke)},setOp:function(W,Be,ke){(De!==W||it!==Be||Dt!==ke)&&(s.stencilOp(W,Be,ke),De=W,it=Be,Dt=ke)},setLocked:function(W){N=W},setClear:function(W){G!==W&&(s.clearStencil(W),G=W)},reset:function(){N=!1,Se=null,Y=null,te=null,Me=null,De=null,it=null,Dt=null,G=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,E=null,R=new ee(0,0,0),S=0,M=!1,w=null,D=null,U=null,z=null,V=null,ie=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,re=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),J=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=re>=2);let Q=null,se={},fe=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),Ce=new Bt().fromArray(fe),K=new Bt().fromArray(Ge);function oe(N,Se,Y,te){let Me=new Uint8Array(4),De=s.createTexture();s.bindTexture(N,De),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<Y;it++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(Se+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return De}let Pe={};Pe[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(s.DEPTH_TEST),o.setFunc(_r),pe(!1),Fe(wf),_e(s.CULL_FACE),L(Ni);function _e(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ze(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function nt(N,Se){return f[N]!==Se?(s.bindFramebuffer(N,Se),f[N]=Se,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Se),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function We(N,Se){let Y=d,te=!1;if(N){Y=u.get(Se),Y===void 0&&(Y=[],u.set(Se,Y));let Me=N.textures;if(Y.length!==Me.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let De=0,it=Me.length;De<it;De++)Y[De]=s.COLOR_ATTACHMENT0+De;Y.length=Me.length,te=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,te=!0);te&&s.drawBuffers(Y)}function $e(N){return p!==N?(s.useProgram(N),p=N,!0):!1}let he={[Bs]:s.FUNC_ADD,[C0]:s.FUNC_SUBTRACT,[P0]:s.FUNC_REVERSE_SUBTRACT};he[I0]=s.MIN,he[L0]=s.MAX;let ge={[D0]:s.ZERO,[U0]:s.ONE,[N0]:s.SRC_COLOR,[ul]:s.SRC_ALPHA,[k0]:s.SRC_ALPHA_SATURATE,[O0]:s.DST_COLOR,[B0]:s.DST_ALPHA,[F0]:s.ONE_MINUS_SRC_COLOR,[fl]:s.ONE_MINUS_SRC_ALPHA,[H0]:s.ONE_MINUS_DST_COLOR,[z0]:s.ONE_MINUS_DST_ALPHA,[V0]:s.CONSTANT_COLOR,[G0]:s.ONE_MINUS_CONSTANT_COLOR,[W0]:s.CONSTANT_ALPHA,[X0]:s.ONE_MINUS_CONSTANT_ALPHA};function L(N,Se,Y,te,Me,De,it,Dt,G,W){if(N===Ni){x===!0&&(Ze(s.BLEND),x=!1);return}if(x===!1&&(_e(s.BLEND),x=!0),N!==R0){if(N!==g||W!==M){if((m!==Bs||v!==Bs)&&(s.blendEquation(s.FUNC_ADD),m=Bs,v=Bs),W)switch(N){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zs:s.blendFunc(s.ONE,s.ONE);break;case bf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,A=null,E=null,R.set(0,0,0),S=0,g=N,M=W}return}Me=Me||Se,De=De||Y,it=it||te,(Se!==m||Me!==v)&&(s.blendEquationSeparate(he[Se],he[Me]),m=Se,v=Me),(Y!==_||te!==y||De!==A||it!==E)&&(s.blendFuncSeparate(ge[Y],ge[te],ge[De],ge[it]),_=Y,y=te,A=De,E=it),(Dt.equals(R)===!1||G!==S)&&(s.blendColor(Dt.r,Dt.g,Dt.b,G),R.copy(Dt),S=G),g=N,M=!1}function Ve(N,Se){N.side===Kt?Ze(s.CULL_FACE):_e(s.CULL_FACE);let Y=N.side===Dn;Se&&(Y=!Y),pe(Y),N.blending===gr&&N.transparent===!1?L(Ni):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let te=N.stencilWrite;a.setTest(te),te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){w!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),w=N)}function Fe(N){N!==T0?(_e(s.CULL_FACE),N!==D&&(N===wf?s.cullFace(s.BACK):N===A0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ze(s.CULL_FACE),D=N}function ve(N){N!==U&&(J&&s.lineWidth(N),U=N)}function Le(N,Se,Y){N?(_e(s.POLYGON_OFFSET_FILL),(z!==Se||V!==Y)&&(s.polygonOffset(Se,Y),z=Se,V=Y)):Ze(s.POLYGON_OFFSET_FILL)}function Ue(N){N?_e(s.SCISSOR_TEST):Ze(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+ie-1),Q!==N&&(s.activeTexture(N),Q=N)}function b(N,Se,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+ie-1:Y=Q);let te=se[Y];te===void 0&&(te={type:void 0,texture:void 0},se[Y]=te),(te.type!==N||te.texture!==Se)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(N,Se||Pe[N]),te.type=N,te.texture=Se)}function X(){let N=se[Q];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function C(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(N){Ce.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ce.copy(N))}function xe(N){K.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Ke(N,Se){let Y=l.get(Se);Y===void 0&&(Y=new WeakMap,l.set(Se,Y));let te=Y.get(N);te===void 0&&(te=s.getUniformBlockIndex(Se,N.name),Y.set(N,te))}function Xe(N,Se){let te=l.get(Se).get(N);c.get(Se)!==te&&(s.uniformBlockBinding(Se,te,N.__bindingPointIndex),c.set(Se,te))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,se={},f={},u=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,E=null,R=new ee(0,0,0),S=0,M=!1,w=null,D=null,U=null,z=null,V=null,Ce.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Ze,bindFramebuffer:nt,drawBuffers:We,useProgram:$e,setBlending:L,setMaterial:Ve,setFlipSided:pe,setCullFace:Fe,setLineWidth:ve,setPolygonOffset:Le,setScissorTest:Ue,activeTexture:P,bindTexture:b,unbindTexture:X,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:C,texImage3D:ne,updateUBOMapping:Ke,uniformBlockBinding:Xe,texStorage2D:pt,texStorage3D:we,texSubImage2D:ae,texSubImage3D:Ye,compressedTexSubImage2D:He,compressedTexSubImage3D:Je,scissor:de,viewport:xe,reset:mt}}function tw(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function nw(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function iw(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Vf(s,e,t,n){let i=sw(n);switch(t){case Qd:return s*e;case ep:return s*e;case tp:return s*e*2;case Qh:return s*e/i.components*i.byteLength;case ic:return s*e/i.components*i.byteLength;case np:return s*e*2/i.components*i.byteLength;case jh:return s*e*2/i.components*i.byteLength;case jd:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case eu:return s*e*4/i.components*i.byteLength;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(s,16)*Math.max(e,8)/4;case yl:case wl:return Math.max(s,8)*Math.max(e,8)/2;case Sl:case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xa:case kl:case Vl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ip:case Gl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sw(s){switch(s){case Ji:case Jd:return{byteLength:1,components:1};case mo:case $d:case ri:return{byteLength:2,components:1};case $h:case Kh:return{byteLength:2,components:4};case gs:case Jh:case ni:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var rw={contain:tw,cover:nw,fill:iw,getByteLength:Vf};function ow(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,b){return d?new OffscreenCanvas(P,b):Pa("canvas")}function x(P,b,X){let ue=1,me=Ue(P);if((me.width>X||me.height>X)&&(ue=X/Math.max(me.width,me.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(ue*me.width),Ye=Math.floor(ue*me.height);f===void 0&&(f=p(ae,Ye));let He=b?p(ae,Ye):f;return He.width=ae,He.height=Ye,He.getContext("2d").drawImage(P,0,0,ae,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Ye+")."),He}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,X,ue,me=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ae=b;if(b===s.RED&&(X===s.FLOAT&&(ae=s.R32F),X===s.HALF_FLOAT&&(ae=s.R16F),X===s.UNSIGNED_BYTE&&(ae=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ae=s.R8UI),X===s.UNSIGNED_SHORT&&(ae=s.R16UI),X===s.UNSIGNED_INT&&(ae=s.R32UI),X===s.BYTE&&(ae=s.R8I),X===s.SHORT&&(ae=s.R16I),X===s.INT&&(ae=s.R32I)),b===s.RG&&(X===s.FLOAT&&(ae=s.RG32F),X===s.HALF_FLOAT&&(ae=s.RG16F),X===s.UNSIGNED_BYTE&&(ae=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ae=s.RG8UI),X===s.UNSIGNED_SHORT&&(ae=s.RG16UI),X===s.UNSIGNED_INT&&(ae=s.RG32UI),X===s.BYTE&&(ae=s.RG8I),X===s.SHORT&&(ae=s.RG16I),X===s.INT&&(ae=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),X===s.UNSIGNED_INT&&(ae=s.RGB32UI),X===s.BYTE&&(ae=s.RGB8I),X===s.SHORT&&(ae=s.RGB16I),X===s.INT&&(ae=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),X===s.UNSIGNED_INT&&(ae=s.RGBA32UI),X===s.BYTE&&(ae=s.RGBA8I),X===s.SHORT&&(ae=s.RGBA16I),X===s.INT&&(ae=s.RGBA32I)),b===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),b===s.RGBA){let Ye=me?sc:Lt.getTransfer(ue);X===s.FLOAT&&(ae=s.RGBA32F),X===s.HALF_FLOAT&&(ae=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ae=Ye===zt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(P,b){let X;return P?b===null||b===gs||b===yr?X=s.DEPTH24_STENCIL8:b===ni?X=s.DEPTH32F_STENCIL8:b===mo&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gs||b===yr?X=s.DEPTH_COMPONENT24:b===ni?X=s.DEPTH_COMPONENT32F:b===mo&&(X=s.DEPTH_COMPONENT16),X}function A(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){let b=P.target;b.removeEventListener("dispose",E),S(b),b.isVideoTexture&&h.delete(b)}function R(P){let b=P.target;b.removeEventListener("dispose",R),w(b)}function S(P){let b=n.get(P);if(b.__webglInit===void 0)return;let X=P.source,ue=u.get(X);if(ue){let me=ue[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&M(P),Object.keys(ue).length===0&&u.delete(X)}n.remove(P)}function M(P){let b=n.get(P);s.deleteTexture(b.__webglTexture);let X=P.source,ue=u.get(X);delete ue[b.__cacheKey],o.memory.textures--}function w(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(b.__webglFramebuffer[ue]))for(let me=0;me<b.__webglFramebuffer[ue].length;me++)s.deleteFramebuffer(b.__webglFramebuffer[ue][me]);else s.deleteFramebuffer(b.__webglFramebuffer[ue]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ue])}else{if(Array.isArray(b.__webglFramebuffer))for(let ue=0;ue<b.__webglFramebuffer.length;ue++)s.deleteFramebuffer(b.__webglFramebuffer[ue]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ue=0;ue<b.__webglColorRenderbuffer.length;ue++)b.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ue]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=P.textures;for(let ue=0,me=X.length;ue<me;ue++){let ae=n.get(X[ue]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(X[ue])}n.remove(P)}let D=0;function U(){D=0}function z(){let P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function V(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function ie(P,b){let X=n.get(P);if(P.isVideoTexture&&ve(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let ue=P.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,P,b);return}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function J(P,b){let X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function re(P,b){let X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,b);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function $(P,b){let X=n.get(P);if(P.version>0&&X.__version!==P.version){oe(X,P,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}let Q={[Sa]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},se={[Un]:s.NEAREST,[Zd]:s.NEAREST_MIPMAP_NEAREST,[co]:s.NEAREST_MIPMAP_LINEAR,[fn]:s.LINEAR,[fa]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},fe={[ng]:s.NEVER,[cg]:s.ALWAYS,[ig]:s.LESS,[rp]:s.LEQUAL,[sg]:s.EQUAL,[ag]:s.GEQUAL,[rg]:s.GREATER,[og]:s.NOTEQUAL};function Ge(P,b){if(b.type===ni&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===fa||b.magFilter===co||b.magFilter===qi||b.minFilter===fn||b.minFilter===fa||b.minFilter===co||b.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Q[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Q[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Q[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,se[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Un||b.minFilter!==co&&b.minFilter!==qi||b.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));let ue=b.source,me=u.get(ue);me===void 0&&(me={},u.set(ue,me));let ae=V(b);if(ae!==P.__cacheKey){me[ae]===void 0&&(me[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),me[ae].usedTimes++;let Ye=me[P.__cacheKey];Ye!==void 0&&(me[P.__cacheKey].usedTimes--,Ye.usedTimes===0&&M(b)),P.__cacheKey=ae,P.__webglTexture=me[ae].texture}return X}function K(P,b,X){let ue=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=s.TEXTURE_3D);let me=Ce(P,b),ae=b.source;t.bindTexture(ue,P.__webglTexture,s.TEXTURE0+X);let Ye=n.get(ae);if(ae.version!==Ye.__version||me===!0){t.activeTexture(s.TEXTURE0+X);let He=Lt.getPrimaries(Lt.workingColorSpace),Je=b.colorSpace===cs?null:Lt.getPrimaries(b.colorSpace),pt=b.colorSpace===cs||He===Je?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let we=x(b.image,!1,i.maxTextureSize);we=Le(b,we);let C=r.convert(b.format,b.colorSpace),ne=r.convert(b.type),de=y(b.internalFormat,C,ne,b.colorSpace,b.isVideoTexture);Ge(ue,b);let xe,Ke=b.mipmaps,Xe=b.isVideoTexture!==!0,mt=Ye.__version===void 0||me===!0,N=ae.dataReady,Se=A(b,we);if(b.isDepthTexture)de=v(b.format===Mr,b.type),mt&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,de,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,de,we.width,we.height,0,C,ne,null));else if(b.isDataTexture)if(Ke.length>0){Xe&&mt&&t.texStorage2D(s.TEXTURE_2D,Se,de,Ke[0].width,Ke[0].height);for(let Y=0,te=Ke.length;Y<te;Y++)xe=Ke[Y],Xe?N&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,C,ne,xe.data):t.texImage2D(s.TEXTURE_2D,Y,de,xe.width,xe.height,0,C,ne,xe.data);b.generateMipmaps=!1}else Xe?(mt&&t.texStorage2D(s.TEXTURE_2D,Se,de,we.width,we.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,C,ne,we.data)):t.texImage2D(s.TEXTURE_2D,0,de,we.width,we.height,0,C,ne,we.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,de,Ke[0].width,Ke[0].height,we.depth);for(let Y=0,te=Ke.length;Y<te;Y++)if(xe=Ke[Y],b.format!==Ln)if(C!==null)if(Xe){if(N)if(b.layerUpdates.size>0){let Me=Vf(xe.width,xe.height,b.format,b.type);for(let De of b.layerUpdates){let it=xe.data.subarray(De*Me/xe.data.BYTES_PER_ELEMENT,(De+1)*Me/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,De,xe.width,xe.height,1,C,it)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,we.depth,C,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,de,xe.width,xe.height,we.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,we.depth,C,ne,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,de,xe.width,xe.height,we.depth,0,C,ne,xe.data)}else{Xe&&mt&&t.texStorage2D(s.TEXTURE_2D,Se,de,Ke[0].width,Ke[0].height);for(let Y=0,te=Ke.length;Y<te;Y++)xe=Ke[Y],b.format!==Ln?C!==null?Xe?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,C,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,de,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?N&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,C,ne,xe.data):t.texImage2D(s.TEXTURE_2D,Y,de,xe.width,xe.height,0,C,ne,xe.data)}else if(b.isDataArrayTexture)if(Xe){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,de,we.width,we.height,we.depth),N)if(b.layerUpdates.size>0){let Y=Vf(we.width,we.height,b.format,b.type);for(let te of b.layerUpdates){let Me=we.data.subarray(te*Y/we.data.BYTES_PER_ELEMENT,(te+1)*Y/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,we.width,we.height,1,C,ne,Me)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,C,ne,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,de,we.width,we.height,we.depth,0,C,ne,we.data);else if(b.isData3DTexture)Xe?(mt&&t.texStorage3D(s.TEXTURE_3D,Se,de,we.width,we.height,we.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,C,ne,we.data)):t.texImage3D(s.TEXTURE_3D,0,de,we.width,we.height,we.depth,0,C,ne,we.data);else if(b.isFramebufferTexture){if(mt)if(Xe)t.texStorage2D(s.TEXTURE_2D,Se,de,we.width,we.height);else{let Y=we.width,te=we.height;for(let Me=0;Me<Se;Me++)t.texImage2D(s.TEXTURE_2D,Me,de,Y,te,0,C,ne,null),Y>>=1,te>>=1}}else if(Ke.length>0){if(Xe&&mt){let Y=Ue(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Se,de,Y.width,Y.height)}for(let Y=0,te=Ke.length;Y<te;Y++)xe=Ke[Y],Xe?N&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,C,ne,xe):t.texImage2D(s.TEXTURE_2D,Y,de,C,ne,xe);b.generateMipmaps=!1}else if(Xe){if(mt){let Y=Ue(we);t.texStorage2D(s.TEXTURE_2D,Se,de,Y.width,Y.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,C,ne,we)}else t.texImage2D(s.TEXTURE_2D,0,de,C,ne,we);g(b)&&m(ue),Ye.__version=ae.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function oe(P,b,X){if(b.image.length!==6)return;let ue=Ce(P,b),me=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);let ae=n.get(me);if(me.version!==ae.__version||ue===!0){t.activeTexture(s.TEXTURE0+X);let Ye=Lt.getPrimaries(Lt.workingColorSpace),He=b.colorSpace===cs?null:Lt.getPrimaries(b.colorSpace),Je=b.colorSpace===cs||Ye===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,C=[];for(let te=0;te<6;te++)!pt&&!we?C[te]=x(b.image[te],!0,i.maxCubemapSize):C[te]=we?b.image[te].image:b.image[te],C[te]=Le(b,C[te]);let ne=C[0],de=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Ke=y(b.internalFormat,de,xe,b.colorSpace),Xe=b.isVideoTexture!==!0,mt=ae.__version===void 0||ue===!0,N=me.dataReady,Se=A(b,ne);Ge(s.TEXTURE_CUBE_MAP,b);let Y;if(pt){Xe&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ke,ne.width,ne.height);for(let te=0;te<6;te++){Y=C[te].mipmaps;for(let Me=0;Me<Y.length;Me++){let De=Y[Me];b.format!==Ln?de!==null?Xe?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,De.width,De.height,de,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,Ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,De.width,De.height,de,xe,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,Ke,De.width,De.height,0,de,xe,De.data)}}}else{if(Y=b.mipmaps,Xe&&mt){Y.length>0&&Se++;let te=Ue(C[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ke,te.width,te.height)}for(let te=0;te<6;te++)if(we){Xe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,C[te].width,C[te].height,de,xe,C[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,C[te].width,C[te].height,0,de,xe,C[te].data);for(let Me=0;Me<Y.length;Me++){let it=Y[Me].image[te].image;Xe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,it.width,it.height,de,xe,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,Ke,it.width,it.height,0,de,xe,it.data)}}else{Xe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,de,xe,C[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,de,xe,C[te]);for(let Me=0;Me<Y.length;Me++){let De=Y[Me];Xe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,de,xe,De.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,Ke,de,xe,De.image[te])}}}g(b)&&m(s.TEXTURE_CUBE_MAP),ae.__version=me.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Pe(P,b,X,ue,me,ae){let Ye=r.convert(X.format,X.colorSpace),He=r.convert(X.type),Je=y(X.internalFormat,Ye,He,X.colorSpace),pt=n.get(b),we=n.get(X);if(we.__renderTarget=b,!pt.__hasExternalTextures){let C=Math.max(1,b.width>>ae),ne=Math.max(1,b.height>>ae);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,Je,C,ne,b.depth,0,Ye,He,null):t.texImage2D(me,ae,Je,C,ne,0,Ye,He,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Fe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,me,we.__webglTexture,0,pe(b)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,me,we.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(P,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){let ue=b.depthTexture,me=ue&&ue.isDepthTexture?ue.type:null,ae=v(b.stencilBuffer,me),Ye=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=pe(b);Fe(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ae,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ae,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ae,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ye,s.RENDERBUFFER,P)}else{let ue=b.textures;for(let me=0;me<ue.length;me++){let ae=ue[me],Ye=r.convert(ae.format,ae.colorSpace),He=r.convert(ae.type),Je=y(ae.internalFormat,Ye,He,ae.colorSpace),pt=pe(b);X&&Fe(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,Je,b.width,b.height):Fe(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,Je,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Je,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ze(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=n.get(b.depthTexture);ue.__renderTarget=b,(!ue.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ie(b.depthTexture,0);let me=ue.__webglTexture,ae=pe(b);if(b.depthTexture.format===xr)Fe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(b.depthTexture.format===Mr)Fe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function nt(P){let b=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",me)};ue.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ue}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ze(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=s.createRenderbuffer(),_e(b.__webglDepthbuffer[ue],P,!1);else{let me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),_e(b.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(P,b,X){let ue=n.get(P);b!==void 0&&Pe(ue.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&nt(P)}function $e(P){let b=P.texture,X=n.get(P),ue=n.get(b);P.addEventListener("dispose",R);let me=P.textures,ae=P.isWebGLCubeRenderTarget===!0,Ye=me.length>1;if(Ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=b.version,o.memory.textures++),ae){X.__webglFramebuffer=[];for(let He=0;He<6;He++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[He]=[];for(let Je=0;Je<b.mipmaps.length;Je++)X.__webglFramebuffer[He][Je]=s.createFramebuffer()}else X.__webglFramebuffer[He]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let He=0;He<b.mipmaps.length;He++)X.__webglFramebuffer[He]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ye)for(let He=0,Je=me.length;He<Je;He++){let pt=n.get(me[He]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Fe(P)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let He=0;He<me.length;He++){let Je=me[He];X.__webglColorRenderbuffer[He]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[He]);let pt=r.convert(Je.format,Je.colorSpace),we=r.convert(Je.type),C=y(Je.internalFormat,pt,we,Je.colorSpace,P.isXRRenderTarget===!0),ne=pe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,C,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,X.__webglColorRenderbuffer[He])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),Ge(s.TEXTURE_CUBE_MAP,b);for(let He=0;He<6;He++)if(b.mipmaps&&b.mipmaps.length>0)for(let Je=0;Je<b.mipmaps.length;Je++)Pe(X.__webglFramebuffer[He][Je],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Je);else Pe(X.__webglFramebuffer[He],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);g(b)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let He=0,Je=me.length;He<Je;He++){let pt=me[He],we=n.get(pt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),Ge(s.TEXTURE_2D,pt),Pe(X.__webglFramebuffer,P,pt,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,0),g(pt)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let He=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(He=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(He,ue.__webglTexture),Ge(He,b),b.mipmaps&&b.mipmaps.length>0)for(let Je=0;Je<b.mipmaps.length;Je++)Pe(X.__webglFramebuffer[Je],P,b,s.COLOR_ATTACHMENT0,He,Je);else Pe(X.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,He,0);g(b)&&m(He),t.unbindTexture()}P.depthBuffer&&nt(P)}function he(P){let b=P.textures;for(let X=0,ue=b.length;X<ue;X++){let me=b[X];if(g(me)){let ae=_(P),Ye=n.get(me).__webglTexture;t.bindTexture(ae,Ye),m(ae),t.unbindTexture()}}}let ge=[],L=[];function Ve(P){if(P.samples>0){if(Fe(P)===!1){let b=P.textures,X=P.width,ue=P.height,me=s.COLOR_BUFFER_BIT,ae=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=n.get(P),He=b.length>1;if(He)for(let Je=0;Je<b.length;Je++)t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Je,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Je,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Je=0;Je<b.length;Je++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),He){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Je]);let pt=n.get(b[Je]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pt,0)}s.blitFramebuffer(0,0,X,ue,0,0,X,ue,me,s.NEAREST),c===!0&&(ge.length=0,L.length=0,ge.push(s.COLOR_ATTACHMENT0+Je),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push(ae),L.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),He)for(let Je=0;Je<b.length;Je++){t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Je,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Je]);let pt=n.get(b[Je]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Je,s.TEXTURE_2D,pt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pe(P){return Math.min(i.maxSamples,P.samples)}function Fe(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Le(P,b){let X=P.colorSpace,ue=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Ur&&X!==cs&&(Lt.getTransfer(X)===zt?(ue!==Ln||me!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=ie,this.setTexture2DArray=J,this.setTexture3D=re,this.setTextureCube=$,this.rebindTextures=We,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Fe}function vg(s,e){function t(n,i=cs){let r,o=Lt.getTransfer(i);if(n===Ji)return s.UNSIGNED_BYTE;if(n===$h)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Kh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jd)return s.BYTE;if(n===$d)return s.SHORT;if(n===mo)return s.UNSIGNED_SHORT;if(n===Jh)return s.INT;if(n===gs)return s.UNSIGNED_INT;if(n===ni)return s.FLOAT;if(n===ri)return s.HALF_FLOAT;if(n===Qd)return s.ALPHA;if(n===jd)return s.RGB;if(n===Ln)return s.RGBA;if(n===ep)return s.LUMINANCE;if(n===tp)return s.LUMINANCE_ALPHA;if(n===xr)return s.DEPTH_COMPONENT;if(n===Mr)return s.DEPTH_STENCIL;if(n===Qh)return s.RED;if(n===ic)return s.RED_INTEGER;if(n===np)return s.RG;if(n===jh)return s.RG_INTEGER;if(n===eu)return s.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===wl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===El)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Bl||n===zl||n===Ol||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===kl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ip||n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Kl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},aw={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aw)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new _n,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:cw,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=new Gf,g=t.getContextAttributes(),m=null,_=null,y=[],v=[],A=new ce,E=null,R=new mn;R.viewport=new Bt;let S=new mn;S.viewport=new Bt;let M=[R,S],w=new Kl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=y[K];return oe===void 0&&(oe=new _a,y[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=y[K];return oe===void 0&&(oe=new _a,y[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=y[K];return oe===void 0&&(oe=new _a,y[K]=oe),oe.getHandSpace()};function z(K){let oe=v.indexOf(K.inputSource);if(oe===-1)return;let Pe=y[oe];Pe!==void 0&&(Pe.update(K.inputSource,K.frame,l||o),Pe.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ie);for(let K=0;K<y.length;K++){let oe=v[K];oe!==null&&(v[K]=null,y[K].disconnect(oe))}D=null,U=null,x.reset(),e.setRenderTarget(m),d=null,u=null,f=null,i=null,_=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ie),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Pe=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Mr:xr,Pe=g.stencil?yr:gs);let Ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(i,t),u=f.createProjectionLayer(Ze),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new gn(u.textureWidth,u.textureHeight,{format:Ln,type:Ji,depthTexture:new Ua(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(K){for(let oe=0;oe<K.removed.length;oe++){let Pe=K.removed[oe],_e=v.indexOf(Pe);_e>=0&&(v[_e]=null,y[_e].disconnect(Pe))}for(let oe=0;oe<K.added.length;oe++){let Pe=K.added[oe],_e=v.indexOf(Pe);if(_e===-1){for(let nt=0;nt<y.length;nt++)if(nt>=v.length){v.push(Pe),_e=nt;break}else if(v[nt]===null){v[nt]=Pe,_e=nt;break}if(_e===-1)break}let Ze=y[_e];Ze&&Ze.connect(Pe)}}let J=new I,re=new I;function $(K,oe,Pe){J.setFromMatrixPosition(oe.matrixWorld),re.setFromMatrixPosition(Pe.matrixWorld);let _e=J.distanceTo(re),Ze=oe.projectionMatrix.elements,nt=Pe.projectionMatrix.elements,We=Ze[14]/(Ze[10]-1),$e=Ze[14]/(Ze[10]+1),he=(Ze[9]+1)/Ze[5],ge=(Ze[9]-1)/Ze[5],L=(Ze[8]-1)/Ze[0],Ve=(nt[8]+1)/nt[0],pe=We*L,Fe=We*Ve,ve=_e/(-L+Ve),Le=ve*-L;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Le),K.translateZ(ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ze[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ue=We+ve,P=$e+ve,b=pe-Le,X=Fe+(_e-Le),ue=he*$e/P*Ue,me=ge*$e/P*Ue;K.projectionMatrix.makePerspective(b,X,ue,me,Ue,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let oe=K.near,Pe=K.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(Pe=x.depthFar)),w.near=S.near=R.near=oe,w.far=S.far=R.far=Pe,(D!==w.near||U!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,U=w.far),R.layers.mask=K.layers.mask|2,S.layers.mask=K.layers.mask|4,w.layers.mask=R.layers.mask|S.layers.mask;let _e=K.parent,Ze=w.cameras;Q(w,_e);for(let nt=0;nt<Ze.length;nt++)Q(Ze[nt],_e);Ze.length===2?$(w,R,S):w.projectionMatrix.copy(R.projectionMatrix),se(K,w,_e)};function se(K,oe,Pe){Pe===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(Pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=go*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let fe=null;function Ge(K,oe){if(h=oe.getViewerPose(l||o),p=oe,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let _e=!1;Pe.length!==w.cameras.length&&(w.cameras.length=0,_e=!0);for(let nt=0;nt<Pe.length;nt++){let We=Pe[nt],$e=null;if(d!==null)$e=d.getViewport(We);else{let ge=f.getViewSubImage(u,We);$e=ge.viewport,nt===0&&(e.setRenderTargetTextures(_,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(_))}let he=M[nt];he===void 0&&(he=new mn,he.layers.enable(nt),he.viewport=new Bt,M[nt]=he),he.matrix.fromArray(We.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(We.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set($e.x,$e.y,$e.width,$e.height),nt===0&&(w.matrix.copy(he.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),_e===!0&&w.cameras.push(he)}let Ze=i.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")){let nt=f.getDepthInformation(Pe[0]);nt&&nt.isValid&&nt.texture&&x.init(e,nt,i.renderState)}}for(let Pe=0;Pe<y.length;Pe++){let _e=v[Pe],Ze=y[Pe];_e!==null&&Ze!==void 0&&Ze.update(_e,oe,l||o)}fe&&fe(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Ce=new dg;Ce.setAnimationLoop(Ge),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},nr=new Fn,hw=new ft;function uw(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,fg(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,nr.copy(v),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),g.envMapRotation.value.setFromMatrix4(hw.makeRotationFromEuler(nr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fw(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(_,A);let E=e.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function h(_){let y=f();_.__bindingPointIndex=y;let v=s.createBuffer(),A=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=i[_.id],v=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,w=S.length;M<w;M++){let D=S[M];if(d(D,E,M,A)===!0){let U=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],V=0;for(let ie=0;ie<z.length;ie++){let J=z[ie],re=x(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,U+V,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,V),V+=re.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,v,A){let E=_.value,R=y+"_"+v;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let S=A[R];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return A[R]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function p(_){let y=_.uniforms,v=0,A=16;for(let R=0,S=y.length;R<S;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,D=M.length;w<D;w++){let U=M[w],z=Array.isArray(U.value)?U.value:[U.value];for(let V=0,ie=z.length;V<ie;V++){let J=z[V],re=x(J),$=v%A,Q=$%re.boundary,se=$+Q;v+=Q,se!==0&&A-se<re.storage&&(v+=A-se),U.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=re.storage}}}let E=v%A;return E>0&&(v+=A-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Ba=class{constructor(e={}){let{canvas:t=hg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=fs,this.toneMappingExposure=1;let v=this,A=!1,E=0,R=0,S=null,M=-1,w=null,D=new Bt,U=new Bt,z=null,V=new ee(0),ie=0,J=t.width,re=t.height,$=1,Q=null,se=null,fe=new Bt(0,0,J,re),Ge=new Bt(0,0,J,re),Ce=!1,K=new br,oe=!1,Pe=!1,_e=new ft,Ze=new ft,nt=new I,We=new Bt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return S===null?$:1}let L=n;function Ve(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",De,!1),L===null){let O="webgl2";if(L=Ve(O,T),L===null)throw Ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let pe,Fe,ve,Le,Ue,P,b,X,ue,me,ae,Ye,He,Je,pt,we,C,ne,de,xe,Ke,Xe,mt,N;function Se(){pe=new EM(L),pe.init(),Xe=new vg(L,pe),Fe=new _M(L,pe,e,Xe),ve=new ew(L,pe),Fe.reverseDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),Le=new RM(L),Ue=new k1,P=new ow(L,pe,ve,Ue,Fe,Xe,Le),b=new MM(v),X=new SM(v),ue=new Nv(L),mt=new xM(L,ue),me=new TM(L,ue,Le,mt),ae=new PM(L,me,ue,Le),de=new CM(L,Fe,P),we=new yM(Ue),Ye=new H1(v,b,X,pe,Fe,mt,we),He=new uw(v,Ue),Je=new G1,pt=new J1(pe),ne=new gM(v,b,X,ve,ae,d,c),C=new Q1(v,ae,Fe),N=new fw(L,Le,Fe,ve),xe=new vM(L,pe,Le),Ke=new AM(L,pe,Le),Le.programs=Ye.programs,v.capabilities=Fe,v.extensions=pe,v.properties=Ue,v.renderLists=Je,v.shadowMap=C,v.state=ve,v.info=Le}Se();let Y=new Wf(v,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(J,re,!1))},this.getSize=function(T){return T.set(J,re)},this.setSize=function(T,O,Z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,re=O,t.width=Math.floor(T*$),t.height=Math.floor(O*$),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(J*$,re*$).floor()},this.setDrawingBufferSize=function(T,O,Z){J=T,re=O,$=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,O,Z,q){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,O,Z,q),ve.viewport(D.copy(fe).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(Ge)},this.setScissor=function(T,O,Z,q){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,O,Z,q),ve.scissor(U.copy(Ge).multiplyScalar($).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){ve.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(T=!0,O=!0,Z=!0){let q=0;if(T){let B=!1;if(S!==null){let be=S.texture.format;B=be===eu||be===jh||be===ic}if(B){let be=S.texture.type,j=be===Ji||be===gs||be===mo||be===yr||be===$h||be===Kh,k=ne.getClearColor(),ze=ne.getClearAlpha(),tt=k.r,st=k.g,Te=k.b;j?(p[0]=tt,p[1]=st,p[2]=Te,p[3]=ze,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=tt,x[1]=st,x[2]=Te,x[3]=ze,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),Z&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Je.dispose(),pt.dispose(),Ue.dispose(),b.dispose(),X.dispose(),ae.dispose(),mt.dispose(),N.dispose(),Ye.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",et),Y.removeEventListener("sessionend",ht),lt.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Le.autoReset,O=C.enabled,Z=C.autoUpdate,q=C.needsUpdate,B=C.type;Se(),Le.autoReset=T,C.enabled=O,C.autoUpdate=Z,C.needsUpdate=q,C.type=B}function De(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){let O=T.target;O.removeEventListener("dispose",it),Dt(O)}function Dt(T){G(T),Ue.remove(T)}function G(T){let O=Ue.get(T).programs;O!==void 0&&(O.forEach(function(Z){Ye.releaseProgram(Z)}),T.isShaderMaterial&&Ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,q,B,be){O===null&&(O=$e);let j=B.isMesh&&B.matrixWorld.determinant()<0,k=Ft(T,O,Z,q,B);ve.setMaterial(q,j);let ze=Z.index,tt=1;if(q.wireframe===!0){if(ze=me.getWireframeAttribute(Z),ze===void 0)return;tt=2}let st=Z.drawRange,Te=Z.attributes.position,at=st.start*tt,At=(st.start+st.count)*tt;be!==null&&(at=Math.max(at,be.start*tt),At=Math.min(At,(be.start+be.count)*tt)),ze!==null?(at=Math.max(at,0),At=Math.min(At,ze.count)):Te!=null&&(at=Math.max(at,0),At=Math.min(At,Te.count));let xt=At-at;if(xt<0||xt===1/0)return;mt.setup(B,q,k,Z,ze);let en,Ne=xe;if(ze!==null&&(en=ue.get(ze),Ne=Ke,Ne.setIndex(en)),B.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*ge()),Ne.setMode(L.LINES)):Ne.setMode(L.TRIANGLES);else if(B.isLine){let Ae=q.linewidth;Ae===void 0&&(Ae=1),ve.setLineWidth(Ae*ge()),B.isLineSegments?Ne.setMode(L.LINES):B.isLineLoop?Ne.setMode(L.LINE_LOOP):Ne.setMode(L.LINE_STRIP)}else B.isPoints?Ne.setMode(L.POINTS):B.isSprite&&Ne.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ne.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ne.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ae=B._multiDrawStarts,cn=B._multiDrawCounts,Et=B._multiDrawCount,ln=ze?ue.get(ze).bytesPerElement:1,vi=Ue.get(q).currentProgram.getUniforms();for(let In=0;In<Et;In++)vi.setValue(L,"_gl_DrawID",In),Ne.render(Ae[In]/ln,cn[In])}else if(B.isInstancedMesh)Ne.renderInstances(at,xt,B.count);else if(Z.isInstancedBufferGeometry){let Ae=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,cn=Math.min(Z.instanceCount,Ae);Ne.renderInstances(at,xt,cn)}else Ne.render(at,xt)};function W(T,O,Z){T.transparent===!0&&T.side===Kt&&T.forceSinglePass===!1?(T.side=Dn,T.needsUpdate=!0,Ut(T,O,Z),T.side=ps,T.needsUpdate=!0,Ut(T,O,Z),T.side=Kt):Ut(T,O,Z)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),m=pt.get(Z),m.init(O),y.push(m),Z.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==Z&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let be=B.material;if(be)if(Array.isArray(be))for(let j=0;j<be.length;j++){let k=be[j];W(k,Z,B),q.add(k)}else W(be,Z,B),q.add(be)}),y.pop(),m=null,q},this.compileAsync=function(T,O,Z=null){let q=this.compile(T,O,Z);return new Promise(B=>{function be(){if(q.forEach(function(j){Ue.get(j).currentProgram.isReady()&&q.delete(j)}),q.size===0){B(T);return}setTimeout(be,10)}pe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Be=null;function ke(T){Be&&Be(T)}function et(){lt.stop()}function ht(){lt.start()}let lt=new dg;lt.setAnimationLoop(ke),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(T){Be=T,Y.setAnimationLoop(T),T===null?lt.stop():lt.start()},Y.addEventListener("sessionstart",et),Y.addEventListener("sessionend",ht),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,S),m=pt.get(T,y.length),m.init(O),y.push(m),Ze.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Ze),Pe=this.localClippingEnabled,oe=we.init(this.clippingPlanes,Pe),g=Je.get(T,_.length),g.init(),_.push(g),Y.enabled===!0&&Y.isPresenting===!0){let be=v.xr.getDepthSensingMesh();be!==null&&ut(be,O,-1/0,v.sortObjects)}ut(T,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,se),he=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,he&&ne.addToRenderList(g,T),this.info.render.frame++,oe===!0&&we.beginShadows();let Z=m.state.shadowsArray;C.render(Z,T,O),oe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(m.setupLights(),O.isArrayCamera){let be=O.cameras;if(B.length>0)for(let j=0,k=be.length;j<k;j++){let ze=be[j];vt(q,B,T,ze)}he&&ne.render(T);for(let j=0,k=be.length;j<k;j++){let ze=be[j];Qe(g,T,ze,ze.viewport)}}else B.length>0&&vt(q,B,T,O),he&&ne.render(T),Qe(g,T,O);S!==null&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(v,T,O),mt.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],oe===!0&&we.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ut(T,O,Z,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ze);let j=ae.update(T),k=T.material;k.visible&&g.push(T,j,k,Z,We.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let j=ae.update(T),k=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),We.copy(j.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(Ze)),Array.isArray(k)){let ze=j.groups;for(let tt=0,st=ze.length;tt<st;tt++){let Te=ze[tt],at=k[Te.materialIndex];at&&at.visible&&g.push(T,j,at,Z,We.z,Te)}}else k.visible&&g.push(T,j,k,Z,We.z,null)}}let be=T.children;for(let j=0,k=be.length;j<k;j++)ut(be[j],O,Z,q)}function Qe(T,O,Z,q){let B=T.opaque,be=T.transmissive,j=T.transparent;m.setupLightsView(Z),oe===!0&&we.setGlobalState(v.clippingPlanes,Z),q&&ve.viewport(D.copy(q)),B.length>0&&Mt(B,O,Z),be.length>0&&Mt(be,O,Z),j.length>0&&Mt(j,O,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function vt(T,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?ri:Ji,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let be=m.state.transmissionRenderTarget[q.id],j=q.viewport||D;be.setSize(j.z,j.w);let k=v.getRenderTarget();v.setRenderTarget(be),v.getClearColor(V),ie=v.getClearAlpha(),ie<1&&v.setClearColor(16777215,.5),v.clear(),he&&ne.render(Z);let ze=v.toneMapping;v.toneMapping=fs;let tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),oe===!0&&we.setGlobalState(v.clippingPlanes,q),Mt(T,Z,q),P.updateMultisampleRenderTarget(be),P.updateRenderTargetMipmap(be),pe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Te=0,at=O.length;Te<at;Te++){let At=O[Te],xt=At.object,en=At.geometry,Ne=At.material,Ae=At.group;if(Ne.side===Kt&&xt.layers.test(q.layers)){let cn=Ne.side;Ne.side=Dn,Ne.needsUpdate=!0,kt(xt,Z,q,en,Ne,Ae),Ne.side=cn,Ne.needsUpdate=!0,st=!0}}st===!0&&(P.updateMultisampleRenderTarget(be),P.updateRenderTargetMipmap(be))}v.setRenderTarget(k),v.setClearColor(V,ie),tt!==void 0&&(q.viewport=tt),v.toneMapping=ze}function Mt(T,O,Z){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,be=T.length;B<be;B++){let j=T[B],k=j.object,ze=j.geometry,tt=q===null?j.material:q,st=j.group;k.layers.test(Z.layers)&&kt(k,O,Z,ze,tt,st)}}function kt(T,O,Z,q,B,be){T.onBeforeRender(v,O,Z,q,B,be),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,O,Z,q,T,be),B.transparent===!0&&B.side===Kt&&B.forceSinglePass===!1?(B.side=Dn,B.needsUpdate=!0,v.renderBufferDirect(Z,O,q,B,T,be),B.side=ps,B.needsUpdate=!0,v.renderBufferDirect(Z,O,q,B,T,be),B.side=Kt):v.renderBufferDirect(Z,O,q,B,T,be),T.onAfterRender(v,O,Z,q,B,be)}function Ut(T,O,Z){O.isScene!==!0&&(O=$e);let q=Ue.get(T),B=m.state.lights,be=m.state.shadowsArray,j=B.state.version,k=Ye.getParameters(T,B.state,be,O,Z),ze=Ye.getProgramCacheKey(k),tt=q.programs;q.environment=T.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(T.isMeshStandardMaterial?X:b).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,tt===void 0&&(T.addEventListener("dispose",it),tt=new Map,q.programs=tt);let st=tt.get(ze);if(st!==void 0){if(q.currentProgram===st&&q.lightsStateVersion===j)return Ct(T,k),st}else k.uniforms=Ye.getUniforms(T),T.onBeforeCompile(k,v),st=Ye.acquireProgram(k,ze),tt.set(ze,st),q.uniforms=k.uniforms;let Te=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=we.uniform),Ct(T,k),q.needsLights=on(T),q.lightsStateVersion=j,q.needsLights&&(Te.ambientLightColor.value=B.state.ambient,Te.lightProbe.value=B.state.probe,Te.directionalLights.value=B.state.directional,Te.directionalLightShadows.value=B.state.directionalShadow,Te.spotLights.value=B.state.spot,Te.spotLightShadows.value=B.state.spotShadow,Te.rectAreaLights.value=B.state.rectArea,Te.ltc_1.value=B.state.rectAreaLTC1,Te.ltc_2.value=B.state.rectAreaLTC2,Te.pointLights.value=B.state.point,Te.pointLightShadows.value=B.state.pointShadow,Te.hemisphereLights.value=B.state.hemi,Te.directionalShadowMap.value=B.state.directionalShadowMap,Te.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Te.spotShadowMap.value=B.state.spotShadowMap,Te.spotLightMatrix.value=B.state.spotLightMatrix,Te.spotLightMap.value=B.state.spotLightMap,Te.pointShadowMap.value=B.state.pointShadowMap,Te.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=st,q.uniformsList=null,st}function $t(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=po.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ct(T,O){let Z=Ue.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Ft(T,O,Z,q,B){O.isScene!==!0&&(O=$e),P.resetTextureUnits();let be=O.fog,j=q.isMeshStandardMaterial?O.environment:null,k=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ur,ze=(q.isMeshStandardMaterial?X:b).get(q.envMap||j),tt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,At=!!Z.morphAttributes.color,xt=fs;q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(xt=v.toneMapping);let en=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ne=en!==void 0?en.length:0,Ae=Ue.get(q),cn=m.state.lights;if(oe===!0&&(Pe===!0||T!==w)){let Qn=T===w&&q.id===M;we.setState(q,T,Qn)}let Et=!1;q.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==cn.state.version||Ae.outputColorSpace!==k||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==ze||q.fog===!0&&Ae.fog!==be||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==we.numPlanes||Ae.numIntersection!==we.numIntersection)||Ae.vertexAlphas!==tt||Ae.vertexTangents!==st||Ae.morphTargets!==Te||Ae.morphNormals!==at||Ae.morphColors!==At||Ae.toneMapping!==xt||Ae.morphTargetsCount!==Ne)&&(Et=!0):(Et=!0,Ae.__version=q.version);let ln=Ae.currentProgram;Et===!0&&(ln=Ut(q,O,B));let vi=!1,In=!1,$s=!1,qt=ln.getUniforms(),_i=Ae.uniforms;if(ve.useProgram(ln.program)&&(vi=!0,In=!0,$s=!0),q.id!==M&&(M=q.id,In=!0),vi||w!==T){ve.buffers.depth.getReversed()?(_e.copy(T.projectionMatrix),pv(_e),mv(_e),qt.setValue(L,"projectionMatrix",_e)):qt.setValue(L,"projectionMatrix",T.projectionMatrix),qt.setValue(L,"viewMatrix",T.matrixWorldInverse);let yi=qt.map.cameraPosition;yi!==void 0&&yi.setValue(L,nt.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&qt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,In=!0,$s=!0)}if(B.isSkinnedMesh){qt.setOptional(L,B,"bindMatrix"),qt.setOptional(L,B,"bindMatrixInverse");let Qn=B.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),qt.setValue(L,"boneTexture",Qn.boneTexture,P))}B.isBatchedMesh&&(qt.setOptional(L,B,"batchingTexture"),qt.setValue(L,"batchingTexture",B._matricesTexture,P),qt.setOptional(L,B,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",B._indirectTexture,P),qt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",B._colorsTexture,P));let Rs=Z.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&de.update(B,Z,ln),(In||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,qt.setValue(L,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(_i.envMap.value=ze,_i.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(_i.envMapIntensity.value=O.environmentIntensity),In&&(qt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&xn(_i,$s),be&&q.fog===!0&&He.refreshFogUniforms(_i,be),He.refreshMaterialUniforms(_i,q,$,re,m.state.transmissionRenderTarget[T.id]),po.upload(L,$t(Ae),_i,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(po.upload(L,$t(Ae),_i,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&qt.setValue(L,"center",B.center),qt.setValue(L,"modelViewMatrix",B.modelViewMatrix),qt.setValue(L,"normalMatrix",B.normalMatrix),qt.setValue(L,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Qn=q.uniformsGroups;for(let yi=0,H=Qn.length;yi<H;yi++){let Ee=Qn[yi];N.update(Ee,ln),N.bind(Ee,ln)}}return ln}function xn(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function on(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,O,Z){Ue.get(T.texture).__webglTexture=O,Ue.get(T.depthTexture).__webglTexture=Z;let q=Ue.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Z===void 0,q.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let Z=Ue.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){S=T,E=O,R=Z;let q=!0,B=null,be=!1,j=!1;if(T){let ze=Ue.get(T);if(ze.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(ze.__hasExternalTextures)P.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Te=T.depthTexture;if(ze.__boundDepthTexture!==Te){if(Te!==null&&Ue.has(Te)&&(T.width!==Te.image.width||T.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let tt=T.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(j=!0);let st=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(st[O])?B=st[O][Z]:B=st[O],be=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?B=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(st)?B=st[Z]:B=st,D.copy(T.viewport),U.copy(T.scissor),z=T.scissorTest}else D.copy(fe).multiplyScalar($).floor(),U.copy(Ge).multiplyScalar($).floor(),z=Ce;if(ve.bindFramebuffer(L.FRAMEBUFFER,B)&&q&&ve.drawBuffers(T,B),ve.viewport(D),ve.scissor(U),ve.setScissorTest(z),be){let ze=Ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,ze.__webglTexture,Z)}else if(j){let ze=Ue.get(T.texture),tt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,tt)}M=-1},this.readRenderTargetPixels=function(T,O,Z,q,B,be,j){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&j!==void 0&&(k=k[j]),k){ve.bindFramebuffer(L.FRAMEBUFFER,k);try{let ze=T.texture,tt=ze.format,st=ze.type;if(!Fe.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-B&&L.readPixels(O,Z,q,B,Xe.convert(tt),Xe.convert(st),be)}finally{let ze=S!==null?Ue.get(S).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,q,B,be,j){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&j!==void 0&&(k=k[j]),k){let ze=T.texture,tt=ze.format,st=ze.type;if(!Fe.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-B){ve.bindFramebuffer(L.FRAMEBUFFER,k);let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),L.readPixels(O,Z,q,B,Xe.convert(tt),Xe.convert(st),0);let at=S!==null?Ue.get(S).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,at);let At=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dv(L,At,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(Te),L.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,Z=0){T.isTexture!==!0&&(la("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-Z),B=Math.floor(T.image.width*q),be=Math.floor(T.image.height*q),j=O!==null?O.x:0,k=O!==null?O.y:0;P.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,j,k,B,be),ve.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,q=null,B=0){T.isTexture!==!0&&(la("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,Z=null);let be,j,k,ze,tt,st,Te,at,At,xt=T.isCompressedTexture?T.mipmaps[B]:T.image;Z!==null?(be=Z.max.x-Z.min.x,j=Z.max.y-Z.min.y,k=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,tt=Z.min.y,st=Z.isBox3?Z.min.z:0):(be=xt.width,j=xt.height,k=xt.depth||1,ze=0,tt=0,st=0),q!==null?(Te=q.x,at=q.y,At=q.z):(Te=0,at=0,At=0);let en=Xe.convert(O.format),Ne=Xe.convert(O.type),Ae;O.isData3DTexture?(P.setTexture3D(O,0),Ae=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Ae=L.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Ae=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=L.getParameter(L.UNPACK_ROW_LENGTH),Et=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ln=L.getParameter(L.UNPACK_SKIP_PIXELS),vi=L.getParameter(L.UNPACK_SKIP_ROWS),In=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,st);let $s=T.isDataArrayTexture||T.isData3DTexture,qt=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let _i=Ue.get(T),Rs=Ue.get(O),Qn=Ue.get(_i.__renderTarget),yi=Ue.get(Rs.__renderTarget);ve.bindFramebuffer(L.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let H=0;H<k;H++)$s&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,B,st+H),T.isDepthTexture?(qt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,B,At+H),L.blitFramebuffer(ze,tt,be,j,Te,at,be,j,L.DEPTH_BUFFER_BIT,L.NEAREST)):qt?L.copyTexSubImage3D(Ae,B,Te,at,At+H,ze,tt,be,j):L.copyTexSubImage2D(Ae,B,Te,at,At+H,ze,tt,be,j);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qt?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ae,B,Te,at,At,be,j,k,en,Ne,xt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,B,Te,at,At,be,j,k,en,xt.data):L.texSubImage3D(Ae,B,Te,at,At,be,j,k,en,Ne,xt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Te,at,be,j,en,Ne,xt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Te,at,xt.width,xt.height,en,xt.data):L.texSubImage2D(L.TEXTURE_2D,B,Te,at,be,j,en,Ne,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,cn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,vi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,In),B===0&&O.generateMipmaps&&L.generateMipmap(Ae),ve.unbindTexture()},this.copyTextureToTexture3D=function(T,O,Z=null,q=null,B=0){return T.isTexture!==!0&&(la("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,q=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),la('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,Z,q,B)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){E=0,R=0,S=null,ve.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},Ql=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Mo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qn=new I,Tr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},za=class extends Cn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},io,ta=new I,so=new I,ro=new I,oo=new ce,na=new ce,_g=new ft,Oc=new I,ia=new I,Hc=new I,Fm=new ce,af=new ce,Bm=new ce,jl=class extends Ot{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(t,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Tr(n,3,0,!1)),io.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=io,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),_g.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;kc(Oc.set(-.5,-.5,0),ro,o,so,i,r),kc(ia.set(.5,-.5,0),ro,o,so,i,r),kc(Hc.set(.5,.5,0),ro,o,so,i,r),Fm.set(0,0),af.set(1,0),Bm.set(1,1);let a=e.ray.intersectTriangle(Oc,ia,Hc,!1,ta);if(a===null&&(kc(ia.set(-.5,.5,0),ro,o,so,i,r),af.set(0,1),a=e.ray.intersectTriangle(Oc,Hc,ia,!1,ta),a===null))return;let c=e.ray.origin.distanceTo(ta);c<e.near||c>e.far||t.push({distance:c,point:ta.clone(),uv:Xi.getInterpolation(ta,Oc,ia,Hc,Fm,af,Bm,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function kc(s,e,t,n,i,r){oo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(na.x=r*oo.x-i*oo.y,na.y=i*oo.x+r*oo.y):na.copy(oo),s.copy(e),s.x+=na.x,s.y+=na.y,s.applyMatrix4(_g)}var Vc=new I,zm=new I,eh=class extends Ot{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Vc.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Vc);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Vc.setFromMatrixPosition(e.matrixWorld),zm.setFromMatrixPosition(this.matrixWorld);let n=Vc.distanceTo(zm)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Om=new I,Hm=new Bt,km=new Bt,dw=new I,Vm=new ft,Gc=new I,cf=new Rn,Gm=new ft,lf=new Hs,th=class extends le{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ef,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cf.copy(this.boundingSphere),cf.applyMatrix4(i),e.ray.intersectsSphere(cf)!==!1&&(Gm.copy(i).invert(),lf.copy(e.ray).applyMatrix4(Gm),!(this.boundingBox!==null&&lf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ef?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===J0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Hm.fromBufferAttribute(i.attributes.skinIndex,e),km.fromBufferAttribute(i.attributes.skinWeight,e),Om.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=km.getComponent(r);if(o!==0){let a=Hm.getComponent(r);Vm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dw.copy(Om).applyMatrix4(Vm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ii=class extends _n{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Un,h=Un,f,u){super(null,o,a,c,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wm=new ft,pw=new ft,nh=class s{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:pw;Wm.multiplyMatrices(a,t[r]),Wm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ii(t,e,e,Ln,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Oa),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Vs=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new ft,Xm=new ft,Wc=[],qm=new Nn,mw=new ft,sa=new le,ra=new Rn,vs=class extends le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),qm.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(qm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),ra.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ao),Xm.multiplyMatrices(n,ao),sa.matrixWorld=Xm,sa.raycast(e,Wc);for(let o=0,a=Wc.length;o<a;o++){let c=Wc[o];c.instanceId=r,c.object=this,t.push(c)}Wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(i*this.count),i,this.count,Qh,ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function hf(s,e){return s-e}function gw(s,e){return s.z-e.z}function xw(s,e){return e.z-s.z}var Xf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},jn=new ft,vw=new ee(1,1,1),uf=new br,Xc=new Nn,ir=new Rn,oa=new I,Ym=new I,_w=new I,ff=new Xf,Vn=new le,qc=[];function yw(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function sr(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var ih=class extends le{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new ct,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ii(t,e,e,Ln,ni);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new ii(t,e,e,ic,gs);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new ii(t,e,e,Ln,ni);n.colorSpace=Lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),f=new dt(h,c,l);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new dt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingBoxAt(r,Xc).applyMatrix4(jn),e.union(Xc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingSphereAt(r,ir).applyMatrix4(jn),e.union(ir)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(hf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;jn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(vw.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(hf),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);yw(f,u,c);let d=f.itemSize;for(let p=f.count,x=l;p<x;p++){let g=c+p;for(let m=0;m<d;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(c*d,l*d)}if(i){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,c+o.getX(u));for(let u=o.count,d=f;u<d;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=l,d=r.index,p=d.array,x=e-f;for(let g=h;g<h+u;g++)p[g]=p[g]+x;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=l,u=r.attributes;for(let d in u){let p=u[d],{array:x,itemSize:g}=p;x.copyWithin(e*g,h*g,(h+f)*g),p.addUpdateRange(e*g,f*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Nn,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(oa.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Rn;this.getBoundingBoxAt(e,Xc),Xc.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let f=l;o&&(f=o.getX(f)),oa.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(oa))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(r,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){let n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){let n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(hf);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);sr(this._multiDrawCounts,i),sr(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),sr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),sr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),sr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ct,this._initializeGeometry(r));let o=this.geometry;r.index&&sr(r.index.array,o.index.array);for(let a in r.attributes)sr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Vn.material=this.material,Vn.geometry.index=o.index,Vn.geometry.attributes=o.attributes,Vn.geometry.boundingBox===null&&(Vn.geometry.boundingBox=new Nn),Vn.geometry.boundingSphere===null&&(Vn.geometry.boundingSphere=new Rn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];Vn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Vn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Vn.geometry.boundingBox),this.getBoundingSphereAt(l,Vn.geometry.boundingSphere),Vn.raycast(e,qc);for(let f=0,u=qc.length;f<u;f++){let d=qc[f];d.object=this,d.batchId=a,t.push(d)}qc.length=0}Vn.material=null,Vn.geometry.index=null,Vn.geometry.attributes={},Vn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;u&&(jn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),uf.setFromProjectionMatrix(jn,e.coordinateSystem));let x=0;if(this.sortObjects){jn.copy(this.matrixWorld).invert(),oa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(jn),Ym.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(jn);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){let v=c[_].geometryIndex;this.getMatrixAt(_,jn),this.getBoundingSphereAt(v,ir).applyMatrix4(jn);let A=!1;if(u&&(A=!uf.intersectsSphere(ir)),!A){let E=f[v],R=_w.subVectors(ir.center,oa).dot(Ym);ff.push(E.start,E.count,R,_)}}let g=ff.list,m=this.customSort;m===null?g.sort(r.transparent?xw:gw):m.call(this,g,n);for(let _=0,y=g.length;_<y;_++){let v=g[_];l[x]=v.start*a,h[x]=v.count,p[x]=v.index,x++}ff.reset()}else for(let g=0,m=c.length;g<m;g++)if(c[g].visible&&c[g].active){let _=c[g].geometryIndex,y=!1;if(u&&(this.getMatrixAt(g,jn),this.getBoundingSphereAt(_,ir).applyMatrix4(jn),y=!uf.intersectsSphere(ir)),!y){let v=f[_];l[x]=v.start*a,h[x]=v.count,p[x]=g,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Bn=class extends Cn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sh=new I,rh=new I,Zm=new ft,aa=new Hs,Yc=new Rn,df=new I,Jm=new I,$i=class extends Ot{constructor(e=new ct,t=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)sh.fromBufferAttribute(t,i-1),rh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=sh.distanceTo(rh);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(i),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;Zm.copy(i).invert(),aa.copy(e.ray).applyMatrix4(Zm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),y=Zc(this,e,aa,c,m,_);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Zc(this,e,aa,c,x,g);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=Zc(this,e,aa,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Zc(this,e,aa,c,p-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zc(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(sh.fromBufferAttribute(o,i),rh.fromBufferAttribute(o,r),t.distanceSqToSegment(sh,rh,df,Jm)>n)return;df.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(df);if(!(c<e.near||c>e.far))return{distance:c,point:Jm.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var $m=new I,Km=new I,Si=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)$m.fromBufferAttribute(t,i),Km.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$m.distanceTo(Km);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oh=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ha=class extends Cn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qm=new ft,qf=new Hs,Jc=new Rn,$c=new I,ah=class extends Ot{constructor(e=new ct,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(i),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;Qm.copy(i).invert(),qf.copy(e.ray).applyMatrix4(Qm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let g=l.getX(p);$c.fromBufferAttribute(f,g),jm($c,g,c,i,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)$c.fromBufferAttribute(f,p),jm($c,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jm(s,e,t,n,i,r,o){let a=qf.distanceSqToPoint(s);if(a<t){let c=new I;qf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yf=class extends _n{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:fn,this.magFilter=r!==void 0?r:fn,this.generateMipmaps=!1;let h=this;function f(){h.needsUpdate=!0,e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(f)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Zf=class extends _n{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Un,this.minFilter=Un,this.generateMipmaps=!1,this.needsUpdate=!0}},bo=class extends _n{constructor(e,t,n,i,r,o,a,c,l,h,f,u){super(null,o,a,c,l,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Jf=class extends bo{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=wi,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$f=class extends bo{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ms),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Kf=class extends _n{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(o-h)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ce:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],o=[],a=new I,c=new ft;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(un(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(un(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends ui{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends So{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cp(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,i(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Kc=new I,pf=new cp,mf=new cp,gf=new cp,Gn=class extends ui{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Kc.subVectors(i[0],i[1]).add(i[0]),l=Kc);let f=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Kc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),pf.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,g),mf.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,g),gf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),mf.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),gf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(pf.calc(c),mf.calc(c),gf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function e0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Mw(s,e){let t=1-s;return t*t*e}function ww(s,e){return 2*(1-s)*s*e}function bw(s,e){return s*s*e}function ya(s,e,t,n){return Mw(s,e)+ww(s,t)+bw(s,n)}function Sw(s,e){let t=1-s;return t*t*t*e}function Ew(s,e){let t=1-s;return 3*t*t*s*e}function Tw(s,e){return 3*(1-s)*s*s*e}function Aw(s,e){return s*s*s*e}function Ma(s,e,t,n,i){return Sw(s,e)+Ew(s,t)+Tw(s,n)+Aw(s,i)}var ka=class extends ui{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,i.x,r.x,o.x,a.x),Ma(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends ui{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,i.x,r.x,o.x,a.x),Ma(e,i.y,r.y,o.y,a.y),Ma(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ui{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends ui{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ui{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,i.x,r.x,o.x),ya(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ui{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,i.x,r.x,o.x),ya(e,i.y,r.y,o.y),ya(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(e0(a,c.x,l.x,h.x,f.x),e0(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:Gn,CubicBezierCurve:ka,CubicBezierCurve3:lh,EllipseCurve:So,LineCurve:Va,LineCurve3:hh,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),fh=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new uh[i.type]().fromJSON(i))}return this}},_s=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ga(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ka(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new So(e,t,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class s extends ct{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=un(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new I,u=new ce,d=new I,p=new I,x=new I,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let y=n+_*h*i,v=Math.sin(y),A=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*A,o.push(f.x,f.y,f.z),u.x=_/t,u.y=E/(e.length-1),a.push(u.x,u.y);let R=c[3*E+0]*v,S=c[3*E+1],M=c[3*E+0]*A;l.push(R,S,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,A=v,E=v+e.length,R=v+e.length+1,S=v+1;r.push(A,E,S),r.push(R,S,E)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},dh=class s extends Fi{constructor(e=1,t=1,n=4,i=8){let r=new _s;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Eo=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function _(){let v=new I,A=new I,E=0,R=(t-e)/n;for(let S=0;S<=r;S++){let M=[],w=S/r,D=w*(t-e)+e;for(let U=0;U<=i;U++){let z=U/i,V=z*c+a,ie=Math.sin(V),J=Math.cos(V);A.x=D*ie,A.y=-w*n+g,A.z=D*J,f.push(A.x,A.y,A.z),v.set(ie,R,J).normalize(),u.push(v.x,v.y,v.z),d.push(z,1-w),M.push(p++)}x.push(M)}for(let S=0;S<i;S++)for(let M=0;M<r;M++){let w=x[M][S],D=x[M+1][S],U=x[M+1][S+1],z=x[M][S+1];(e>0||M!==0)&&(h.push(w,D,z),E+=3),(t>0||M!==r-1)&&(h.push(D,U,z),E+=3)}l.addGroup(m,E,0),m+=E}function y(v){let A=p,E=new ce,R=new I,S=0,M=v===!0?e:t,w=v===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),p++;let D=p;for(let U=0;U<=i;U++){let V=U/i*c+a,ie=Math.cos(V),J=Math.sin(V);R.x=M*J,R.y=g*w,R.z=M*ie,f.push(R.x,R.y,R.z),u.push(0,w,0),E.x=ie*.5+.5,E.y=J*.5*w+.5,d.push(E.x,E.y),p++}for(let U=0;U<i;U++){let z=A+U,V=D+U;v===!0?h.push(V,V+1,z):h.push(V+1,V,z),S+=3}l.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fi=class s extends jt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new I,v=new I,A=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],v),d(t[E+2],A),c(y,v,A,_)}function c(_,y,v,A){let E=A+1,R=[];for(let S=0;S<=E;S++){R[S]=[];let M=_.clone().lerp(v,S/E),w=y.clone().lerp(v,S/E),D=E-S;for(let U=0;U<=D;U++)U===0&&S===E?R[S][U]=M:R[S][U]=M.clone().lerp(w,U/D)}for(let S=0;S<E;S++)for(let M=0;M<2*(E-S)-1;M++){let w=Math.floor(M/2);M%2===0?(u(R[S][w+1]),u(R[S+1][w]),u(R[S][w])):(u(R[S][w+1]),u(R[S+1][w+1]),u(R[S+1][w]))}}function l(_){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(v,1-A)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],A=o[_+4],E=Math.max(y,v,A),R=Math.min(y,v,A);E>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new I,y=new I,v=new I,A=new I,E=new ce,R=new ce,S=new ce;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),S.set(o[w+4],o[w+5]),A.copy(_).add(y).add(v).divideScalar(3);let D=g(A);x(E,w+0,_,D),x(R,w+2,y,D),x(S,w+4,v,D)}}function x(_,y,v,A){A<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},ph=class s extends Gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qc=new I,jc=new I,xf=new I,el=new Xi,mh=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(vr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:g,c:m}=el;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),el.getNormal(xf),f[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],A=f[y],E=el[h[_]],R=el[h[y]],S=`${v}_${A}`,M=`${A}_${v}`;M in u&&u[M]?(xf.dot(u[M].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(R.x,R.y,R.z)),u[M]=null):S in u||(u[S]={index0:l[_],index1:l[y],normal:xf.clone()})}}for(let p in u)if(u[p]){let{index0:x,index1:g}=u[p];Qc.fromBufferAttribute(a,x),jc.fromBufferAttribute(a,g),d.push(Qc.x,Qc.y,Qc.z),d.push(jc.x,jc.y,jc.z)}this.setAttribute("position",new Oe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Jn=class extends _s{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _s().fromJSON(i))}return this}},Rw={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=yg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=Dw(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let p=t;p<i;p+=t)f=s[p],u=s[p+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return qa(r,o,t,a,c,d,0),o}};function yg(s,e,t,n,i){let r,o;if(i===Ww(s,e,t,n)>0)for(r=e;r<t;r+=n)o=t0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=t0(r,s[r],s[r+1],o);return o&&iu(o,o.next)&&(Za(o),o=o.next),o}function Ar(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(iu(t,t.next)||an(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&zw(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Pw(s,n,i,r):Cw(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Za(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Iw(Ar(s),e,t),qa(s,e,t,n,i,r,2)):o===2&&Lw(s,e,t,n,i,r):qa(Ar(s),e,t,n,i,r,1);break}}}function Cw(s){let e=s.prev,t=s,n=s.next;if(an(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&uo(i,a,r,c,o,l,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pw(s,e,t,n){let i=s.prev,r=s,o=s.next;if(an(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<f?h<u?h:u:f<u?f:u,x=a>c?a>l?a:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,m=Qf(d,p,e,t,n),_=Qf(x,g,e,t,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&uo(a,h,c,f,l,u,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&uo(a,h,c,f,l,u,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&uo(a,h,c,f,l,u,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&uo(a,h,c,f,l,u,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Iw(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!iu(i,r)&&Mg(i,n,n.next,r)&&Ya(i,r)&&Ya(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Za(n),Za(n.next),n=s=r),n=n.next}while(n!==s);return Ar(n)}function Lw(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kw(o,a)){let c=wg(o,a);o=Ar(o,o.next),c=Ar(c,c.next),qa(o,e,t,n,i,r,0),qa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Dw(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=yg(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Hw(l));for(i.sort(Uw),r=0;r<i.length;r++)t=Nw(i[r],t);return t}function Uw(s,e){return s.x-e.x}function Nw(s,e){let t=Fw(s,e);if(!t)return e;let n=wg(t,s);return Ar(n,n.next),Ar(t,t.next)}function Fw(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&uo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ya(t,s)&&(f<h||f===h&&(t.x>i.x||t.x===i.x&&Bw(i,t)))&&(i=t,h=f)),t=t.next;while(t!==a);return i}function Bw(s,e){return an(s.prev,s,e.prev)<0&&an(e.next,s,s.next)<0}function zw(s,e,t,n){let i=s;do i.z===0&&(i.z=Qf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ow(i)}function Ow(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Qf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Hw(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function uo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function kw(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Vw(s,e)&&(Ya(s,e)&&Ya(e,s)&&Gw(s,e)&&(an(s.prev,s,e.prev)||an(s,e.prev,e))||iu(s,e)&&an(s.prev,s,s.next)>0&&an(e.prev,e,e.next)>0)}function an(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function iu(s,e){return s.x===e.x&&s.y===e.y}function Mg(s,e,t,n){let i=nl(an(s,e,t)),r=nl(an(s,e,n)),o=nl(an(t,n,s)),a=nl(an(t,n,e));return!!(i!==r&&o!==a||i===0&&tl(s,t,e)||r===0&&tl(s,n,e)||o===0&&tl(t,s,n)||a===0&&tl(t,e,n))}function tl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function nl(s){return s>0?1:s<0?-1:0}function Vw(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Mg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ya(s,e){return an(s.prev,s,s.next)<0?an(s,e,s.next)>=0&&an(s,s.prev,e)>=0:an(s,e,s.prev)<0||an(s,s.next,e)<0}function Gw(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function wg(s,e){let t=new jf(s.i,s.x,s.y),n=new jf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function t0(s,e,t,n){let i=new jf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Za(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ww(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Zi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];n0(e),i0(n,e);let o=e.length;t.forEach(n0);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,i0(n,t[c]);let a=Rw.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function n0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function i0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Bi=class s extends ct{constructor(e=new Jn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Oe(i,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Xw,y,v=!1,A,E,R,S;m&&(y=m.getSpacedPoints(h),v=!0,u=!1,A=m.computeFrenetFrames(h,!1),E=new I,R=new I,S=new I),u||(g=0,d=0,p=0,x=0);let M=a.extractPoints(l),w=M.shape,D=M.holes;if(!Zi.isClockWise(w)){w=w.reverse();for(let he=0,ge=D.length;he<ge;he++){let L=D[he];Zi.isClockWise(L)&&(D[he]=L.reverse())}}let z=Zi.triangulateShape(w,D),V=w;for(let he=0,ge=D.length;he<ge;he++){let L=D[he];w=w.concat(L)}function ie(he,ge,L){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ge,L)}let J=w.length,re=z.length;function $(he,ge,L){let Ve,pe,Fe,ve=he.x-ge.x,Le=he.y-ge.y,Ue=L.x-he.x,P=L.y-he.y,b=ve*ve+Le*Le,X=ve*P-Le*Ue;if(Math.abs(X)>Number.EPSILON){let ue=Math.sqrt(b),me=Math.sqrt(Ue*Ue+P*P),ae=ge.x-Le/ue,Ye=ge.y+ve/ue,He=L.x-P/me,Je=L.y+Ue/me,pt=((He-ae)*P-(Je-Ye)*Ue)/(ve*P-Le*Ue);Ve=ae+ve*pt-he.x,pe=Ye+Le*pt-he.y;let we=Ve*Ve+pe*pe;if(we<=2)return new ce(Ve,pe);Fe=Math.sqrt(we/2)}else{let ue=!1;ve>Number.EPSILON?Ue>Number.EPSILON&&(ue=!0):ve<-Number.EPSILON?Ue<-Number.EPSILON&&(ue=!0):Math.sign(Le)===Math.sign(P)&&(ue=!0),ue?(Ve=-Le,pe=ve,Fe=Math.sqrt(b)):(Ve=ve,pe=Le,Fe=Math.sqrt(b/2))}return new ce(Ve/Fe,pe/Fe)}let Q=[];for(let he=0,ge=V.length,L=ge-1,Ve=he+1;he<ge;he++,L++,Ve++)L===ge&&(L=0),Ve===ge&&(Ve=0),Q[he]=$(V[he],V[L],V[Ve]);let se=[],fe,Ge=Q.concat();for(let he=0,ge=D.length;he<ge;he++){let L=D[he];fe=[];for(let Ve=0,pe=L.length,Fe=pe-1,ve=Ve+1;Ve<pe;Ve++,Fe++,ve++)Fe===pe&&(Fe=0),ve===pe&&(ve=0),fe[Ve]=$(L[Ve],L[Fe],L[ve]);se.push(fe),Ge=Ge.concat(fe)}for(let he=0;he<g;he++){let ge=he/g,L=d*Math.cos(ge*Math.PI/2),Ve=p*Math.sin(ge*Math.PI/2)+x;for(let pe=0,Fe=V.length;pe<Fe;pe++){let ve=ie(V[pe],Q[pe],Ve);_e(ve.x,ve.y,-L)}for(let pe=0,Fe=D.length;pe<Fe;pe++){let ve=D[pe];fe=se[pe];for(let Le=0,Ue=ve.length;Le<Ue;Le++){let P=ie(ve[Le],fe[Le],Ve);_e(P.x,P.y,-L)}}}let Ce=p+x;for(let he=0;he<J;he++){let ge=u?ie(w[he],Ge[he],Ce):w[he];v?(R.copy(A.normals[0]).multiplyScalar(ge.x),E.copy(A.binormals[0]).multiplyScalar(ge.y),S.copy(y[0]).add(R).add(E),_e(S.x,S.y,S.z)):_e(ge.x,ge.y,0)}for(let he=1;he<=h;he++)for(let ge=0;ge<J;ge++){let L=u?ie(w[ge],Ge[ge],Ce):w[ge];v?(R.copy(A.normals[he]).multiplyScalar(L.x),E.copy(A.binormals[he]).multiplyScalar(L.y),S.copy(y[he]).add(R).add(E),_e(S.x,S.y,S.z)):_e(L.x,L.y,f/h*he)}for(let he=g-1;he>=0;he--){let ge=he/g,L=d*Math.cos(ge*Math.PI/2),Ve=p*Math.sin(ge*Math.PI/2)+x;for(let pe=0,Fe=V.length;pe<Fe;pe++){let ve=ie(V[pe],Q[pe],Ve);_e(ve.x,ve.y,f+L)}for(let pe=0,Fe=D.length;pe<Fe;pe++){let ve=D[pe];fe=se[pe];for(let Le=0,Ue=ve.length;Le<Ue;Le++){let P=ie(ve[Le],fe[Le],Ve);v?_e(P.x,P.y+y[h-1].y,y[h-1].x+L):_e(P.x,P.y,f+L)}}}K(),oe();function K(){let he=i.length/3;if(u){let ge=0,L=J*ge;for(let Ve=0;Ve<re;Ve++){let pe=z[Ve];Ze(pe[2]+L,pe[1]+L,pe[0]+L)}ge=h+g*2,L=J*ge;for(let Ve=0;Ve<re;Ve++){let pe=z[Ve];Ze(pe[0]+L,pe[1]+L,pe[2]+L)}}else{for(let ge=0;ge<re;ge++){let L=z[ge];Ze(L[2],L[1],L[0])}for(let ge=0;ge<re;ge++){let L=z[ge];Ze(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(he,i.length/3-he,0)}function oe(){let he=i.length/3,ge=0;Pe(V,ge),ge+=V.length;for(let L=0,Ve=D.length;L<Ve;L++){let pe=D[L];Pe(pe,ge),ge+=pe.length}n.addGroup(he,i.length/3-he,1)}function Pe(he,ge){let L=he.length;for(;--L>=0;){let Ve=L,pe=L-1;pe<0&&(pe=he.length-1);for(let Fe=0,ve=h+g*2;Fe<ve;Fe++){let Le=J*Fe,Ue=J*(Fe+1),P=ge+Ve+Le,b=ge+pe+Le,X=ge+pe+Ue,ue=ge+Ve+Ue;nt(P,b,X,ue)}}}function _e(he,ge,L){c.push(he),c.push(ge),c.push(L)}function Ze(he,ge,L){We(he),We(ge),We(L);let Ve=i.length/3,pe=_.generateTopUV(n,i,Ve-3,Ve-2,Ve-1);$e(pe[0]),$e(pe[1]),$e(pe[2])}function nt(he,ge,L,Ve){We(he),We(ge),We(Ve),We(ge),We(L),We(Ve);let pe=i.length/3,Fe=_.generateSideWallUV(n,i,pe-6,pe-3,pe-2,pe-1);$e(Fe[0]),$e(Fe[1]),$e(Fe[3]),$e(Fe[1]),$e(Fe[2]),$e(Fe[3])}function We(he){i.push(c[he*3+0]),i.push(c[he*3+1]),i.push(c[he*3+2])}function $e(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qw(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new uh[i.type]().fromJSON(i)),new s(n,e.options)}},Xw={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ce(r,o),new ce(a,c),new ce(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-f),new ce(u,1-p),new ce(x,1-m)]:[new ce(a,1-c),new ce(h,1-f),new ce(d,1-p),new ce(g,1-m)]}};function qw(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ys=class s extends Gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ja=class s extends Gs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},gh=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/i,d=new I,p=new ce;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,v=_+n+1,A=_+n+2,E=_+1;a.push(y,v,E),a.push(v,A,E)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xh=class s extends ct{constructor(e=new Jn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Oe(i,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(o,2));function l(h){let f=i.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Zi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Zi.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Zi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],y=_[0]+f,v=_[1]+f,A=_[2]+f;n.push(y,v,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Yw(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Yw(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Yt=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new I,u=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let E=A/t;f.x=-e*Math.cos(i+E*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(i+E*r)*Math.sin(o+y*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(E+v,1-y),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],A=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,E),(m!==n-1||c<Math.PI)&&d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},vh=class s extends Gs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ms=class s extends ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,f=new I,u=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let x=p/i*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let x=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,_=(i+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_h=class s extends ct{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],f=new I,u=new I,d=new I,p=new I,x=new I,g=new I,m=new I;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;_(v,r,o,e,d),_(v+.01,r,o,e,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let A=0;A<=i;++A){let E=A/i*Math.PI*2,R=-t*Math.cos(E),S=t*Math.sin(E);f.x=d.x+(R*m.x+S*x.x),f.y=d.y+(R*m.y+S*x.y),f.z=d.z+(R*m.z+S*x.z),c.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),l.push(u.x,u.y,u.z),h.push(y/n),h.push(A/i)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let A=(i+1)*(y-1)+(v-1),E=(i+1)*y+(v-1),R=(i+1)*y+v,S=(i+1)*(y-1)+v;a.push(A,E,S),a.push(E,R,S)}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2));function _(y,v,A,E,R){let S=Math.cos(y),M=Math.sin(y),w=A/v*y,D=Math.cos(w);R.x=E*(2+D)*.5*S,R.y=E*(2+D)*M*.5,R.z=E*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ei=class s extends ct{constructor(e=new Wa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ce,h=new I,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),m()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],A=o.binormals[y];for(let E=0;E<=i;E++){let R=E/i*Math.PI*2,S=Math.sin(R),M=-Math.cos(R);c.x=M*v.x+S*A.x,c.y=M*v.y+S*A.y,c.z=M*v.z+S*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let A=(i+1)*(y-1)+(v-1),E=(i+1)*y+(v-1),R=(i+1)*y+v,S=(i+1)*(y-1)+v;p.push(A,E,S),p.push(E,R,S)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yh=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,r=new I;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let f=c[l],u=f.start,d=f.count;for(let p=u,x=u+d;p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),_=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,_),s0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,f=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),s0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function s0(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var r0=Object.freeze({__proto__:null,BoxGeometry:Wt,CapsuleGeometry:dh,CircleGeometry:Eo,ConeGeometry:fi,CylinderGeometry:jt,DodecahedronGeometry:ph,EdgesGeometry:mh,ExtrudeGeometry:Bi,IcosahedronGeometry:ys,LatheGeometry:Fi,OctahedronGeometry:Ja,PlaneGeometry:xs,PolyhedronGeometry:Gs,RingGeometry:gh,ShapeGeometry:xh,SphereGeometry:Yt,TetrahedronGeometry:vh,TorusGeometry:Ms,TorusKnotGeometry:_h,TubeGeometry:Ei,WireframeGeometry:yh}),Mh=class extends Cn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},To=class extends Qt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},gt=class extends Cn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends gt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wh=class extends Cn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ee(16777215),this.specular=new ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bh=class extends Cn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ee(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sh=class extends Cn{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Eh=class extends Cn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Th=class extends Cn{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new ee(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ah=class extends Bn{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function mr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ed(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function lp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Zw(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),f=[],u=[];for(let d=0;d<l.times.length;++d){let p=l.times[d]*i;if(!(p<t||p>=n)){f.push(l.times[d]);for(let x=0;x<h;++x)u.push(l.values[d*h+x])}}f.length!==0&&(l.times=mr(f,l.times.constructor),l.values=mr(u,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function Jw(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===c});if(l===void 0)continue;let h=0,f=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=a.times.length-1,x;if(r<=a.times[0]){let m=h,_=f-h;x=a.values.slice(m,_)}else if(r>=a.times[p]){let m=p*f+h,_=m+f-h;x=a.values.slice(m,_)}else{let m=a.createInterpolant(),_=h,y=f-h;m.evaluate(r),x=m.resultBuffer.slice(_,y)}c==="quaternion"&&new Zt().fromArray(x).normalize().conjugate().toArray(x);let g=l.times.length;for(let m=0;m<g;++m){let _=m*d+u;if(c==="quaternion")Zt.multiplyQuaternionsFlat(l.values,_,x,0,l.values,_);else{let y=d-u*2;for(let v=0;v<y;++v)l.values[_+v]-=x[v]}}}return s.blendMode=sp,s}var $w={convertArray:mr,isTypedArray:bg,getKeyframeOrder:Sg,sortedArray:ed,flattenJSON:lp,subclip:Zw,makeClipAdditive:Jw},Rr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends Rr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pr:r=e,a=2*t-n;break;case Aa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pr:o=e,c=2*n-t;break;case Aa:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[l+A]+y*o[c+A]+v*o[f+A];return r}},$a=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ch=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&bg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=ql;var ws=class extends di{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ta;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends di{};Ka.prototype.ValueTypeName="color";var Cr=class extends di{};Cr.prototype.ValueTypeName="number";var Ph=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pr=class extends di{InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends di{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ta;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends di{};Ir.prototype.ValueTypeName="vector";var Lr=class{constructor(e="",t=-1,n=[],i=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Qw(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(di.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Sg(c);c=ed(c,1,h),l=ed(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Cr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,p,x){if(d.length!==0){let g=[],m=[];lp(d,g,m,p),g.length!==0&&x.push(new f(u,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let x=0;x<u[p].morphTargets.length;x++)d[u[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==u[p].morphTargets.length;++_){let y=u[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Cr(".morphTargetInfluence["+x+"]",g,m))}c=d.length*o}else{let d=".bones["+t[f].name+"]";n(Ir,d+".position",u,"pos",i),n(Pr,d+".quaternion",u,"rot",i),n(Ir,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kw(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cr;case"vector":case"vector2":case"vector3":case"vector4":return Ir;case"color":return Ka;case"quaternion":return Pr;case"bool":case"boolean":return ws;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Qw(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kw(s.type);if(s.times===void 0){let t=[],n=[];lp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var us={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Eg=new Qa,Wn=class{constructor(e){this.manager=e!==void 0?e:Eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},td=class extends Error{constructor(e,t){super(e),this.response=t}},zi=class extends Wn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=us.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:i});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=as[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){f.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,R=h.length;E<R;E++){let S=h[E];S.onProgress&&S.onProgress(A)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new td(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{us.add(e,l);let h=as[e];delete as[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),l;delete as[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},nd=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new zi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Lr.parse(e[n]);t.push(i)}return t}},id=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new bo,c=new zi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(f){c.load(e[f],function(u){let d=r.parse(u,!0);o[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=fn),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else c.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)o[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),o[p].format=u.format,o[p].width=u.width,o[p].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=fn),a.format=u.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},Dr=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=us.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Pa("img");function c(){h(),us.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){h(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},sd=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new wr;r.colorSpace=ti;let o=new Dr(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},rd=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new ii,a=new zi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:wi,o.wrapT=l.wrapT!==void 0?l.wrapT:wi,o.magFilter=l.magFilter!==void 0?l.magFilter:fn,o.minFilter=l.minFilter!==void 0?l.minFilter:fn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=qi),l.mipmapCount===1&&(o.minFilter=fn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},od=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new _n,o=new Dr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ki=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ao=class extends Ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vf=new ft,o0=new I,a0=new I,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;o0.setFromMatrixPosition(e.matrixWorld),t.position.copy(o0),a0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a0),t.updateMatrixWorld(),vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ad=class extends ja{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=go*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ro=class extends Ki{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},c0=new ft,ca=new I,_f=new I,cd=class extends ja{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),n.position.copy(ca),_f.copy(n.position),_f.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_f),n.updateMatrixWorld(),i.makeTranslation(-ca.x,-ca.y,-ca.z),c0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c0)}},Ih=class extends Ki{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ld=class extends ja{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new ld}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lh=class extends Ki{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Dh=class extends Ki{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Uh=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Nh=class extends Ki{constructor(e=new Uh,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Fh=class s extends Wn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new zi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new ee().setHex(o.value);break;case"v2":i.uniforms[r].value=new ce().fromArray(o.value);break;case"v3":i.uniforms[r].value=new I().fromArray(o.value);break;case"v4":i.uniforms[r].value=new Bt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new St().fromArray(o.value);break;case"m4":i.uniforms[r].value=new ft().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ce().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:Mh,SpriteMaterial:za,RawShaderMaterial:To,ShaderMaterial:Qt,PointsMaterial:Ha,MeshPhysicalMaterial:Pn,MeshStandardMaterial:gt,MeshPhongMaterial:wh,MeshToonMaterial:bh,MeshNormalMaterial:Sh,MeshLambertMaterial:Eh,MeshDepthMaterial:Na,MeshDistanceMaterial:Fa,MeshBasicMaterial:si,MeshMatcapMaterial:Th,LineDashedMaterial:Ah,LineBasicMaterial:Bn,Material:Cn};return new t[e]}},ec=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Bh=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},zh=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new zi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),_=lo(g.type,m),y=new wo(_,g.stride);return y.uuid=g.uuid,t[p]=y,y}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=e.isInstancedBufferGeometry?new Bh:new ct,a=e.data.index;if(a!==void 0){let d=lo(a.type,a.array);o.setIndex(new dt(d,1))}let c=e.data.attributes;for(let d in c){let p=c[d],x;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);x=new Tr(g,p.itemSize,p.offset,p.normalized)}else{let g=lo(p.type,p.array),m=p.isInstancedBufferAttribute?Vs:dt;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}let l=e.data.morphAttributes;if(l)for(let d in l){let p=l[d],x=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],y;if(_.isInterleavedBufferAttribute){let v=i(e.data,_.data);y=new Tr(v,_.itemSize,_.offset,_.normalized)}else{let v=lo(_.type,_.array);y=new dt(v,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),x.push(y)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d];o.addGroup(x.start,x.count,x.materialIndex)}let u=e.data.boundingSphere;if(u!==void 0){let d=new I;u.center!==void 0&&d.fromArray(u.center),o.boundingSphere=new Rn(d,u.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},hd=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?ec.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new zi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(f){i!==void 0&&i(f),console.error("THREE:ObjectLoader: Can't parse "+e+".",f.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ec.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new zi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let f=!1;for(let u in o)if(o[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Jn().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new nh().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new zh;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in r0?a=r0[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Fh;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Lr.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:lo(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Qa(t);r=new Dr(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let f=e[l],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new ii(m.data,m.width,m.height)))}i[f.uuid]=new hs(d)}else{let d=a(f.url);i[f.uuid]=new hs(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:lo(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Dr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new ii(p.data,p.width,p.height)))}n[c.uuid]=new hs(h)}else{let h=await r(c.url);n[c.uuid]=new hs(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,h;Array.isArray(l)?(h=new wr,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new ii:h=new _n,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,jw)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],l0),h.wrapT=n(a.wrap[1],l0)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,h0)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,h0)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function c(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let g=u[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),n[u]}}function l(u){return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(e.type){case"Scene":o=new Er,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new ee(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Mo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Ql(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new mn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new ks(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Lh(e.color,e.intensity);break;case"DirectionalLight":o=new Co(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Ih(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Dh(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Ro(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ao(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Nh().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),f=c(e.material),o=new th(h,f),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),f=c(e.material),o=new le(h,f);break;case"InstancedMesh":h=a(e.geometry),f=c(e.material);let u=e.count,d=e.instanceMatrix,p=e.instanceColor;o=new vs(h,f,u),o.instanceMatrix=new Vs(new Float32Array(d.array),16),p!==void 0&&(o.instanceColor=new Vs(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(e.geometry),f=c(e.material),o=new ih(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(x=>{let g=new Nn;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let m=new Rn;return m.radius=x.sphereRadius,m.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:m}}),o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=l(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid));break;case"LOD":o=new eh;break;case"Line":o=new $i(a(e.geometry),c(e.material));break;case"LineLoop":o=new oh(a(e.geometry),c(e.material));break;case"LineSegments":o=new Si(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new ah(a(e.geometry),c(e.material));break;case"Sprite":o=new jl(c(e.material));break;case"Group":o=new Pt;break;case"Bone":o=new Oa;break;default:o=new Ot}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)o.add(this.parseObject(u[d],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Ot}})}},jw={UVMapping:Zh,CubeReflectionMapping:ms,CubeRefractionMapping:Os,EquirectangularReflectionMapping:wa,EquirectangularRefractionMapping:ba,CubeUVReflectionMapping:Lo},l0={RepeatWrapping:Sa,ClampToEdgeWrapping:wi,MirroredRepeatWrapping:Ea},h0={NearestFilter:Un,NearestMipmapNearestFilter:Zd,NearestMipmapLinearFilter:co,LinearFilter:fn,LinearMipmapNearestFilter:fa,LinearMipmapLinearFilter:qi},ud=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=us.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return us.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),us.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(e,c),r.manager.itemStart(e)}},il,tc=class{static getContext(){return il===void 0&&(il=new(window.AudioContext||window.webkitAudioContext)),il}static setContext(e){il=e}},fd=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new zi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);tc.getContext().decodeAudioData(l,function(f){t(f)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},u0=new ft,f0=new ft,rr=new ft,dd=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new mn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new mn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,rr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(vr*t.fov*.5)/t.zoom,a,c;f0.elements[12]=-i,u0.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,rr.elements[0]=2*t.near/(c-a),rr.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(rr),a=-o*t.aspect-r,c=o*t.aspect-r,rr.elements[0]=2*t.near/(c-a),rr.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(rr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(f0),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(u0)}},Po=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=d0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=d0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function d0(){return performance.now()}var or=new I,p0=new Zt,eb=new I,ar=new I,pd=class extends Ot{constructor(){super(),this.type="AudioListener",this.context=tc.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Po}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(or,p0,eb),ar.set(0,0,-1).applyQuaternion(p0),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(or.x,i),t.positionY.linearRampToValueAtTime(or.y,i),t.positionZ.linearRampToValueAtTime(or.z,i),t.forwardX.linearRampToValueAtTime(ar.x,i),t.forwardY.linearRampToValueAtTime(ar.y,i),t.forwardZ.linearRampToValueAtTime(ar.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(or.x,or.y,or.z),t.setOrientation(ar.x,ar.y,ar.z,n.x,n.y,n.z)}},Oh=class extends Ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},cr=new I,m0=new Zt,tb=new I,lr=new I,md=class extends Oh{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cr,m0,tb),lr.set(0,0,1).applyQuaternion(m0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(cr.x,n),t.positionY.linearRampToValueAtTime(cr.y,n),t.positionZ.linearRampToValueAtTime(cr.z,n),t.orientationX.linearRampToValueAtTime(lr.x,n),t.orientationY.linearRampToValueAtTime(lr.y,n),t.orientationZ.linearRampToValueAtTime(lr.z,n)}else t.setPosition(cr.x,cr.y,cr.z),t.setOrientation(lr.x,lr.y,lr.z)}},gd=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Hh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Zt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Zt.multiplyQuaternionsFlat(e,o,e,t,e,n),Zt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},hp="\\[\\]\\.:\\/",nb=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",ib="[^"+hp.replace("\\.","")+"]",sb=/((?:WC+[\/:])*)/.source.replace("WC",up),rb=/(WCOD+)?/.source.replace("WCOD",ib),ob=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),ab=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),cb=new RegExp("^"+sb+rb+ob+ab+"$"),lb=["material","materials","bones","map"],xd=class{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nb,"")}static parseTrackName(e){let t=cb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=xd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=hi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=c++,t[d]=p,e.push(u);for(let x=0,g=o;x!==g;++x)r[x].push(new Gt(u,n[x],i[x]))}else if(p<l){a=e[p];let x=--l,g=e[x];t[g.uuid]=p,e[p]=g,t[d]=x,e[x]=u;for(let m=0,_=o;m!==_;++m){let y=r[m],v=y[x],A=y[p];y[p]=v,A===void 0&&(A=new Gt(u,n[m],i[m])),y[x]=A}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[l]=f,e[f]=c;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[f],m=x[h];x[h]=g,x[f]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,d=e[u],p=--o,x=e[p];t[d.uuid]=f,e[f]=d,t[x.uuid]=u,e[u]=x,e.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],y=_[u],v=_[p];_[f]=y,_[u]=v,_.pop()}}else{let u=--o,d=e[u];u>0&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[f]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,f=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(f);for(let u=h,d=c.length;u!==d;++u){let p=c[u];f[u]=new Gt(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},kh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:dr,endingEnd:dr};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=K0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case sp:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case tu:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Q0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===$0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=pr,i.endingEnd=pr):(e?i.endingStart=this.zeroSlopeAtStart?pr:dr:i.endingStart=Aa,t?i.endingEnd=this.zeroSlopeAtEnd?pr:dr:i.endingEnd=Aa)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},hb=new Float32Array(1),_d=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new Hh(Gt.create(n,d,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new $a(new Float32Array(2),new Float32Array(2),1,hb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Lr.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=tu),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new kh(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Lr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},yd=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},ub=0,Md=class extends bi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:ub++}),this.name="",this.usage=Ra,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},wd=class extends wo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},bd=class{constructor(e,t,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},g0=new ft,Sd=class{constructor(e,t,n=0,i=1/0){this.ray=new Hs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return g0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g0),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(x0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ed(e[i],this,n,t);return n.sort(x0),n}};function x0(s,e){return s.distance-e.distance}function Ed(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ed(r[o],e,t,!0)}}var Td=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(un(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ad=class{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Rd=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},v0=new ce,Cd=class{constructor(e=new ce(1/0,1/0),t=new ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=v0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,v0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_0=new I,sl=new I,Pd=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_0.subVectors(e,this.start),sl.subVectors(this.end,this.start);let n=sl.dot(sl),r=sl.dot(_0)/n;return t&&(r=un(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},y0=new I,Id=class extends Ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new ct,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Oe(i,3));let r=new Bn({fog:!1,toneMapped:!1});this.cone=new Si(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),y0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(y0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fs=new I,rl=new ft,yf=new ft,Ld=class extends Si{constructor(e){let t=Tg(e),n=new ct,i=[],r=[],o=new ee(0,0,1),a=new ee(0,1,0);for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Oe(i,3)),n.setAttribute("color",new Oe(r,3));let c=new Bn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");yf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(rl.multiplyMatrices(yf,a.matrixWorld),Fs.setFromMatrixPosition(rl),i.setXYZ(o,Fs.x,Fs.y,Fs.z),rl.multiplyMatrices(yf,a.parent.matrixWorld),Fs.setFromMatrixPosition(rl),i.setXYZ(o+1,Fs.x,Fs.y,Fs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Tg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,Tg(s.children[t]));return e}var Dd=class extends le{constructor(e,t,n){let i=new Yt(t,4,2),r=new si({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},fb=new I,M0=new ee,w0=new ee,Ud=class extends Ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ja(t);i.rotateY(Math.PI*.5),this.material=new si({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new dt(o,3)),this.add(new le(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");M0.copy(this.light.color),w0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?M0:w0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(fb.setFromMatrixPosition(this.light.matrixWorld).negate())}},Nd=class extends Si{constructor(e=10,t=10,n=4473924,i=8947848){n=new ee(n),i=new ee(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,d=0,p=-a;u<=t;u++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);let x=u===r?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new ct;h.setAttribute("position",new Oe(c,3)),h.setAttribute("color",new Oe(l,3));let f=new Bn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Fd=class extends Si{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new ee(r),o=new ee(o);let a=[],c=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;a.push(0,0,0),a.push(d,0,p);let x=f&1?r:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let u=f&1?r:o,d=e-e/n*f;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;a.push(g,0,m),c.push(u.r,u.g,u.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,a.push(g,0,m),c.push(u.r,u.g,u.b)}}let l=new ct;l.setAttribute("position",new Oe(a,3)),l.setAttribute("color",new Oe(c,3));let h=new Bn({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},b0=new I,ol=new I,S0=new I,Bd=class extends Ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new ct;i.setAttribute("position",new Oe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Bn({fog:!1,toneMapped:!1});this.lightPlane=new $i(i,r),this.add(this.lightPlane),i=new ct,i.setAttribute("position",new Oe([0,0,0,0,0,1],3)),this.targetLine=new $i(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),b0.setFromMatrixPosition(this.light.matrixWorld),ol.setFromMatrixPosition(this.light.target.matrixWorld),S0.subVectors(ol,b0),this.lightPlane.lookAt(ol),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ol),this.targetLine.scale.z=S0.length()}},al=new I,hn=new yo,zd=class extends Si{constructor(e){let t=new ct,n=new Bn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){c(p),c(x)}function c(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Oe(i,3)),t.setAttribute("color",new Oe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new ee(16755200),h=new ee(16711680),f=new ee(43775),u=new ee(16777215),d=new ee(3355443);this.setColors(l,h,f,u,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,n=1,i=1;hn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),pn("c",t,e,hn,0,0,-1),pn("t",t,e,hn,0,0,1),pn("n1",t,e,hn,-n,-i,-1),pn("n2",t,e,hn,n,-i,-1),pn("n3",t,e,hn,-n,i,-1),pn("n4",t,e,hn,n,i,-1),pn("f1",t,e,hn,-n,-i,1),pn("f2",t,e,hn,n,-i,1),pn("f3",t,e,hn,-n,i,1),pn("f4",t,e,hn,n,i,1),pn("u1",t,e,hn,n*.7,i*1.1,-1),pn("u2",t,e,hn,-n*.7,i*1.1,-1),pn("u3",t,e,hn,0,i*2,-1),pn("cf1",t,e,hn,-n,0,1),pn("cf2",t,e,hn,n,0,1),pn("cf3",t,e,hn,0,-i,1),pn("cf4",t,e,hn,0,i,1),pn("cn1",t,e,hn,-n,0,-1),pn("cn2",t,e,hn,n,0,-1),pn("cn3",t,e,hn,0,-i,-1),pn("cn4",t,e,hn,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function pn(s,e,t,n,i,r,o){al.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],al.x,al.y,al.z)}}var cl=new Nn,Od=class extends Si{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ct;r.setIndex(new dt(n,1)),r.setAttribute("position",new dt(i,3)),super(r,new Bn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&cl.setFromObject(this.object),cl.isEmpty())return;let t=cl.min,n=cl.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Hd=class extends Si{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ct;r.setIndex(new dt(n,1)),r.setAttribute("position",new Oe(i,3)),super(r,new Bn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},kd=class extends $i{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new ct;o.setAttribute("position",new Oe(r,3)),o.computeBoundingSphere(),super(o,new Bn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new ct;c.setAttribute("position",new Oe(a,3)),c.computeBoundingSphere(),this.add(new le(c,new si({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},E0=new I,ll,Mf,Vd=class extends Ot{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",ll===void 0&&(ll=new ct,ll.setAttribute("position",new Oe([0,0,0,0,1,0],3)),Mf=new jt(0,.5,1,5,1),Mf.translate(0,-.5,0)),this.position.copy(t),this.line=new $i(ll,new Bn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new le(Mf,new si({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{E0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(E0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Gd=class extends Si{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ct;i.setAttribute("position",new Oe(t,3)),i.setAttribute("color",new Oe(n,3));let r=new Bn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new ee,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Wd=class{constructor(){this.type="ShapePath",this.color=new ee,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new _s,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let _=[];for(let y=0,v=m.length;y<v;y++){let A=m[y],E=new Jn;E.curves=A.curves,_.push(E)}return _}function n(m,_){let y=_.length,v=!1;for(let A=y-1,E=0;E<y;A=E++){let R=_[A],S=_[E],M=S.x-R.x,w=S.y-R.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(R=_[E],M=-M,S=_[A],w=-w),m.y<R.y||m.y>S.y)continue;if(m.y===R.y){if(m.x===R.x)return!0}else{let D=w*(m.x-R.x)-M*(m.y-R.y);if(D===0)return!0;if(D<0)continue;v=!v}}else{if(m.y!==R.y)continue;if(S.x<=m.x&&m.x<=R.x||R.x<=m.x&&m.x<=S.x)return!0}}return v}let i=Zi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Jn,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=e?!h:h;let f=[],u=[],d=[],p=0,x;u[p]=void 0,d[p]=[];for(let m=0,_=r.length;m<_;m++)a=r[m],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&u[p]&&p++,u[p]={s:new Jn,p:x},u[p].s.curves=a.curves,h&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!u[0])return t(r);if(u.length>1){let m=!1,_=0;for(let y=0,v=u.length;y<v;y++)f[y]=[];for(let y=0,v=u.length;y<v;y++){let A=d[y];for(let E=0;E<A.length;E++){let R=A[E],S=!0;for(let M=0;M<u.length;M++)n(R.p,u[M].p)&&(y!==M&&_++,S?(S=!1,f[M].push(R)):m=!0);S&&f[y].push(R)}}_>0&&m===!1&&(d=f)}let g;for(let m=0,_=u.length;m<_;m++){c=u[m].s,l.push(c),g=d[m];for(let y=0,v=g.length;y<v;y++)c.holes.push(g[y].h)}return l}},Xd=class extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},qd=class extends gn{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new ks(-1,1,1,-1,0,1),fp=class extends ct{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}},pb=new fp,Xs=class{constructor(e){this._mesh=new le(pb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,db)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ou=class extends pi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ss.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var rc=class extends pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},au=class extends pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ou(ru),this.copyPass.material.blending=Ni,this.clock=new Po}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rc!==void 0&&(o instanceof rc?n=!0:o instanceof au&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lu=class extends pi{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Ag={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Uo=class s extends pi{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,o,{type:ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new gn(r,o,{type:ri});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new gn(r,o,{type:ri});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Ag;this.highPassUniforms=Ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ru;this.copyUniforms=Ss.clone(h.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:zs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new si,this.fsQuad=new Xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Uo.BlurDirectionX=new ce(1,0);Uo.BlurDirectionY=new ce(0,1);var Rg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hu=class extends pi{constructor(){super();let e=Rg;this.uniforms=Ss.clone(e.uniforms),this.material=new To({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Io&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oc=new I;function Ti(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;oc.copy(e),oc[n]=0,oc.normalize();let l=.5*o/(o+a),h=1-oc.angleTo(s)/c;return Math.sign(oc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var qs=class extends Wt{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new I,x=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),u[m+0]=Ti(p,c,"z","y",r,n),u[m+1]=1-Ti(p,c,"y","z",r,t);break;case 1:p.set(-1,0,0),u[m+0]=1-Ti(p,c,"z","y",r,n),u[m+1]=1-Ti(p,c,"y","z",r,t);break;case 2:p.set(0,1,0),u[m+0]=1-Ti(p,c,"x","z",r,e),u[m+1]=Ti(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),u[m+0]=1-Ti(p,c,"x","z",r,e),u[m+1]=1-Ti(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),u[m+0]=1-Ti(p,c,"x","y",r,e),u[m+1]=1-Ti(p,c,"y","x",r,t);break;case 5:p.set(0,0,-1),u[m+0]=Ti(p,c,"x","y",r,e),u[m+1]=1-Ti(p,c,"y","x",r,t);break}}};function uu(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let v=a[_],A=s.attributes[v];c[v]=new A.constructor(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized);let E=s.morphAttributes[v];E&&(l[v]||(l[v]=[]),E.forEach((R,S)=>{let M=new R.array.constructor(R.count*R.itemSize);l[v][S]=new R.constructor(M,R.itemSize,R.normalized)}))}let d=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),g=d*x;for(let _=0;_<r;_++){let y=n?n.getX(_):_,v="";for(let A=0,E=a.length;A<E;A++){let R=a[A],S=s.getAttribute(R),M=S.itemSize;for(let w=0;w<M;w++)v+=`${~~(S[f[w]](y)*x+g)},`}if(v in t)h.push(t[v]);else{for(let A=0,E=a.length;A<E;A++){let R=a[A],S=s.getAttribute(R),M=s.morphAttributes[R],w=S.itemSize,D=c[R],U=l[R];for(let z=0;z<w;z++){let V=f[z],ie=u[z];if(D[ie](o,S[V](y)),M)for(let J=0,re=M.length;J<re;J++)U[J][ie](o,M[J][V](y))}}t[v]=o,h.push(o),o++}}let m=s.clone();for(let _ in s.attributes){let y=c[_];if(m.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in l)for(let v=0;v<l[_].length;v++){let A=l[_][v];m.morphAttributes[_][v]=new A.constructor(A.array.slice(0,o*A.itemSize),A.itemSize,A.normalized)}}return m.setIndex(h),m}window.__appStarted=!0;var Nt=Math.PI*2,On=Math.PI/180,yn=(s,e,t)=>s<e?e:s>t?t:s,wt=(s,e,t)=>s+(e-s)*t,je=(s,e,t)=>{let n=yn((t-s)/(e-s),0,1);return n*n*(3-2*n)},Oi=(s,e,t,n)=>wt(s,e,1-Math.exp(-t*n)),hc=s=>(s=(s+Math.PI)%Nt,s<0&&(s+=Nt),s-Math.PI),F=(s=0,e=0,t=0)=>new I(s,e,t),Up=F(0,1,0),dp=20241120,Xt=()=>(dp=dp*16807%2147483647,(dp-1)/2147483646),It=(s,e)=>s+(e-s)*Xt(),zg=s=>s[Math.floor(Xt()*s.length)%s.length];function ji(s,e){let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function mb(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),c=ji(t,n),l=ji(t+1,n),h=ji(t,n+1),f=ji(t+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+f)*o*a}function xi(s,e,t=4){let n=0,i=.5,r=1,o=0;for(let a=0;a<t;a++)n+=i*mb(s*r+a*17.3,e*r-a*9.1),o+=i,i*=.5,r*=2.03;return n/o}function Ht(s,e){let t=new ee(e),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=t.r,i[r*3+1]=t.g,i[r*3+2]=t.b;return s.setAttribute("color",new dt(i,3)),s}function Sn(s){let e=0,t=s.map(c=>{let l=c.index?c.toNonIndexed():c;return l.attributes.normal||l.computeVertexNormals(),e+=l.attributes.position.count,l}),n=new Float32Array(e*3),i=new Float32Array(e*3),r=new Float32Array(e*3),o=0;for(let c of t){let l=c.attributes.position.count;n.set(c.attributes.position.array.subarray(0,l*3),o*3),i.set(c.attributes.normal.array.subarray(0,l*3),o*3),c.attributes.color?r.set(c.attributes.color.array.subarray(0,l*3),o*3):r.fill(1,o*3,(o+l)*3),o+=l}let a=new ct;return a.setAttribute("position",new dt(n,3)),a.setAttribute("normal",new dt(i,3)),a.setAttribute("color",new dt(r,3)),a.computeBoundingSphere(),a}var yp=new Zt,Wo=new ft,Np=F(),Fp=F(),gb=F();function zr(s,e,t,n=t,i=12,r=!1){let o=Np.subVectors(e,s),a=o.length(),c=new jt(n,t,a,i,1,r);return yp.setFromUnitVectors(Up,o.clone().normalize()),Wo.compose(Fp.copy(s).addScaledVector(o,.5),yp,gb.set(1,1,1)),c.applyMatrix4(Wo),c}function zn(s,e,t,n,i,r=12){let o=new le(zr(s,e,t,n,r),i);return o.castShadow=!0,o}function cc(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return Wo.compose(Np.set(e,t,n),yp.setFromEuler(new Fn(i,r,o)),Fp.set(a,c,l)),s.applyMatrix4(Wo)}var fu=F(),Es=F(),du=F(),pp=F(1,0,0),fc=class{constructor(e,t,n=!0,i=!0){this.rings=e,this.radial=t,this.capStart=n,this.capEnd=i;let r=e*t+(n?1:0)+(i?1:0);this.pos=new Float32Array(r*3);let o=[];for(let c=0;c<e-1;c++)for(let l=0;l<t;l++){let h=c*t+l,f=c*t+(l+1)%t,u=h+t,d=f+t;o.push(h,u,f,f,u,d)}let a=e*t;if(n){this.sIdx=a++;for(let c=0;c<t;c++)o.push(this.sIdx,c,(c+1)%t)}if(i){this.eIdx=a++;let c=(e-1)*t;for(let l=0;l<t;l++)o.push(this.eIdx,c+(l+1)%t,c+l)}this.geo=new ct,this.geo.setAttribute("position",new dt(this.pos,3)),this.geo.setIndex(o),this.sec=[0,0]}update(e,t,n){let{rings:i,radial:r,pos:o,sec:a}=this;pp.set(0,0,0);for(let c=0;c<i;c++){let l=e[Math.max(0,c-1)],h=e[Math.min(i-1,c+1)];fu.subVectors(h,l).normalize();let f=Array.isArray(t)?t[c]:t;Es.copy(f).addScaledVector(fu,-f.dot(fu)),Es.lengthSq()<1e-10&&Es.copy(pp),Es.normalize(),pp.copy(Es),du.crossVectors(fu,Es);let u=c/(i-1),d=e[c];for(let p=0;p<r;p++){n(u,p/r*Nt,a,c);let x=(c*r+p)*3;o[x]=d.x+du.x*a[0]+Es.x*a[1],o[x+1]=d.y+du.y*a[0]+Es.y*a[1],o[x+2]=d.z+du.z*a[0]+Es.z*a[1]}}if(this.capStart){let c=e[0],l=this.sIdx*3;o[l]=c.x,o[l+1]=c.y,o[l+2]=c.z}if(this.capEnd){let c=e[i-1],l=this.eIdx*3;o[l]=c.x,o[l+1]=c.y,o[l+2]=c.z}return this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo}};function Ci(s,e,t,n,i,r=[!0,!0]){let o=new fc(s,e,r[0],r[1]),a=[];for(let c=0;c<s;c++)a.push(t(c/(s-1)));return o.update(a,n,i),o.geo.computeBoundingSphere(),o.geo}var Xo=s=>(e,t,n)=>{let i=s(e);n[0]=Math.cos(t)*i[0],n[1]=Math.sin(t)*i[1]+(i[2]||0)},No=F(),pu=F(),Cg=F();function xb(s,e,t=new Zt){return pu.copy(s).normalize(),No.crossVectors(pu,e),No.lengthSq()<1e-10&&No.set(1,0,0),No.normalize(),Cg.crossVectors(No,pu),Wo.makeBasis(No,pu,Cg),t.setFromRotationMatrix(Wo)}function Pg(s,e,t,n,i,r){let o=Np.subVectors(e,s),a=o.length(),c=o.clone().divideScalar(a||1);a=yn(a,Math.abs(t-n)+1e-4,t+n-1e-4);let l=yn((t*t+a*a-n*n)/(2*t*a),-1,1),h=Math.sqrt(1-l*l),f=Fp.copy(i).addScaledVector(c,-i.dot(c));return f.lengthSq()<1e-10&&f.set(0,1,0),f.normalize(),r.copy(s).addScaledVector(c,t*l).addScaledVector(f,t*h)}var Tn=new Ba({antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),Og=()=>{let s=innerWidth*innerHeight,e=s>=1e7?1.25:s>=6e6?1.5:2;return Math.min(window.devicePixelRatio||1,e)},es=Og();Tn.setPixelRatio(es);Tn.setSize(innerWidth,innerHeight);Tn.toneMapping=Io;Tn.toneMappingExposure=1;Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Vh;document.getElementById("app").appendChild(Tn.domElement);var yt=new Er;yt.fog=new Mo(12573166,60,900);var nn=new mn(48,innerWidth/innerHeight,.35,3200);nn.position.set(4,2,5);var vb=new gn(16,16,{type:ri,samples:window.__dayanIslandLifecycle?.attempt?0:2}),ts=new cu(Tn,vb);ts.addPass(new lu(yt,nn));var Su=new Uo(new ce(innerWidth,innerHeight),.3,.55,.92);ts.addPass(Su);ts.addPass(new hu);ts.setPixelRatio(es);ts.setSize(innerWidth,innerHeight);function Hg(){nn.aspect=innerWidth/innerHeight,nn.updateProjectionMatrix(),es=Math.min(es,Og()),Tn.setPixelRatio(es),ts.setPixelRatio(es),Tn.setSize(innerWidth,innerHeight),ts.setSize(innerWidth,innerHeight)}window.addEventListener("resize",Hg);var ac={vcol:new gt({vertexColors:!0,roughness:.85,metalness:0}),vcolGloss:new gt({vertexColors:!0,roughness:.4,metalness:.1})},Jo={value:0},Mu={value:1},tn=-.9,En=1.75,Bp=new Gn([[0,-36],[30,-39],[57,-33],[73,-14],[76,10],[65,33],[42,45],[17,43],[-6,36],[-29,44],[-55,41],[-73,22],[-77,-6],[-63,-28],[-34,-38]].map(([s,e])=>F(s,0,e)),!0,"centripetal");Bp.arcLengthDivisions=3e3;var ai=Bp.getLength(),rn=3e3,kg=ai/rn,Hi=new Float32Array(rn),ki=new Float32Array(rn),Go=new Float32Array(rn),Mp=new Float32Array(rn);for(let s=0;s<rn;s++){let e=Bp.getPointAt(s/rn);Hi[s]=e.x,ki[s]=e.z}for(let s=0;s<rn;s++){let e=(s-1+rn)%rn,t=(s+1)%rn;Go[s]=Math.atan2(-(ki[t]-ki[e]),Hi[t]-Hi[e])}{let s=new Float32Array(rn);for(let t=0;t<rn;t++)s[t]=hc(Go[(t+1)%rn]-Go[(t-1+rn)%rn])/(2*kg);let e=18;for(let t=0;t<rn;t++){let n=0;for(let i=-e;i<=e;i++)n+=s[(t+i+rn)%rn];Mp[t]=n/(2*e+1)}}function kr(s,e){s=(s%ai+ai)%ai;let t=s/kg,n=Math.floor(t)%rn,i=(n+1)%rn,r=t-Math.floor(t);return e.x=wt(Hi[n],Hi[i],r),e.z=wt(ki[n],ki[i],r),e.h=Go[n]+hc(Go[i]-Go[n])*r,e.k=wt(Mp[n],Mp[i],r),e}var ko=8,vu=new Map,Vg=(s,e)=>(s+2e3)*8192+(e+2e3),wp=4;for(let s=0;s<rn;s+=wp){let e=(s+wp)%rn,t=Math.min(Hi[s],Hi[e]),n=Math.max(Hi[s],Hi[e]),i=Math.min(ki[s],ki[e]),r=Math.max(ki[s],ki[e]);for(let o=Math.floor(t/ko);o<=Math.floor(n/ko);o++)for(let a=Math.floor(i/ko);a<=Math.floor(r/ko);a++){let c=Vg(o,a);vu.has(c)||vu.set(c,[]),vu.get(c).push(s)}}function qo(s,e){let t=Math.floor(s/ko),n=Math.floor(e/ko),i=1e9;for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++){let a=vu.get(Vg(t+r,n+o));if(a)for(let c of a){let l=(c+wp)%rn,h=Hi[c],f=ki[c],u=Hi[l]-h,d=ki[l]-f,p=yn(((s-h)*u+(e-f)*d)/(u*u+d*d),0,1),x=s-h-u*p,g=e-f-d*p,m=x*x+g*g;m<i&&(i=m)}}return i===1e9?99:Math.sqrt(i)}var Or=s=>-57+5*Math.sin(s*.031+.4)+3*Math.sin(s*.083+1.7),oi={x:90,z:-63};function zp(s,e){let t=e-Or(s),n=t>=0?tn+.08+1.05*(1-Math.exp(-t/8)):Math.max(tn+.08+t*.075,-7),i=je(6,40,t);n+=i*((xi(s*.011,e*.011,4)-.45)*8+je(50,200,e)*32*(.55+.7*xi(s*.006+3,e*.006,3)));let r=s-oi.x,o=e-oi.z;n+=7.5*Math.exp(-(r*r+o*o)/392)*(.85+.3*xi(s*.15,e*.15,2)),t>10&&(n=Math.max(n,tn+.55+Math.min(t-10,30)*.02));let a=Math.hypot(s,e);return n+=je(380,850,a)*(30+110*xi(s*.0042,e*.0042,4))*je(-260,60,e),n}function bn(s,e){let t=zp(s,e),n=qo(s,e);return wt(-.06,t,je(En+.5,En+13,n))}function Gg(s,e=1.7,t=.24,n=""){return s.customProgramCacheKey=()=>"grain|"+e+"|"+t+"|"+n,s.onBeforeCompile=i=>{i.uniforms.uTime=Jo,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; uniform float uTime;
        float gh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(gh(i), gh(i + vec2(1., 0.)), f.x), mix(gh(i + vec2(0., 1.)), gh(i + vec2(1., 1.)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float gg = gn(vWPos.xz * ${e.toFixed(3)}) * 0.55 + gn(vWPos.xz * ${(e*4.3).toFixed(3)}) * 0.45;
        diffuseColor.rgb *= ${(1-t/2).toFixed(3)} + ${t.toFixed(3)} * gg;
        ${n}`)},s}function _b(){let t=S=>Math.sign(S)*(.3*Math.abs(S)+.7*Math.abs(S)**3)*900,i=new Float32Array(271803),r=new Float32Array(90601*3),o=new Float32Array(90601);for(let S=0;S<=300;S++)for(let M=0;M<=300;M++){let w=S*301+M,D=t(M/300*2-1),U=t(S/300*2-1),z=Math.abs(D)<140&&Math.abs(U)<120?qo(D,U):99,V=zp(D,U);i[w*3]=D,i[w*3+1]=wt(-.06,V,je(En+.5,En+13,z)),i[w*3+2]=U,o[w]=z}let a=[];for(let S=0;S<300;S++)for(let M=0;M<300;M++){let w=S*301+M,D=w+1,U=w+300+1,z=U+1;a.push(w,U,D,D,U,z)}let c=new ct;c.setAttribute("position",new dt(i,3)),c.setIndex(a),c.computeVertexNormals();let l=c.attributes.normal.array,h=S=>new ee(S),f=h("#e6d3a3"),u=h("#b9a274"),d=h("#a39367"),p=h("#5d6b62"),x=h("#5f8a3a"),g=h("#88a548"),m=h("#b7ab62"),_=h("#8d8a82"),y=h("#a8977a"),v=h("#5d7552"),A=new ee;for(let S=0;S<90601;S++){let M=i[S*3],w=i[S*3+1],D=i[S*3+2],U=l[S*3+1],z=o[S],V=D-Or(M),ie=xi(M*.05,D*.05,3),J=xi(M*.013+7,D*.013,3);A.copy(x).lerp(g,je(.35,.65,ie)),A.lerp(m,je(.5,.72,J)*.75),A.lerp(v,je(300,700,Math.hypot(M,D))),A.lerp(f,1-je(7,15,V+(ie-.5)*6)),w<tn+.35&&A.lerp(u,je(tn+.35,tn+.05,w)),w<tn&&A.copy(d).lerp(p,je(tn-.5,tn-5,w)),A.lerp(_,je(.86,.7,U)*(w>tn?1:.3));let re=Math.hypot(M-oi.x,D-oi.z),$=Math.exp(-(re*re)/722);A.lerp(A.clone().copy(g).lerp(m,.55),$*je(tn+.6,tn+2.4,w)),A.lerp(_,yn($*je(tn-.6,tn+.8,w)*(1-je(tn+1.6,tn+3.6,w))*.9+je(.85,.62,U)*$*.7,0,1)),z<En+.9&&A.lerp(y,je(En+.9,En+.3,z)),r[S*3]=A.r,r[S*3+1]=A.g,r[S*3+2]=A.b}c.setAttribute("color",new dt(r,3));let E=Gg(new gt({vertexColors:!0,roughness:.96,metalness:0}),1.7,.26,`
        float wl = ${tn.toFixed(2)} + 0.07 + 0.07 * sin(uTime * 0.9 + vWPos.x * 0.21) + 0.04 * sin(uTime * 1.7 - vWPos.x * 0.53);
        float foam = smoothstep(0.11, 0.0, abs(vWPos.y - wl)) * (0.55 + 0.45 * gn(vWPos.xz * 3.0 + uTime * 0.6));
        diffuseColor.rgb *= mix(1.0, 0.8, smoothstep(wl + 0.4, wl, vWPos.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.98, 1.0), foam * 0.85);`),R=new le(c,E);return R.receiveShadow=!0,R}var Op=_b();yt.add(Op);function Hp(s,e,t,n=.8,i=null){s>e&&([s,e]=[e,s]);let r=[],o=[],a=Math.ceil(ai/n),c={},l=0,h=-1;for(let d=0;d<=a;d++){let p=d/a*ai,x=0;if(i){let _=i[0]+i[1];if(p%_>i[0])continue;x=Math.floor(p/_)}kr(p,c);let g=-Math.sin(c.h),m=-Math.cos(c.h);r.push(c.x+g*s,t,c.z+m*s,c.x+g*e,t,c.z+m*e),l>0&&(!i||x===h)&&o.push(l-2,l,l-1,l-1,l,l+1),h=x,l+=2}let f=new ct;f.setAttribute("position",new Oe(r,3)),f.setIndex(o),f.computeVertexNormals();let u=f.attributes.normal;for(let d=0;d<u.count;d++)u.setXYZ(d,0,1,0);return f}var yb=Gg(new gt({color:5067351,roughness:.9,metalness:0}),9,.35),Hr=new le(Hp(-En,En,0),yb);Hr.receiveShadow=!0;yt.add(Hr);var Wg=new gt({color:15921124,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Xg=new gt({color:15909198,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(let s of[-1,1]){let e=new le(Hp(s*(En-.16),s*(En-.08),.002),Wg);e.receiveShadow=!0,yt.add(e)}{let s=new le(Hp(-.05,.05,.002,.25,[2,2.2]),Xg);s.receiveShadow=!0,yt.add(s)}var Ts=256,Vo=-330,bp=330,Mb=(()=>{let s=new Uint8Array(Ts*Ts*4);for(let t=0;t<Ts;t++)for(let n=0;n<Ts;n++){let i=Vo+(n+.5)/Ts*(bp-Vo),r=Vo+(t+.5)/Ts*(bp-Vo),o=yn(zp(i,r),-9,3),a=Math.round((o+9)/12*255),c=(t*Ts+n)*4;s[c]=a,s[c+1]=a,s[c+2]=a,s[c+3]=255}let e=new ii(s,Ts,Ts,Ln);return e.magFilter=fn,e.minFilter=fn,e.needsUpdate=!0,e})();function wb(){let n=[0,0,0],i=[];for(let c=1;c<=150;c++){let l=3200*(Math.pow(1.047,c)-1)/(Math.pow(1.047,150)-1);for(let h=0;h<200;h++){let f=h/200*Nt;n.push(Math.cos(f)*l,0,Math.sin(f)*l)}}for(let c=0;c<200;c++)i.push(0,1+(c+1)%200,1+c);for(let c=0;c<149;c++)for(let l=0;l<200;l++){let h=1+c*200+l,f=1+c*200+(l+1)%200,u=h+200,d=f+200;i.push(h,f,u,f,d,u)}let r=new ct;r.setAttribute("position",new Oe(n,3)),r.setAttribute("normal",new Oe(new Array(n.length).fill(0).map((c,l)=>l%3===1?1:0),3)),r.setIndex(i);let o=new gt({color:1002612,roughness:.07,metalness:0});o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uTime:Jo,uHeightTex:{value:Mb},uShallow:{value:new ee("#33c3c0")},uDeep:{value:new ee("#0b3f66")}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      uniform float uTime; uniform sampler2D uHeightTex;
      varying float vDepth; varying vec3 vWPos; varying float vCrest;
      vec3 gerstner(vec2 dir, float steep, float wl, vec2 p, inout vec3 tg, inout vec3 bn) {
        float k = 6.28318 / wl; float c = sqrt(9.8 / k);
        vec2 d = normalize(dir); float f = k * (dot(d, p) - c * uTime); float a = steep / k;
        float s = sin(f), co = cos(f);
        tg += vec3(-d.x * d.x * steep * s, d.x * steep * co, -d.x * d.y * steep * s);
        bn += vec3(-d.x * d.y * steep * s, d.y * steep * co, -d.y * d.y * steep * s);
        return vec3(d.x * a * co, a * s, d.y * a * co);
      }`).replace("#include <beginnormal_vertex>",`
        vec2 wp = position.xz;
        vec2 huv = (wp - ${Vo.toFixed(1)}) / ${(bp-Vo).toFixed(1)};
        float hgt = texture2D(uHeightTex, huv).r * 12.0 - 9.0;
        float depth = ${tn.toFixed(2)} - hgt;
        float att = clamp(depth / 3.5, 0.06, 1.0) * (1.0 - smoothstep(900.0, 2600.0, length(wp)) * 0.7);
        vec3 tg = vec3(1.0, 0.0, 0.0), bn = vec3(0.0, 0.0, 1.0), disp = vec3(0.0);
        disp += gerstner(vec2(0.25, 1.0), 0.11 * att, 21.0, wp, tg, bn);
        disp += gerstner(vec2(-0.45, 1.0), 0.09 * att, 11.0, wp, tg, bn);
        disp += gerstner(vec2(0.8, 0.7), 0.07 * att, 6.3, wp, tg, bn);
        disp += gerstner(vec2(-0.9, 0.35), 0.05 * att, 3.7, wp, tg, bn);
        vec3 objectNormal = normalize(cross(bn, tg));
        vDepth = depth; vCrest = disp.y;
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`).replace("#include <begin_vertex>","vec3 transformed = vec3(position) + disp;").replace("#include <project_vertex>",`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uTime; uniform vec3 uShallow, uDeep;
      varying float vDepth; varying vec3 vWPos; varying float vCrest;
      float oh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float on(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(oh(i), oh(i + vec2(1., 0.)), f.x), mix(oh(i + vec2(0., 1.)), oh(i + vec2(1., 1.)), f.x), f.y); }
      float rip(vec2 p){ return on(p * 0.9 + vec2(uTime * 0.31, uTime * 0.17)) + 0.5 * on(p * 2.3 - vec2(uTime * 0.23, -uTime * 0.41)); }
      float oFoam;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 5.5, vDepth));
        float sf = smoothstep(0.3, 0.02, vDepth + 0.07 * sin(uTime * 1.25 + vWPos.x * 0.13 + vWPos.z * 0.05));
        float fn = on(vWPos.xz * 1.4 + vec2(uTime * 0.2, uTime * 0.35));
        oFoam = clamp(sf * (0.4 + 0.8 * fn) + smoothstep(0.18, 0.32, vCrest) * fn * 0.35, 0.0, 1.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 0.97), oFoam);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.85, oFoam);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float e = 0.15; vec2 rp = vWPos.xz;
          float n0 = rip(rp), nx = rip(rp + vec2(e, 0.0)), nz = rip(rp + vec2(0.0, e));
          float fade = smoothstep(160.0, 15.0, distance(vWPos, cameraPosition)) * (1.0 - oFoam);
          vec3 rw = vec3(-(nx - n0) / e, 0.0, -(nz - n0) / e) * 0.16 * fade;
          normal = normalize(normal + (viewMatrix * vec4(rw, 0.0)).xyz);
        }`)};let a=new le(r,o);return a.position.y=tn,a.receiveShadow=!0,a.frustumCulled=!1,a}var Zs=wb();yt.add(Zs);var Ai={uSunDir:{value:F(0,1,0)},uMoonDir:{value:F(.45,.55,-.7).normalize()},uTop:{value:new ee},uHor:{value:new ee},uBot:{value:new ee},uSunCol:{value:new ee},uGlow:{value:new ee},uSunVis:{value:1},uNight:{value:0},uMoonPhase:{value:.5},uTime:Jo},qg=new Qt({uniforms:Ai,side:Dn,depthWrite:!1,vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
    uniform vec3 uSunDir, uMoonDir, uTop, uHor, uBot, uSunCol, uGlow; uniform float uSunVis, uNight, uMoonPhase, uTime;
    varying vec3 vW;
    float h3(vec3 p){ p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    void main(){
      vec3 d = normalize(vW - cameraPosition);
      float h = d.y;
      vec3 col = mix(uHor, uTop, pow(clamp(h, 0.0, 1.0), 0.36));
      col = mix(col, uBot, smoothstep(0.0, -0.18, h));
      float sd = max(dot(d, uSunDir), 0.0);
      vec2 dh = d.xz / max(length(d.xz), 1e-4), sh = uSunDir.xz / max(length(uSunDir.xz), 1e-4);
      float az = pow(max(dot(dh, sh), 0.0), 2.5);
      col += uGlow * (exp(-abs(h) * 7.0) * az * 0.55 + pow(sd, 7.0) * 0.45 + pow(sd, 90.0) * 0.8);
      col += uSunCol * smoothstep(0.99955, 0.99975, sd) * 30.0 * uSunVis * smoothstep(-0.02, 0.01, h);
      if (uNight > 0.01) {
        vec3 sp = d * 260.0; vec3 cell = floor(sp); vec3 f = fract(sp) - 0.5;
        float r = h3(cell);
        float star = step(0.9935, r) * smoothstep(0.32, 0.0, length(f));
        float tw = 0.65 + 0.35 * sin(uTime * (1.5 + r * 4.0) + r * 60.0);
        col += vec3(0.9, 0.95, 1.0) * star * tw * 2.2 * uNight * smoothstep(0.02, 0.25, h);
        float md = dot(d, uMoonDir);
        vec3 moonRight=normalize(cross(vec3(0.,1.,0.),uMoonDir));
  vec3 moonUp=cross(uMoonDir,moonRight);
  vec2 moonUV=vec2(dot(d,moonRight),dot(d,moonUp))/.025;
  vec3 moonNormal=moonRight*moonUV.x+moonUp*moonUV.y-uMoonDir*sqrt(max(0.,1.-dot(moonUV,moonUV)));
  float moonLit=smoothstep(-.08,.08,dot(moonNormal,uSunDir));
  col += vec3(1.0,.97,.9)*smoothstep(.99962,.99978,md)*4.*uNight*moonLit;
        col += vec3(0.35, 0.45, 0.7) * pow(max(md, 0.0), 40.0) * 0.25 * uNight;
      }
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),gc=new le(new Yt(2600,48,24),qg);gc.renderOrder=-10;gc.frustumCulled=!1;yt.add(gc);var Yg=new Er;Yg.add(new le(new Yt(900,48,24),qg));var bb=new Sr(Tn),mp=null,Sb=999,Eb=-1,Jt=new Co(16777215,3);Jt.castShadow=!0;Jt.shadow.mapSize.set(2048,2048);Object.assign(Jt.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:220});Jt.shadow.bias=-3e-4;Jt.shadow.normalBias=.025;Jt.shadow.radius=3;Jt.shadow.intensity=1;yt.add(Jt,Jt.target);var uc=new Ao(12573183,5925690,1);yt.add(uc);var mu=[{e:-24,top:"#03060f",hor:"#0b1428",bot:"#050912",glow:"#000000",sun:"#000000",light:"#9fb4ff",hs:"#3a5590",hg:"#141a26",hi:.75,exp:1.45},{e:-10,top:"#0d1a3a",hor:"#33395e",bot:"#121730",glow:"#7a3a5a",sun:"#ff6a3a",light:"#a6b6ff",hs:"#3d5088",hg:"#181a22",hi:.7,exp:1.35},{e:-3,top:"#223873",hor:"#d9785e",bot:"#28304a",glow:"#ff6a3c",sun:"#ff7a3a",light:"#ff9a6a",hs:"#5869a8",hg:"#2a2622",hi:.6,exp:1.12},{e:2,top:"#3b5fa6",hor:"#ffa868",bot:"#3d4d5e",glow:"#ff8c45",sun:"#ffb070",light:"#ffb27a",hs:"#8aa0d8",hg:"#4c4636",hi:.75,exp:1.02},{e:8,top:"#4776c0",hor:"#ffd09a",bot:"#4b6070",glow:"#ffb070",sun:"#ffd8a0",light:"#ffd2a0",hs:"#a8c4ec",hg:"#5b5b3e",hi:.9,exp:1},{e:20,top:"#3d7bd0",hor:"#c9e2f4",bot:"#56707e",glow:"#fff0d8",sun:"#fff4e0",light:"#fff1de",hs:"#bcd8f8",hg:"#61693f",hi:1,exp:1},{e:60,top:"#2c6bd0",hor:"#b9daf3",bot:"#56707e",glow:"#ffffff",sun:"#ffffff",light:"#fffaf2",hs:"#c4ddfa",hg:"#646d40",hi:1.05,exp:1}].map(s=>({...s,top:new ee(s.top),hor:new ee(s.hor),bot:new ee(s.bot),glow:new ee(s.glow),sun:new ee(s.sun),light:new ee(s.light),hs:new ee(s.hs),hg:new ee(s.hg)})),lc=F(),Ri={night:0,sunE:0},$n={top:new ee,hor:new ee,bot:new ee,glow:new ee,sun:new ee,light:new ee,hs:new ee,hg:new ee,hi:1,exp:1};function Eu(s,e=!1){let t=(s-12)/24*Nt,n=As?As.altitude:Math.asin(yn(Math.cos(t)*.95-.13,-1,1)),i=-Math.sin(t*.85),r=-Math.cos(t*.85);if(lc.set(Math.cos(n)*i,Math.sin(n),Math.cos(n)*r).normalize(),As&&lc.set(Math.sin(As.azimuth)*Math.cos(n),Math.sin(n),Math.cos(As.azimuth)*Math.cos(n)),mc){let p=mc;Ai.uMoonDir.value.set(Math.sin(p.azimuth)*Math.cos(p.altitude),Math.sin(p.altitude),Math.cos(p.azimuth)*Math.cos(p.altitude))}let o=n/On,a=0;for(;a<mu.length-2&&o>mu[a+1].e;)a++;let c=mu[a],l=mu[a+1],h=yn((o-c.e)/(l.e-c.e),0,1);for(let p of["top","hor","bot","glow","sun","light","hs","hg"])$n[p].lerpColors(c[p],l[p],h);$n.hi=wt(c.hi,l.hi,h),$n.exp=wt(c.exp,l.exp,h),Ai.uSunDir.value.copy(lc),Ai.uTop.value.copy($n.top),Ai.uHor.value.copy($n.hor),Ai.uBot.value.copy($n.bot),Ai.uGlow.value.copy($n.glow),Ai.uSunCol.value.copy($n.sun),Ai.uSunVis.value=je(-4,1,o),Ri.night=je(1,-8,o),Ri.sunE=o,Ai.uNight.value=Ri.night;let f=3.1*je(-2.5,14,o),u=.6*je(-3,-12,o);Jt.userData.dir=o>-3?lc.clone():Ai.uMoonDir.value.clone(),Jt.intensity=f+u,Jt.shadow.intensity=wt(1,.55,Ri.night),Jt.color.copy($n.light),uc.color.copy($n.hs),uc.groundColor.copy($n.hg),uc.intensity=$n.hi,yt.fog.color.copy($n.hor).lerp($n.top,.12),yt.fog.near=wt(90,30,Ri.night),yt.fog.far=wt(1300,650,Ri.night),Tn.toneMappingExposure=$n.exp,Su.strength=wt(.2,.75,Ri.night),yt.environmentIntensity=wt(1,.22,Ri.night);let d=performance.now();if(e){let p=bb.fromScene(Yg,0,1,2e3),x=mp;mp=p,yt.environment=mp.texture,Kg=!0,x&&x.dispose(),Sb=o,Eb=d}}function Tu(s,e,t,n){return s.customProgramCacheKey=()=>"sway|"+n+"|"+e+"|"+t,s.onBeforeCompile=i=>{i.uniforms.uTime=Jo,i.uniforms.uWind=Mu,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 iph = instanceMatrix[3].xz;
        #else
          vec2 iph = vec2(0.0);
        #endif
        float swk = pow(max(transformed.y, 0.0) / ${t.toFixed(3)}, 2.0) * ${e.toFixed(4)} * uWind;
        transformed.x += swk * (sin(uTime * 1.35 + iph.x * 0.31 + iph.y * 0.17) + 0.45 * sin(uTime * 2.9 + iph.x * 1.7));
        transformed.z += swk * 0.65 * sin(uTime * 1.13 + iph.y * 0.23 + 1.3);`)},s}function Yo(s,e,t,n,i,r,o,a,c,l=2){let h=new ys(1,l);h.deleteAttribute("uv"),h.deleteAttribute("normal"),h=uu(h);let f=h.attributes.position,u=new Float32Array(f.count*3),d=new ee(a),p=new ee;for(let x=0;x<f.count;x++){let g=f.getX(x),m=f.getY(x),_=f.getZ(x),y=1+(xi(g*1.9+c,_*1.9+m*1.3-c,2)-.5)*.6;g*=y,m*=y,_*=y,p.copy(d).multiplyScalar((.55+.45*je(-.95,.9,m))*(.9+.2*ji(x,c*7))),f.setXYZ(x,i+g*s*e,r+m*s*t,o+_*s*n),u[x*3]=p.r,u[x*3+1]=p.g,u[x*3+2]=p.b}return h.setAttribute("color",new dt(u,3)),h.computeVertexNormals(),h}function wu(s,e,t,n,i=7,r=10){let o=new Gn(s);return Ht(Ci(r,i,a=>o.getPoint(a),F(1,0,.3),Xo(a=>{let c=wt(e,t,a);return[c,c]}),[!1,!0]),n)}function Tb(){let s=[wu([F(0,-.3,0),F(.15,2,.05),F(.5,4.3,.1),F(.7,5.7,.15)],.26,.13,"#6d5442")],e=F(.7,5.7,.15);for(let t=0;t<3;t++){let n=t/3*Nt+.4;s.push(wu([e,F(e.x+Math.cos(n)*.9,e.y+.5,e.z+Math.sin(n)*.9),F(e.x+Math.cos(n)*1.5,e.y+.7,e.z+Math.sin(n)*1.5)],.11,.05,"#6d5442",5,5))}s.push(Yo(1,2.4,.62,2.4,e.x,e.y+1,e.z,"#4d6e35",1.1));for(let t=0;t<6;t++){let n=t/6*Nt+.3,i=1.75;s.push(Yo(1,1.35,.5,1.35,e.x+Math.cos(n)*i,e.y+.75+t%2*.25,e.z+Math.sin(n)*i,t%2?"#56793a":"#47672f",3+t,1))}return Sn(s)}function Ab(){let s=[];for(let o=0;o<=16;o++){let a=o/16;s.push(new ce(.03+.9*Math.pow(Math.sin(Math.PI*Math.pow(a,.72)),.85)*(1-.25*a),a*8.6))}let e=new Fi(s,12);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=uu(e);let t=e.attributes.position,n=new Float32Array(t.count*3),i=new ee("#33532c"),r=new ee;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+(xi(a*2.2+c*.9,l*2.2-c*.7,2)-.5)*.5;t.setXYZ(o,a*h,c,l*h),r.copy(i).multiplyScalar(.6+.5*(h-.75)+.15*c/8.6),n[o*3]=r.r,n[o*3+1]=r.g,n[o*3+2]=r.b}return e.setAttribute("color",new dt(n,3)),e.computeVertexNormals(),Sn([e,wu([F(0,-.3,0),F(0,.6,0)],.16,.14,"#5b4636",6,2)])}function Rb(){let s=[wu([F(0,-.3,0),F(.2,1.2,-.1),F(-.1,2.2,.15),F(.1,3,0)],.24,.12,"#7a6650",7,10)],e=["#7d8f58","#6f8450","#8a9a62"];s.push(Yo(1,1.7,1.05,1.7,.1,3.6,0,e[0],5.5));for(let t=0;t<4;t++){let n=t/4*Nt+.7;s.push(Yo(1,1.05,.8,1.05,Math.cos(n)*1.25,3.2+t%2*.5,Math.sin(n)*1.25,e[t%3],9+t,1))}return Sn(s)}function Cb(){let s=[],t=new Gn([F(0,-.3,0),F(.25,2.2399999999999998,0),F(.95,4.608,0),F(1.7,6.4,0)]),n=Ci(64,8,c=>t.getPoint(c),F(1,0,.2),Xo(c=>{let l=.21*(1-.32*c)*(1+.09*Math.pow(Math.abs(Math.sin(c*52)),5));return[l,l]}),[!1,!0]);{let c=n.attributes.position,l=new Float32Array(c.count*3),h=new ee("#8c7457"),f=new ee("#6f5a44"),u=new ee;for(let d=0;d<c.count;d++)u.lerpColors(h,f,.5+.5*Math.sin(c.getY(d)*8.2)),l.set([u.r,u.g,u.b],d*3);n.setAttribute("color",new dt(l,3))}s.push(n);let i=t.getPoint(1),r=new ee("#3f6f2a"),o=new ee("#8ea24a"),a=new ee;for(let c=0;c<10;c++){let l=c/10*Nt+c%2*.25,h=2.9+c%3*.35,f=c%2?.45:.25,u=F(Math.cos(l),0,Math.sin(l)),d=F(-Math.sin(l),0,Math.cos(l)),p=[],x=[],g=[],m=16;for(let y=0;y<=m;y++){let v=y/m,A=i.clone().addScaledVector(u,h*v).add(F(0,h*(f*v-.62*v*v),0)),E=.62*Math.sin(Math.PI*Math.min(1,v*1.15))*(y%2?1:.72)+.02,R=.22*E;for(let S of[-1,0,1]){let M=A.clone().addScaledVector(d,S*E);S!==0&&(M.y-=R),p.push(M.x,M.y,M.z),a.lerpColors(r,o,v*.8+(S===0?.15:0)),x.push(a.r,a.g,a.b)}if(y>0){let S=(y-1)*3,M=y*3;g.push(S,M,S+1,S+1,M,M+1,S+1,M+1,S+2,S+2,M+1,M+2)}}let _=new ct;_.setAttribute("position",new Oe(p,3)),_.setAttribute("color",new Oe(x,3)),_.setIndex(g),_.computeVertexNormals(),s.push(_)}for(let c=0;c<3;c++){let l=c/3*Nt;s.push(Ht(new Yt(.13,8,6).translate(i.x+Math.cos(l)*.18,i.y-.2,i.z+Math.sin(l)*.18),"#6b4a26"))}return Sn(s)}function Pb(){let s=[],e=[],t=[],n=new ee("#4f7a2d"),i=new ee("#a9c060"),r=0;for(let c=0;c<7;c++){let l=c/7*Math.PI*2+c*.7,h=.12+c%3*.06,f=.26+c%4*.07,u=.028,d=Math.cos(l),p=Math.sin(l),x=-p,g=d,m=d*.04,_=p*.04;s.push(m-x*u,0,_-g*u,m+x*u,0,_+g*u,m+d*h*f*.5,f*.55,_+p*h*f*.5+0,m+d*h*f,f,_+p*h*f),e.push(n.r,n.g,n.b,n.r,n.g,n.b);let y=n.clone().lerp(i,.55);e.push(y.r,y.g,y.b,i.r,i.g,i.b),t.push(r,r+1,r+2,r+2,r+1,r+3,r,r+2,r+3),r+=4}let o=new ct;o.setAttribute("position",new Oe(s,3)),o.setAttribute("color",new Oe(e,3)),o.setIndex(t),o.computeVertexNormals();let a=o.attributes.normal;for(let c=0;c<a.count;c++)a.setXYZ(c,a.getX(c)*.3,1,a.getZ(c)*.3);return o}function Ib(){let s=Ht(zr(F(0,0,0),F(0,.32,0),.006,.005,4,!0),"#4d7a2c"),e=Ht(new ys(.045,0).scale(1,.55,1).translate(0,.33,0),"#ffffff"),t=Ht(new ys(.018,0).translate(0,.35,0),"#f3c63c");return{stem:Sn([s,t]),head:Sn([e])}}var _u=Tu(new gt({vertexColors:!0,roughness:.82,metalness:0}),.12,7,"tree"),Zg=Tu(new gt({vertexColors:!0,roughness:.75,metalness:0,side:Kt}),.16,6.5,"palm"),Jg=Tu(new gt({vertexColors:!0,roughness:.9,metalness:0,side:Kt}),.09,.42,"grass"),Sp=Tu(new gt({vertexColors:!0,roughness:.6,metalness:0}),.05,.35,"flower"),Ep=[];function Ig(s,e,t){if(qo(s,e)<t)return!1;for(let n of Ep)if((s-n.x)**2+(e-n.z)**2<n.r*n.r)return!1;return!0}var Lg=new ft,Dg=new Zt,Lb=F(),Db=F(),Ug=new Fn;function mi(s,e,t,{cast:n=!0,receive:i=!0,colorJitter:r=0}={}){let o=new vs(s,e,Math.max(1,t.length));o.count=t.length;let a=new ee;return t.forEach((c,l)=>{Ug.set(c.rx||0,c.ry||0,c.rz||0),Dg.setFromEuler(Ug),Lg.compose(Db.set(c.x,c.y,c.z),Dg,Lb.set(c.sx||c.s||1,c.sy||c.s||1,c.sz||c.s||1)),o.setMatrixAt(l,Lg),(c.color||r)&&(a.set(c.color||16777215),r&&a.multiplyScalar(1-r/2+Xt()*r),o.setColorAt(l,a))}),o.castShadow=n,o.receiveShadow=i,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere(),o}function Nr(s,e,t,n={},i=40){let r=new Pt,o=new Map;for(let a of t){let c=Math.floor(a.x/i)+":"+Math.floor(a.z/i);o.has(c)||o.set(c,[]),o.get(c).push(a)}for(let a of o.values()){let c=mi(s,e,a,n);c.geometry.boundingSphere&&(c.geometry.boundingSphere.radius+=i*.65),r.add(c)}return r}var gi={};function Fr(s,e){return kr(s,gi),{x:gi.x-Math.sin(gi.h)*e,z:gi.z-Math.cos(gi.h)*e,h:gi.h}}function Ub(){let s=[],e=[],t=[],n=[],i=[],r=[],o=(f,u)=>{if(u-Or(f)<15||!Ig(f,u,5.5))return;let p=bn(f,u);if(p>45||p<tn+.5)return;let x=xi(f*.017+40,u*.017,2)+(Xt()-.5)*.25,g={x:f,y:p-.05,z:u,ry:Xt()*Nt,s:It(.8,1.25)};x<.43?s.push(g):x<.56?(g.s=It(.85,1.2),e.push(g)):t.push(g)};for(let f=0;f<260;f++){let u=Fr(Xt()*ai,(Xt()<.5?-1:1)*It(7,34));xi(u.x*.03,u.z*.03,2)>.42&&o(u.x,u.z)}for(let f=0;f<2600;f++){let u=It(-260,260),d=It(-30,260);xi(u*.018+11,d*.018,3)>.5&&o(u,d)}let a=[],c=[];for(let f=0;f<ai;f+=11){if(kr(f,gi),gi.z>-28)continue;let u=-Math.cos(gi.h),d=u<0?1:-1,p=-Math.sin(gi.h)*d,x=u*d,g=Math.round(f/11);if(g%2===0)a.push({...Fr(f,d*(En+.9)),sx:p,sz:x});else{let m=Fr(f,d*(En+3.6));n.push({x:m.x,y:bn(m.x,m.z)-.05,z:m.z,ry:Xt()*Nt,s:It(.85,1.15)}),g%6===3&&c.push({...Fr(f+4,d*(En+1.6)),sx:p,sz:x})}}for(let f=0;f<9;f++){let u=It(-80,70),d=Or(u)+It(5,11);Ig(u,d,6)&&n.push({x:u,y:bn(u,d)-.05,z:d,ry:Xt()*Nt,s:It(.9,1.25)})}for(let f=0;f<6500;f++){let u=f<5200,d,p;if(u){let y=Fr(Xt()*ai,(Xt()<.5?-1:1)*(En+.55+22*Xt()**1.7));d=y.x,p=y.z}else d=It(-120,120),p=It(-30,110);if(p-Or(d)<13+Xt()*4||qo(d,p)<En+.45)continue;let g=bn(d,p),m=je(.45,.75,xi(d*.013+7,p*.013,3)),_=new ee().setHSL(.24-m*.09+Xt()*.03,.45-m*.1,.42+Xt()*.12);i.push({x:d,y:g-.02,z:p,ry:Xt()*Nt,s:It(.7,1.4),color:_.getHex()})}let l=["#ff5b6e","#ffd23f","#ffffff","#b07cff","#ff8a3d","#e84a5f","#7ec8ff"];for(let f=0;f<150;f++){let u=Fr(Xt()*ai,(Xt()<.5?-1:1)*It(En+1.2,18));if(u.z-Or(u.x)<14)continue;let d=zg(l),p=6+Math.floor(Xt()*14);for(let x=0;x<p;x++){let g=u.x+It(-1.3,1.3),m=u.z+It(-1.3,1.3);qo(g,m)<En+.6||r.push({x:g,y:bn(g,m)-.02,z:m,ry:Xt()*Nt,s:It(.8,1.3),color:d})}}yt.add(Nr(Tb(),_u,s,{colorJitter:.25})),yt.add(Nr(Ab(),_u,e,{colorJitter:.2})),yt.add(Nr(Rb(),_u,t,{colorJitter:.25})),yt.add(Nr(Cb(),Zg,n,{colorJitter:.15})),yt.add(Nr(Pb(),Jg,i,{cast:!1},24));let h=Ib();return yt.add(Nr(h.stem,Sp,r.map(f=>({...f,color:void 0})),{cast:!1},24)),yt.add(Nr(h.head,Sp,r,{cast:!1},24)),{lampSpots:a,benchSpots:c}}var dn=(s,e,t,n,i,r,o,a=0)=>cc(Ht(new Wt(s,e,t),o),n,i,r,0,a),kp=[{x:-42,z:67,w:6,d:5,h:4.2,ry:.15,wall:"#f4ede1",roof:"#c4613f",sh:"#3f7f8f"},{x:-29,z:76,w:5,d:5,h:3.6,ry:-.1,wall:"#f2d9b6",roof:"#b4553a",sh:"#6a8f4a"},{x:-14,z:68,w:7,d:5.5,h:4.6,ry:.05,wall:"#ffffff",roof:"#c96a43",sh:"#2f6fa0"},{x:2,z:78,w:5.5,d:5,h:4,ry:.2,wall:"#eef2f4",roof:"#3f6fa0",sh:"#3f6fa0"},{x:17,z:67,w:6,d:5,h:3.8,ry:-.12,wall:"#f6e7c8",roof:"#bf5b3d",sh:"#8a4f3a"},{x:31,z:81,w:5,d:4.5,h:3.5,ry:.1,wall:"#ffffff",roof:"#c4613f",sh:"#2f6fa0"},{x:-5,z:93,w:6.5,d:5,h:5,ry:0,wall:"#f1e4d0",roof:"#b9563c",sh:"#3f7f8f"}],Js={x:58,z:86},Kn={x:-22,z0:-52,z1:-94,y:.55};function Nb(){for(let s of kp)Ep.push({x:s.x,z:s.z,r:Math.max(s.w,s.d)*.9+2});Ep.push({x:Js.x,z:Js.z,r:7},{x:oi.x,z:oi.z,r:12},{x:Kn.x,z:Kn.z0+6,r:6})}function Fb(s){let e={update:[]},t=()=>Ri.night,n=[],i=[],r=[];kp.forEach((h,f)=>{let u=Math.min(bn(h.x-h.w/2,h.z),bn(h.x+h.w/2,h.z),bn(h.x,h.z-h.d/2),bn(h.x,h.z+h.d/2))-.1,d=[];d.push(dn(h.w,h.h+1.2,h.d,0,(h.h-1.2)/2,0,h.wall));let p=new Jn,x=h.w/2+.35,g=h.w*.32;p.moveTo(-x,0),p.lineTo(x,0),p.lineTo(0,g),p.closePath();let m=new Bi(p,{depth:h.d+.5,bevelEnabled:!1});m.translate(0,h.h,-(h.d+.5)/2),d.push(Ht(m,h.roof)),d.push(dn(h.w+.12,.18,h.d+.12,0,h.h,0,"#d8cfc0")),d.push(dn(.6,1.4,.6,h.w*.25,h.h+g*.6,h.d*.15,h.wall)),d.push(dn(.95,2,.08,-h.w*.18,1,-h.d/2-.03,"#6b4a33")),d.push(dn(1.15,.12,.3,-h.w*.18,2.06,-h.d/2-.12,"#d8cfc0"));let _=h.h>=4,y=[[h.w*.22,1.5,-h.d/2,0],[h.w/2,1.6,0,Math.PI/2],[-h.w/2,1.6,0,-Math.PI/2]];_&&y.push([-h.w*.18,h.h-.95,-h.d/2,0],[h.w*.22,h.h-.95,-h.d/2,0],[h.w/2,h.h-.95,0,Math.PI/2]),y.forEach((R,S)=>{let[M,w,D,U]=R,z=F(Math.sin(U),0,-Math.cos(U));U===0&&z.set(0,0,-1);let V=M+z.x*.02,ie=D+z.z*.02;d.push(dn(.95,1.1,.06,V,w,ie,"#f7f4ee",U)),U===0&&(d.push(dn(.38,1.05,.05,V-.68,w,ie-.02,h.sh,U)),d.push(dn(.38,1.05,.05,V+.68,w,ie-.02,h.sh,U))),(ji(f,S)<.6?i:r).push({lx:M+z.x*.05,ly:w,lz:D+z.z*.05,ry:U})}),d.push(dn(.5,.35,.5,-h.w*.18+.85,.17,-h.d/2-.45,"#b5603d")),d.push(Yo(.32,1,.8,1,-h.w*.18+.85,.55,-h.d/2-.45,"#d84a6a",f*3+1,1));let v=Sn(d);cc(v,h.x,u,h.z,0,h.ry),n.push(v);let A=Math.cos(h.ry),E=Math.sin(h.ry);for(let R of[i,r])for(let S of R)S.done||(S.x=h.x+S.lx*A+S.lz*E,S.z=h.z-S.lx*E+S.lz*A,S.y=u+S.ly,S.ry=h.ry+S.ry,S.done=!0)});let o=new le(Sn(n),ac.vcol);o.castShadow=!0,o.receiveShadow=!0,yt.add(o);let a=new Wt(.72,.85,.05),c=new gt({color:3819093,roughness:.25,metalness:.2,emissive:16757596,emissiveIntensity:0}),l=new gt({color:3358798,roughness:.2,metalness:.3});yt.add(mi(a,c,i,{cast:!1}),mi(a,l,r,{cast:!1}));{let h=bn(Js.x,Js.z)-.3,f=[];for(let m=0;m<=10;m++){let _=m/10;f.push(new ce(wt(2.6,1.7,_),_*9))}let u=[Ht(new Fi(f,24),"#f3efe6")];u.push(Ht(new fi(2.05,2.3,24).translate(0,10.1,0),"#8a5a3c")),u.push(dn(1,1.9,.1,0,.95,-2.62,"#6b4a33")),u.push(dn(.7,.8,.1,0,5.5,-2.15,"#45586a"));let d=new le(Sn(u),ac.vcol);d.position.set(Js.x,h,Js.z),d.castShadow=!0,d.receiveShadow=!0,yt.add(d);let p=[];for(let m=0;m<4;m++){let _=m/4*Nt,y=[dn(.22,7.2,.16,0,3.7,0,"#6b4a33")];for(let A=0;A<7;A++)y.push(dn(1.5,.07,.05,.75,1.4+A*.9,.04,"#e9e2d2"));y.push(dn(.06,6.4,.05,1.5,4.1,.04,"#6b4a33")),y.push(cc(Ht(new xs(1.4,6.2),"#f4efe2"),.75,4.1,.07));let v=Sn(y);cc(v,0,0,0,0,0,_),p.push(v)}p.push(Ht(new jt(.35,.35,.6,12).rotateX(Math.PI/2),"#5a3d2a"));let x=new le(Sn(p),new gt({vertexColors:!0,roughness:.8,side:Kt}));x.castShadow=!0;let g=new Pt;g.position.set(Js.x,h+9.6,Js.z-2.3),g.add(x),yt.add(g),e.update.push(m=>{x.rotation.z-=m*.55*Mu.value})}{let h=bn(oi.x,oi.z)-.4,f=[];for(let S=0;S<=24;S++){let M=S/24;f.push(new ce(wt(2.2,1.4,M),M*13.5))}let u=new Fi(f,36);{let S=u.attributes.position,M=new Float32Array(S.count*3),w=new ee("#c5352b"),D=new ee("#f5f2ea");for(let U=0;U<S.count;U++){let z=Math.floor(S.getY(U)/2.7+.001)%2?w:D;M.set([z.r,z.g,z.b],U*3)}u.setAttribute("color",new dt(M,3))}let d=[u];d.push(Ht(new jt(2.05,1.6,.35,36).translate(0,13.6,0),"#3b3f45")),d.push(Ht(new Ms(1.95,.04,6,48).rotateX(Math.PI/2).translate(0,14.6,0),"#2b2f35"));for(let S=0;S<18;S++){let M=S/18*Nt;d.push(Ht(zr(F(Math.cos(M)*1.95,13.75,Math.sin(M)*1.95),F(Math.cos(M)*1.95,14.6,Math.sin(M)*1.95),.025,.025,4),"#2b2f35"))}d.push(Ht(new jt(1.15,1.15,.3,24).translate(0,13.9,0),"#3b3f45")),d.push(Ht(new fi(1.35,1.3,24).translate(0,16.35,0),"#c5352b")),d.push(Ht(new Yt(.2,10,8).translate(0,17.1,0),"#2b2f35")),d.push(dn(4.4,3,5,4.2,1.2,1.5,"#f2ece0"));let p=new Jn;p.moveTo(-2.45,0),p.lineTo(2.45,0),p.lineTo(0,1.5),p.closePath(),d.push(Ht(new Bi(p,{depth:5.4,bevelEnabled:!1}).translate(0,2.7,-2.7).rotateY(0).translate(4.2,0,1.5),"#a64a35"));let x=new le(Sn(d),ac.vcol);x.position.set(oi.x,h,oi.z),x.castShadow=!0,x.receiveShadow=!0,yt.add(x);let g=new gt({color:16774352,roughness:.1,metalness:.1,emissive:16765562,emissiveIntensity:.2,transparent:!0,opacity:.88}),m=new le(new jt(1,1,1.6,24,1,!0),g);m.position.set(oi.x,h+14.85,oi.z),yt.add(m);let _=70,y=new fi(5.5,_,32,1,!0).translate(0,-_/2,0).rotateZ(Math.PI/2),v=new Qt({uniforms:{uI:{value:0}},transparent:!0,depthWrite:!1,blending:zs,side:Kt,vertexShader:`varying float vL; varying vec3 vN; varying vec3 vV;
        void main(){ vL = position.x / ${_.toFixed(1)}; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uI; varying float vL; varying vec3 vN; varying vec3 vV;
        void main(){ float f = pow(abs(dot(vN, vV)), 1.6); float a = pow(1.0 - clamp(vL, 0.0, 1.0), 1.7) * f * uI;
          gl_FragColor = vec4(vec3(1.0, 0.93, 0.72) * a, 1.0); }`}),A=new Pt;A.position.set(oi.x,h+14.85,oi.z);let E=new le(y,v),R=new le(y,v);R.rotation.y=Math.PI,A.add(E,R),E.frustumCulled=R.frustumCulled=!1,yt.add(A),e.update.push(S=>{let M=t();A.visible=M>.02,A.rotation.y+=S*.9,v.uniforms.uI.value=M*.32,g.emissiveIntensity=.2+M*7})}{let h=[],f=[];for(let d=Kn.z0;d>Kn.z1;d-=.3)h.push({x:Kn.x+(ji(d*10,3)-.5)*.04,y:Kn.y,z:d,s:1,ry:(ji(d*10,5)-.5)*.02});for(let d=Kn.z0-1;d>Kn.z1;d-=3)for(let p of[-1.15,1.15]){let x=Math.min(bn(Kn.x+p,d),tn)-.5;f.push({x:Kn.x+p,y:x,z:d,sy:Kn.y+.75-x})}yt.add(mi(new Wt(2.6,.07,.26),new gt({color:10188371,roughness:.9}),h,{colorJitter:.2})),yt.add(mi(new jt(.12,.13,1,8).translate(0,.5,0),new gt({color:7163960,roughness:.95}),f));let u=[];for(let d of[-1.15,1.15])for(let p=Kn.z0-1;p>Kn.z1+3;p-=3)u.push({x:Kn.x+d,y:Kn.y+.68,z:p-1.5});yt.add(mi(new Wt(.09,.09,3),new gt({color:9071178,roughness:.9}),u))}{let h=[],f=[],u=null;for(let p=0;p<ai;p+=2.6){if(kr(p,gi),gi.z<34){u=null;continue}let x=-Math.cos(gi.h)>0?1:-1,g=Fr(p,x*(En+1.5)),m=bn(g.x,g.z);if(h.push({x:g.x,y:m-.1,z:g.z,ry:g.h}),u){let _=g.x-u.x,y=g.z-u.z,v=Math.hypot(_,y),A=Math.atan2(-y,_);for(let E of[.45,.8])f.push({x:(g.x+u.x)/2,y:(m+u.y)/2+E,z:(g.z+u.z)/2,ry:A,sx:v})}u={x:g.x,z:g.z,y:m}}let d=new gt({color:9399886,roughness:.92});yt.add(mi(new Wt(.09,1.05,.09).translate(0,.52,0),d,h,{colorJitter:.15})),yt.add(mi(new Wt(1,.07,.04),d,f,{colorJitter:.12}))}{let h=[Ht(zr(F(0,0,0),F(0,4.1,0),.07,.05,10),"#2e3b3a"),Ht(zr(F(0,0,0),F(0,.4,0),.13,.1,10),"#2e3b3a")],f=new Gn([F(0,3.9,0),F(0,4.35,-.25),F(0,4.4,-.8),F(0,4.25,-1.15)]);h.push(Ht(new Ei(f,12,.035,6),"#2e3b3a")),h.push(Ht(new fi(.26,.28,12,1,!0).translate(0,4.13,-1.15),"#2e3b3a"));let u=Sn(h),d=new Yt(.12,12,8).translate(0,3.98,-1.15),p=new gt({color:16773590,emissive:16763002,emissiveIntensity:.1,roughness:.3}),x=s.lampSpots.map(v=>({x:v.x,y:bn(v.x,v.z)-.05,z:v.z,ry:Math.atan2(v.sx,v.sz)}));yt.add(mi(u,new gt({vertexColors:!0,roughness:.5,metalness:.6}),x)),yt.add(mi(d,p,x,{cast:!1}));let g=new Qt({uniforms:{uI:{value:0}},transparent:!0,depthWrite:!1,blending:zs,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uI; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(1.0 - d, 0.0), 2.0); gl_FragColor = vec4(vec3(1.0, 0.78, 0.48) * a * uI, 1.0); }"}),m=new xs(7,7).rotateX(-Math.PI/2);for(let v of x){let A=new le(m,g);A.position.set(v.x-Math.sin(v.ry)*1.15,.02,v.z-Math.cos(v.ry)*1.15),A.position.y=Math.max(.02,bn(A.position.x,A.position.z)+.03),yt.add(A)}e.update.push(()=>{let v=t();p.emissiveIntensity=.1+v*9,g.uniforms.uI.value=v*.55,c.emissiveIntensity=v*2.6});let _=[dn(1.8,.06,.42,0,.45,0,"#9a6f48"),dn(1.8,.32,.05,0,.75,-.22,"#9a6f48"),dn(.06,.45,.42,-.8,.22,0,"#30353a"),dn(.06,.45,.42,.8,.22,0,"#30353a"),dn(.06,.4,.05,-.8,.7,-.22,"#30353a"),dn(.06,.4,.05,.8,.7,-.22,"#30353a")],y=s.benchSpots.map(v=>({x:v.x,y:bn(v.x,v.z)-.03,z:v.z,ry:Math.atan2(v.sx,v.sz)}));yt.add(mi(Sn(_),ac.vcol,y))}{let h=[["#e8505b","#ffffff"],["#2f80c0","#ffffff"],["#f5b041","#ffffff"],["#2fa38a","#f7e7c1"]],f=[];[[-62,7],[-50,9],[-8,7.5],[24,8],[41,6.5],[-36,8.5]].forEach(([d,p],x)=>{let g=Or(d)+p,m=bn(d,g),[_,y]=h[x%4],v=new fi(1.25,.5,16,1,!0),A=v.attributes.position,E=new Float32Array(A.count*3),R=new ee(_),S=new ee(y);for(let U=0;U<A.count;U++){let z=Math.atan2(A.getZ(U),A.getX(U)),V=Math.floor((z+Math.PI)/Nt*16+.5)%2?R:S;E.set([V.r,V.g,V.b],U*3)}v.setAttribute("color",new dt(E,3));let M=x%2?.2:.1,w=F(d,m+2.15,g);f.push(cc(v,w.x,w.y,w.z,M,0,M*.5));let D=F(-Math.sin(M*.5),Math.cos(M*.5)*Math.cos(M),Math.cos(M*.5)*Math.sin(M));f.push(Ht(zr(w.clone().addScaledVector(D,-2.45),w.clone().addScaledVector(D,.22),.025,.025,6),"#eeeeee")),f.push(dn(.8,.02,1.7,d+1.3,m+.02,g+.3,zg(["#f28c8c","#8cc7f2","#f7d26a","#a6e3a1"]),.3))});let u=new le(Sn(f),new gt({vertexColors:!0,roughness:.75,side:Kt}));u.castShadow=!0,u.receiveShadow=!0,yt.add(u)}{let h=Ci(22,14,p=>F(wt(-2.6,2.8,p),0,0),F(0,1,0),(p,x,g)=>{let m=.95*Math.pow(Math.sin(Math.PI*(.12+.88*p)),.55)*(1-.35*p*p),_=Math.sin(x);g[0]=Math.cos(x)*m,g[1]=_>0?_*.18+.25:_*.75+.25});{let p=h.attributes.position,x=new Float32Array(p.count*3),g=new ee("#f4f4f0"),m=new ee("#24507a"),_=new ee("#8a2f2a");for(let y=0;y<p.count;y++){let v=p.getY(y),A=v<-.02?_:v>.13&&v<.27?m:g;x.set([A.r,A.g,A.b],y*3)}h.setAttribute("color",new dt(x,3))}let f=new gt({color:16513264,roughness:.7,side:Kt}),u=new gt({vertexColors:!0,roughness:.45}),d=[];for(let p=0;p<4;p++){let x=new Pt,g=new le(h,u);x.add(g),x.add(zn(F(.3,.3,0),F(.3,7.6,0),.06,.04,new gt({color:14606046,metalness:.6,roughness:.3})));let m=new ct;m.setAttribute("position",new Oe([.25,.8,0,.25,7.4,0,-2.3,.85,0,.4,.9,0,.4,6.9,0,2.6,.55,0],3)),m.setIndex([0,1,2,3,5,4]),m.computeVertexNormals();let _=new le(m,f);_.castShadow=!0,x.add(_),x.scale.setScalar(1.15),yt.add(x),d.push({g:x,cx:It(-260,260),cz:It(-330,-150),r:It(60,160),w:It(.006,.012)*(p%2?1:-1),ph:Xt()*Nt})}e.update.push((p,x)=>{for(let g of d){let m=g.ph+x*g.w;g.g.position.set(g.cx+Math.cos(m)*g.r,tn+.05+Math.sin(x*.9+g.ph)*.12,g.cz+Math.sin(m)*g.r);let _=-Math.sin(m)*g.w,y=Math.cos(m)*g.w;g.g.rotation.set(.1+Math.sin(x*.7+g.ph)*.05,Math.atan2(-y,_),Math.sin(x*.83+g.ph*2)*.03,"YXZ")}})}{let h=new gt({color:16185074,roughness:.8}),f=new gt({color:10134443,roughness:.8,side:Kt}),u=Ci(12,8,g=>F(wt(-.28,.24,g),0,0),F(0,1,0),Xo(g=>{let m=.065*Math.pow(Math.sin(Math.PI*(.08+.84*g)),.7);return[m,m*1.05,0]})),d=g=>{let m=new ct,_=g?[.06,0,0,-.1,0,0,-.08,0,.38,.05,0,.38]:[.05,0,0,-.08,0,0,-.16,0,.42,-.02,0,.36];return m.setAttribute("position",new Oe(_,3)),m.setIndex([0,1,2,0,2,3]),m.computeVertexNormals(),m},p=new gt({color:2764080,roughness:.8,side:Kt}),x=[];for(let g=0;g<8;g++){let m=new Pt;m.add(new le(u,h));let _=new le(new fi(.014,.07,6).rotateZ(-Math.PI/2),new gt({color:15908922}));_.position.set(.27,.005,0),m.add(_);let y=[];for(let v of[-1,1]){let A=new Pt;A.position.set(.02,.02,v*.04),A.scale.z=v;let E=new le(d(!0),f);A.add(E);let R=new Pt;R.position.z=.38,A.add(R),R.add(new le(d(!1),p)),m.add(A),y.push({root:A,outerP:R,s:v})}m.scale.setScalar(1.6),yt.add(m),x.push({g:m,wings:y,cx:It(-60,70),cz:It(-75,-45),r:It(14,38),y:It(9,24),w:It(.25,.42)*(g%2?1:-1),ph:Xt()*Nt})}e.update.push((g,m)=>{for(let _ of x){let y=_.ph+m*_.w,v=_.cx+Math.cos(y)*_.r,A=_.cz+Math.sin(y)*_.r;_.g.position.set(v,_.y+Math.sin(m*.5+_.ph)*1.5,A);let E=Math.sign(_.w);_.g.rotation.set(.35*E,Math.atan2(-Math.cos(y)*E,-Math.sin(y)*E),0,"YXZ");let S=(m*.4+_.ph)%4<1.6?Math.sin(m*9+_.ph):.15;for(let M of _.wings)M.root.rotation.x=-M.s*S*.55,M.outerP.rotation.x=-(S*.35-.1)}})}{let h=new gt({vertexColors:!0,roughness:1,metalness:0,emissive:16777215,emissiveIntensity:.08,fog:!1}),f=[];for(let u=0;u<16;u++){let d=[],p=9+Math.floor(Xt()*7),x=It(5,9);for(let v=0;v<p;v++){let A=v/(p-1)*2-1,E=A*x+It(-1,1),R=It(-2.2,2.2),S=(1.9+Xt()*1.4)*(1-.45*Math.abs(A)),M=S*.35+It(0,.6),w=Yo(S,It(1.1,1.4),It(.85,1.05),It(1,1.25),E,M,R,"#ffffff",u*13+v,1),D=w.attributes.position,U=w.attributes.color;for(let z=0;z<D.count;z++){let V=D.getY(z);V<0&&D.setY(z,V*.25);let ie=.74+.26*je(-.5,3.2,V);U.setXYZ(z,ie*.96,ie*.975,ie)}w.computeVertexNormals(),d.push(w)}let g=Sn(d);g.scale(7,7,7);let m=new le(g,h),_=Xt()*Nt,y=It(380,1100);m.position.set(Math.cos(_)*y,It(120,210),Math.sin(_)*y),m.rotation.y=Xt()*Nt,yt.add(m),f.push(m)}e.update.push(u=>{for(let d of f)d.position.x+=u*2.2*Mu.value,d.position.x>1200&&(d.position.x-=2400)})}for(let[h,f,u]of[[-520,-880,1],[760,-1150,1.4],[180,-1500,.8]]){let d=new ys(1,3);d.deleteAttribute("uv"),d.deleteAttribute("normal"),d=uu(d);let p=d.attributes.position;for(let g=0;g<p.count;g++){let m=p.getX(g),_=p.getY(g),y=p.getZ(g),v=.75+.5*xi(m*2+h,y*2+f,3);p.setXYZ(g,m*90*u,Math.max(_,-.2)*38*u*v,y*70*u)}d.computeVertexNormals();let x=new le(Ht(d,"#5f7a55"),ac.vcol);x.position.set(h,tn-2,f),yt.add(x)}return e}var ot=(()=>{let e=72*On,t=70*On,n=F(0,.31,0),i=F(.4,.25,0),r=F(.96,.31,0),o=F(-Math.cos(e),Math.sin(e),0),a=F(-Math.cos(t),Math.sin(t),0),c=F(Math.sin(t),Math.cos(t),0),l=r.clone().addScaledVector(c,-.04);return{R:.31,tire:.021,RA:n,BB:i,FA:r,dirST:o,dirHT:a,P0:l,onAxis:f=>l.clone().addScaledVector(a,f),wheelbase:r.x-n.x,crank:.13,pedalZ:.118,chainZ:.052,ringT:38,cogT:16,pitch:.0127,saddle:i.clone().addScaledVector(o,.55)}})();ot.ratio=ot.ringT/ot.cogT;ot.r1=ot.ringT*ot.pitch/Nt;ot.r2=ot.cogT*ot.pitch/Nt;function Ng(s,e,t){let n=new Jn,i=e+.0036,r=e-.0042;for(let a=0;a<s;a++){let c=p=>(a+p)/s*Nt,l=(p,x)=>[Math.cos(c(x))*p,Math.sin(c(x))*p],h=l(r,0),f=l(i,.28),u=l(i,.52),d=l(r,.8);a===0?n.moveTo(h[0],h[1]):n.lineTo(h[0],h[1]),n.lineTo(f[0],f[1]),n.lineTo(u[0],u[1]),n.lineTo(d[0],d[1])}n.closePath();let o=new _s;return o.absarc(0,0,t,0,Nt,!0),n.holes.push(o),n}function Bb(){let s={frame:new Pn({color:3122582,metalness:.35,roughness:.3,clearcoat:1,clearcoatRoughness:.06}),chrome:new gt({color:15658734,metalness:1,roughness:.14}),alloy:new gt({color:13159634,metalness:.9,roughness:.28}),dark:new gt({color:2829617,metalness:.5,roughness:.45}),tire:new gt({vertexColors:!0,roughness:.82,metalness:0}),leather:new Pn({color:8013095,roughness:.48,metalness:0,clearcoat:.35,clearcoatRoughness:.4}),copper:new gt({color:13208138,metalness:1,roughness:.3}),cream:new Pn({color:15853263,roughness:.35,clearcoat:.8}),reflectO:new gt({color:16747038,roughness:.3,emissive:4200448}),rearLight:new gt({color:11538448,roughness:.3,emissive:16718352,emissiveIntensity:.3}),lens:new gt({color:16774876,roughness:.1,emissive:16773320,emissiveIntensity:.1})},e=new Pt,t=new Pt;e.add(t);let n=(C,ne=t)=>(C.castShadow=!0,C.receiveShadow=!0,ne.add(C),C),{RA:i,BB:r,FA:o,dirST:a,onAxis:c}=ot,l=r.clone().addScaledVector(a,.4),h=c(.465),f=c(.335),u=c(.445),d=c(.35);n(zn(r,l,.0145,.0145,s.frame,16)),n(zn(l,u,.0135,.0135,s.frame,16)),n(zn(r,d,.0165,.0155,s.frame,16)),n(zn(f.clone().addScaledVector(ot.dirHT,-.012),h.clone().addScaledVector(ot.dirHT,.012),.019,.019,s.frame,18));for(let C of[-1,1])n(zn(F(r.x-.02,r.y+.005,C*.024),F(i.x+.015,i.y,C*.064),.0095,.0075,s.frame,10)),n(zn(F(l.x+.012,l.y-.025,C*.02),F(i.x+.01,i.y+.012,C*.064),.0085,.0068,s.frame,10)),n(new le(new Wt(.03,.03,.006),s.dark)).position.set(i.x,i.y,C*.066);for(let C of[l,h.clone().addScaledVector(ot.dirHT,.006),f])n(new le(new Yt(.02,14,10),s.frame)).position.copy(C);n(new le(new jt(.021,.021,.075,16).rotateX(Math.PI/2),s.frame)).position.copy(r),n(new le(new Yt(.019,12,8),s.frame)).position.copy(l).addScaledVector(a,-.01);let p=l.clone().lerp(i,.3);n(zn(F(p.x,p.y,-.035),F(p.x,p.y,.035),.005,.005,s.frame,6)),n(new le(new Wt(.02,.03,.1),s.alloy)).position.set(p.x-.012,p.y-.005,0),n(zn(F(r.x-.06,r.y-.01,-.06),F(i.x+.12,i.y-.09,-.075),.007,.006,s.alloy,8));let x=ot.saddle;n(zn(l.clone().addScaledVector(a,-.02),x.clone().addScaledVector(a,-.045),.0118,.0118,s.chrome,14));let g=Ci(26,22,C=>F(x.x-.115+C*.255,x.y-.012+.006*Math.sin(C*Math.PI)-.004*C,0),F(0,1,0),(C,ne,de)=>{let xe=C<.18?wt(.07,.088,Math.sin(C/.18*Math.PI/2)):wt(.088,.024,Math.pow((C-.18)/.82,.75)),Ke=Math.sin(ne),Xe=Math.cos(ne),mt=wt(.04,.018,C);de[0]=Xe*xe*(Ke<0?.94:1),de[1]=Ke>0?Ke*.014*(1-.4*Math.abs(Xe)):Ke*mt}),m=n(new le(g,s.leather));for(let C=0;C<7;C++){let ne=-.9+C*.3;n(new le(new Yt(.0042,6,4),s.copper)).position.set(x.x-.112+Math.abs(Math.sin(ne))*.02,x.y-.012,Math.sin(ne)*.076)}for(let C of[-1,1]){let ne=[];for(let de=0;de<=60;de++){let xe=de/60*Nt*6;ne.push(F(x.x-.085+Math.cos(xe)*.011,x.y-.09+de/60*.055,C*.045+Math.sin(xe)*.011))}n(new le(new Ei(new Gn(ne),120,.0021,5),s.chrome)),n(zn(F(x.x-.085,x.y-.092,C*.045),F(x.x+.1,x.y-.03,C*.012),.003,.003,s.chrome,6))}n(new le(new Wt(.03,.022,.06),s.chrome)).position.copy(x).addScaledVector(a,-.06);let _=(C,ne,de)=>{let xe=[],Ke=[];for(let Se=0;Se<=40;Se++){let Y=wt(C,ne,Se/40);for(let te=0;te<=8;te++){let Me=wt(-1.15,1.15,te/8),De=de+Math.cos(Me)*.012;xe.push(Math.cos(Y)*De,Math.sin(Y)*De,Math.sin(Me)*.032)}}for(let Se=0;Se<40;Se++)for(let Y=0;Y<8;Y++){let te=Se*9+Y,Me=te+8+1;Ke.push(te,Me,te+1,te+1,Me,Me+1)}let N=new ct;return N.setAttribute("position",new Oe(xe,3)),N.setIndex(Ke),N.computeVertexNormals(),N},y=s.frame.clone();y.side=Kt,n(new le(_(25*On,205*On,ot.R+.016),y)).position.copy(i);let A=n(new le(new qs(.018,.035,.04,2,.006),s.rearLight));A.position.set(i.x+Math.cos(160*On)*(ot.R+.04),i.y+Math.sin(160*On)*(ot.R+.04),0),A.rotation.z=-20*On;function E(){let C=new Pt,ne=ot.R,de=ot.tire,xe=new Ms(ne-de,de,14,96);{let Y=xe.attributes.position,te=new Float32Array(Y.count*3),Me=new ee("#1b1b1c"),De=new ee("#c79a5e");for(let it=0;it<Y.count;it++){let Dt=Math.hypot(Y.getX(it),Y.getY(it)),G=je(ne-de*.75,ne-de*.45,Dt),W=De.clone().lerp(Me,G);te.set([W.r,W.g,W.b],it*3)}xe.setAttribute("color",new dt(te,3))}n(new le(xe,s.tire),C);let Ke=n(new le(new Ms(ne-de*2-.003,.0085,8,96),s.alloy),C);Ke.scale.z=1.5;let Xe=[R(.006,-.07),R(.006,-.05),R(.016,-.048),R(.03,-.036),R(.03,-.03),R(.014,-.026),R(.012,0),R(.014,.026),R(.03,.03),R(.03,.036),R(.016,.048),R(.006,.05),R(.006,.07)];n(new le(new Fi(Xe,20).rotateX(Math.PI/2),s.chrome),C);let mt=[],N=ne-de*2-.01;for(let Y=0;Y<32;Y++){let te=Y/32*Nt,Me=Y%2?1:-1,De=(Y>>1)%2?1:-1,it=te+De*67.5*On;mt.push(zr(F(Math.cos(it)*.027,Math.sin(it)*.027,Me*.033),F(Math.cos(te)*N,Math.sin(te)*N,Me*.003),.00115,.00115,4,!0))}n(new le(Sn(mt),s.chrome),C).castShadow=!0;let Se=n(new le(new Wt(.05,.016,.008),s.reflectO),C);return Se.position.set(0,ne*.55,0),Se.rotation.z=Math.PI/2,n(new le(new jt(.003,.003,.03,6),s.chrome),C).position.set(0,-(N+.004),0),C}let R=(C,ne)=>new ce(C,ne),S=E();S.position.copy(i),t.add(S);let M=new Pt;M.position.copy(ot.P0);let w=new Zt().setFromUnitVectors(Up,ot.dirHT);M.quaternion.copy(w);let D=new Pt;M.add(D);let U=new Pt;U.quaternion.copy(w).invert(),U.position.copy(ot.P0).negate().applyQuaternion(U.quaternion),D.add(U),t.add(M);let z=E();z.position.copy(o),U.add(z);let V=c(.335),ie=F(Math.sin(70*On),Math.cos(70*On),0);for(let C of[-1,1]){let ne=new Gn([F(V.x,V.y-.01,C*.046),c(.2).addScaledVector(ie,.004).setZ(C*.049),c(.08).addScaledVector(ie,.02).setZ(C*.05),F(o.x,o.y,C*.05)]);n(new le(new Ei(ne,20,.0105,10),s.frame),U)}n(new le(new Wt(.05,.022,.115),s.frame),U).position.copy(V).addScaledVector(ot.dirHT,-.005),n(zn(c(.46),c(.57),.0112,.0112,s.chrome,12),U);let J=c(.565),re=F(J.x+.065,J.y+.012,0);n(zn(J,re,.0115,.0115,s.chrome,12),U),n(new le(new Yt(.0128,12,8),s.chrome),U).position.copy(J);let $=C=>[F(re.x,re.y,0),F(re.x+.012,re.y+.004,C*.1),F(re.x-.025,re.y+.014,C*.2),F(re.x-.105,re.y+.02,C*.255),F(re.x-.235,re.y+.016,C*.27)];for(let C of[-1,1])n(new le(new Ei(new Gn($(C)),40,.0112,10),s.chrome),U);let Q={};for(let C of[-1,1]){let ne=F(re.x-.12,re.y+.0195,C*.258),de=F(re.x-.236,re.y+.016,C*.27),xe=n(zn(ne,de,.0165,.0175,s.leather,14),U);n(new le(new Yt(.0176,12,8),s.leather),U).position.copy(de),Q[C]={a:ne,b:de,c:ne.clone().lerp(de,.5)};let Ke=new Gn([F(ne.x+.012,ne.y-.005,C*.24),F(ne.x-.02,ne.y-.035,C*.25),F(ne.x-.075,ne.y-.04,C*.262),F(ne.x-.1,ne.y-.028,C*.266)]);n(new le(new Ei(Ke,16,.0045,6),s.alloy),U);let Xe=new Gn([F(ne.x+.012,ne.y-.004,C*.235),F(ne.x+.09,ne.y-.03,C*.2),F(V.x+.06,V.y+.11,C*.06),F(V.x+.02,V.y+.02,C*.01)]);n(new le(new Ei(Xe,24,.0028,5),s.dark),U)}n(new le(new Wt(.02,.03,.1),s.alloy),U).position.copy(V).add(F(.012,-.03,0));let se=new Pt;se.position.set(re.x+.006,re.y+.012,-.085),U.add(se);let fe=n(new le(new Yt(.024,20,12,0,Nt,0,Math.PI/2),s.chrome),se);fe.position.y=.012,n(new le(new jt(.004,.004,.016,8),s.chrome),se).position.y=.004;let Ge=new Pt;Ge.position.set(-.012,.012,.016),se.add(Ge),n(new le(new Wt(.03,.004,.008),s.alloy),Ge).position.x=-.012,n(new le(new jt(.006,.006,.006,10),s.alloy),Ge).position.set(-.028,.002,0),n(new le(_(-30*On,145*On,ot.R+.016),y),U).position.copy(o);let K=new gt({color:12159570,roughness:.85});K.customProgramCacheKey=()=>"wicker",K.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP = position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <color_fragment>",`#include <color_fragment>
        float u = (vOP.x + vOP.z) * 70.0, v = vOP.y * 95.0;
        float row = floor(v), stake = sin(u * 3.14159);
        float over = mod(row, 2.0) < 1.0 ? stake : -stake;
        float strand = 0.55 + 0.45 * sin(fract(v) * 3.14159);
        diffuseColor.rgb *= (0.62 + 0.38 * strand) * (0.86 + 0.14 * over);`)};let oe=.31,Pe=.36,_e=.2,Ze=.05,nt=(C,ne,de)=>{let xe=new Jn;return xe.moveTo(-C/2+de,-ne/2),xe.lineTo(C/2-de,-ne/2),xe.quadraticCurveTo(C/2,-ne/2,C/2,-ne/2+de),xe.lineTo(C/2,ne/2-de),xe.quadraticCurveTo(C/2,ne/2,C/2-de,ne/2),xe.lineTo(-C/2+de,ne/2),xe.quadraticCurveTo(-C/2,ne/2,-C/2,ne/2-de),xe.lineTo(-C/2,-ne/2+de),xe.quadraticCurveTo(-C/2,-ne/2,-C/2+de,-ne/2),xe},We=nt(oe,Pe,Ze),$e=nt(oe-.016,Pe-.016,Ze-.008);We.holes.push($e);let he=new Bi(We,{depth:_e,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2),ge=new Pt,L=re.x+.2,Ve=re.y-.155;ge.position.set(L,Ve,0),U.add(ge),n(new le(he,K),ge),n(new le(new Wt(oe-.01,.012,Pe-.01),K),ge).position.y=.006;let pe=nt(oe,Pe,Ze).getPoints(10).map(C=>F(C.x,_e,-C.y)).filter((C,ne,de)=>ne===0||C.distanceTo(de[ne-1])>1e-5).filter((C,ne,de)=>ne<de.length-1||C.distanceTo(de[0])>1e-5);n(new le(new Ei(new Gn(pe,!0),80,.011,6,!0),new gt({color:10121021,roughness:.8})),ge);for(let C of[-1,1])n(zn(F(L-.02,Ve+.004,C*.08),F(o.x+.005,o.y+.012,C*.058),.0045,.0045,s.chrome,6),U),n(zn(F(L-oe/2,Ve+_e*.75,C*.06),F(re.x+.004,re.y-.004,C*.06),.006,.006,s.leather,6),U);n(new le(new jt(.03,.026,.06,18).rotateZ(Math.PI/2),s.chrome),U).position.set(L+oe/2+.03,Ve+.05,0);let ve=n(new le(new Eo(.027,20).rotateY(Math.PI/2),s.lens),U);ve.position.set(L+oe/2+.0605,Ve+.05,0);let Le=new Ro(16773590,0,38,.42,.55,1.4);Le.position.copy(ve.position),Le.target.position.set(ve.position.x+6,0,0),U.add(Le,Le.target);let Ue=[],P=new gt({vertexColors:!0,metalness:.55,roughness:.28}),b=new gt({color:9413557,metalness:.3,roughness:.4,side:Kt}),X=new gt({color:1118481,roughness:.1}),ue=Ci(26,14,C=>F(wt(-.15,.15,C),0,0),F(0,1,0),Xo(C=>{let ne=Math.pow(Math.sin(Math.PI*Math.pow(yn(C*.96+.03,0,1),.85)),.75);return[.022*ne+.002,.05*ne+.003,0]}));{let C=ue.attributes.position,ne=new Float32Array(C.count*3),de=new ee("#3f6f8f"),xe=new ee("#c8d6e0"),Ke=new ee("#f4f7f8");for(let Xe=0;Xe<C.count;Xe++){let mt=C.getY(Xe),N=mt>0?xe.clone().lerp(de,je(0,.04,mt)):xe.clone().lerp(Ke,je(0,-.03,mt));ne.set([N.r,N.g,N.b],Xe*3)}ue.setAttribute("color",new dt(ne,3))}let me=new ct;me.setAttribute("position",new Oe([0,0,0,-.07,.045,0,-.05,0,0,-.07,-.045,0],3)),me.setIndex([0,1,2,0,2,3]),me.computeVertexNormals();let ae=new ct;ae.setAttribute("position",new Oe([.04,.045,0,-.05,.05,0,-.03,.075,0],3)),ae.setIndex([0,1,2]),ae.computeVertexNormals(),[[-.03,.1,.04,.5,.25,.1],[.05,.13,-.06,-.35,-.2,-.15],[-.01,.17,-.01,.15,.55,1.35]].forEach(([C,ne,de,xe,Ke,Xe],mt)=>{let N=new Pt;N.position.set(C,ne,de),N.rotation.set(Xe,xe,Ke),n(new le(ue,P),N);let Se=new Pt;Se.position.x=-.148,N.add(Se),n(new le(me,b),Se),n(new le(ae,b),N);for(let Y of[-1,1])n(new le(new Yt(.006,8,6),X),N).position.set(.115,.012,Y*.014);N.scale.setScalar(mt===2?1.15:1),ge.add(N),Ue.push({g:N,tail:Se,base:N.rotation.clone(),flop:0})});let Ye=new Pt;Ye.position.copy(r),t.add(Ye);let He=n(new le(new Bi(Ng(ot.ringT,ot.r1,ot.r1-.011),{depth:.003,bevelEnabled:!1,curveSegments:4}),s.alloy),Ye);He.position.z=ot.chainZ-.0015;for(let C=0;C<5;C++){let ne=C/5*Nt+Math.PI/2,de=n(new le(new Wt(ot.r1-.006,.011,.004),s.alloy),Ye);de.position.set(Math.cos(ne)*(ot.r1-.006)/2,Math.sin(ne)*(ot.r1-.006)/2,ot.chainZ+.002),de.rotation.z=ne}n(new le(new jt(.012,.012,.15,12).rotateX(Math.PI/2),s.alloy),Ye);let Je={};for(let C of[1,-1]){let ne=C,de=C*.075;n(new le(new qs(.024,ot.crank+.03,.012,2,.005),s.alloy),Ye).position.set(0,ne*ot.crank/2,de),n(new le(new jt(.009,.009,.016,10).rotateX(Math.PI/2),s.alloy),Ye).position.set(0,0,de);let Ke=new Pt;Ke.position.set(0,ne*ot.crank,de),Ye.add(Ke),n(zn(F(0,0,0),F(0,0,C*(ot.pedalZ-.075+.045)),.0045,.0045,s.chrome,8),Ke);let Xe=new Pt;Xe.position.z=C*(ot.pedalZ-.075),Ke.add(Xe),n(new le(new qs(.1,.014,.008,2,.003),s.dark),Xe).position.z=-.038,n(new le(new qs(.1,.014,.008,2,.003),s.dark),Xe).position.z=.038;for(let mt of[-.045,.045])n(new le(new Wt(.008,.012,.076),s.dark),Xe).position.x=mt;n(new le(new jt(.008,.008,.07,10).rotateX(Math.PI/2),s.alloy),Xe);for(let mt of[-.051,.051])n(new le(new Wt(.004,.009,.04),s.reflectO),Xe).position.x=mt;Je[C]=Ke}let pt=new Pt;pt.position.copy(i),t.add(pt),n(new le(new Bi(Ng(ot.cogT,ot.r2,.01),{depth:.003,bevelEnabled:!1,curveSegments:4}),s.chrome),pt).position.z=ot.chainZ-.0015,n(new le(new jt(.016,.016,.014,16).rotateX(Math.PI/2),s.dark),pt).position.z=ot.chainZ-.009;let we=(()=>{let C=F(r.x,r.y,0),ne=F(i.x,i.y,0),de=ot.r1,xe=ot.r2,Ke=C.distanceTo(ne),Xe=ne.clone().sub(C).divideScalar(Ke),mt=F(-Xe.y,Xe.x,0),N=(de-xe)/Ke,Se=Math.sqrt(1-N*N),Y=Xe.clone().multiplyScalar(N).addScaledVector(mt,Se),te=Xe.clone().multiplyScalar(N).addScaledVector(mt,-Se),Me=Y.y>te.y?Y:te,De=Y.y>te.y?te:Y,it=C.clone().addScaledVector(Me,de),Dt=ne.clone().addScaledVector(Me,xe),G=C.clone().addScaledVector(De,de),W=ne.clone().addScaledVector(De,xe),Be=Math.atan2(Me.y,Me.x),ke=Math.atan2(De.y,De.x),et=ke,ht=Be,lt=(Be-ke+Nt)%Nt,ut=Nt-lt,Qe=Dt.distanceTo(it),vt=de*lt,Mt=G.distanceTo(W),kt=xe*ut,Ut=Qe+vt+Mt+kt,$t=(Te,at)=>{if(Te=(Te%Ut+Ut)%Ut,Te<Qe)return at.lerpVectors(Dt,it,Te/Qe);if(Te-=Qe,Te<vt){let xt=Be-Te/de;return at.set(C.x+Math.cos(xt)*de,C.y+Math.sin(xt)*de,0)}if(Te-=vt,Te<Mt)return at.lerpVectors(G,W,Te/Mt);Te-=Mt;let At=et-Te/xe;return at.set(ne.x+Math.cos(At)*xe,ne.y+Math.sin(At)*xe,0)},Ct=Math.round(Ut/ot.pitch),Ft=Ut/Ct,xn=new qs(Ft*1.18,.0078,.0072,1,.0028),on=new vs(xn,new gt({color:7172214,metalness:.85,roughness:.38}),Ct);on.castShadow=!0;let T=new ee(10133158),O=new ee(4869458);for(let Te=0;Te<Ct;Te++)on.setColorAt(Te,Te%2?T:O);let Z=F(),q=F(),B=F(),be=new Zt,j=F(1,1,1),k=F(0,0,1),ze=new ft,tt=F(),st=Te=>{for(let at=0;at<Ct;at++){let At=Te+at*Ft;$t(At,Z),$t(At+Ft,q),B.addVectors(Z,q).multiplyScalar(.5),B.z=ot.chainZ,tt.subVectors(q,Z).normalize(),be.setFromAxisAngle(k,Math.atan2(tt.y,tt.x)),ze.compose(B,be,j),on.setMatrixAt(at,ze)}on.instanceMatrix.needsUpdate=!0};return st(0),t.add(on),{update:st,total:Ut,N:Ct}})();return e.traverse(C=>{C.isMesh&&(C.userData.part=C.userData.part||"bike")}),se.traverse(C=>{C.userData.part="bell"}),ge.traverse(C=>{C.userData.part="basket"}),{root:e,frame:t,steer:D,steerPivot:M,steerC:U,wheelR:S,wheelF:z,crank:Ye,pedals:Je,cog:pt,chain:we,bellDome:fe,bellLever:Ge,bellG:se,headlight:Le,lensMat:s.lens,rearLightMat:s.rearLight,grip:Q,fishes:Ue,basket:ge,mat:s}}var sn=Bb();yt.add(sn.root);function gp(s,e=0){let t=[],n=[],i=[],o=new ee(s?"#8d9196":"#ffffff"),a=new ee(s?"#141416":"#f1efe9"),c=new ee;for(let h=0;h<=10;h++){let f=h/10,u=.5*Math.pow(Math.sin(Math.PI*yn(.1+f*.92,0,1)),.65),d=-e*f*f;t.push(f,d-.07,-u,f,d+.06*(1-f*.7),0,f,d-.07,u*.8),c.lerpColors(o,a,s?je(.05,.45,f):f*.5);for(let p=0;p<3;p++){let x=p===1?.92:1;n.push(c.r*x,c.g*x,c.b*x)}if(h>0){let p=(h-1)*3,x=h*3;i.push(p,x,p+1,p+1,x,x+1,p+1,x+1,p+2,p+2,x+1,x+2)}}let l=new ct;return l.setAttribute("position",new Oe(t,3)),l.setAttribute("color",new Oe(n,3)),l.setIndex(i),l.computeVertexNormals(),l}function zb(){let s=new Pt,e=G=>new ee(G),t=new Pn({vertexColors:!0,roughness:.78,metalness:0,sheen:1,sheenRoughness:.45,sheenColor:e("#fff4e4")}),n=new Pn({vertexColors:!0,roughness:.7,metalness:0,sheen:.8,sheenRoughness:.5,sheenColor:e("#ffffff"),side:Kt}),i=new Pn({vertexColors:!0,roughness:.38,clearcoat:.6,clearcoatRoughness:.35}),r=new Pn({color:e("#f3a743"),roughness:.5,sheen:.6,sheenColor:e("#ffd59a"),sheenRoughness:.4,side:Kt}),o=new Pn({color:e("#f08b33"),roughness:.55,clearcoat:.3,clearcoatRoughness:.5}),a=new Pn({color:e("#f39a45"),roughness:.6,sheen:.5,sheenColor:e("#ffc890"),side:Kt}),c=new gt({color:3814192,roughness:.4}),l=new Pn({vertexColors:!0,roughness:.15,clearcoat:1,clearcoatRoughness:.05}),h=new Pn({color:e("#f2b57e"),roughness:.55}),f=[],u=(G,W=!0)=>(G.castShadow=W,G.receiveShadow=!0,G.userData.part="pelican",f.push(G),G),d=new Pt;s.add(d);let p=new Pt;d.add(p);let x=Ci(46,36,G=>F(wt(-.33,.31,G),.014*Math.sin(G*Math.PI),0),F(0,1,0),(G,W,Be)=>{let ke=Math.pow(G,1.15),et=Math.max(Math.pow(Math.sin(Math.PI*ke),.52),.12*(1-G)),ht=.2*et*(1-.2*(1-G)*(1-G)),lt=.158*et,ut=.2*Math.max(Math.pow(Math.sin(Math.PI*Math.pow(G,1.25)),.58),.1*(1-G)),Qe=Math.sin(W),vt=Math.cos(W);Be[0]=vt*ht*(Qe<0?1+.06*-Qe:1),Be[1]=Qe>=0?Qe*lt:Qe*ut});{let G=x.attributes.position,W=new Float32Array(G.count*3),Be=e("#f8f6f1"),ke=e("#f1e7d5"),et=e("#f3dc95"),ht=e("#d9d4cb"),lt=new ee;for(let ut=0;ut<G.count;ut++){let Qe=G.getX(ut),vt=G.getY(ut),Mt=G.getZ(ut);lt.copy(Be).lerp(ke,je(.02,-.12,vt)*.8),lt.lerp(et,je(.14,.28,Qe)*je(.06,-.06,vt)*je(.13,0,Math.abs(Mt))*.55),lt.lerp(ht,je(-.11,-.19,vt)*.5),W[ut*3]=lt.r,W[ut*3+1]=lt.g,W[ut*3+2]=lt.b}x.setAttribute("color",new dt(W,3))}let g=t.clone();g.customProgramCacheKey=()=>"featherScales",g.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjPos = position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vObjPos;
      vec3 featherPerturb(vec3 sp, vec3 sn, vec2 dh, float fd) {
        vec3 sx = normalize(dFdx(sp)), sy = normalize(dFdy(sp));
        vec3 r1 = cross(sy, sn), r2 = cross(sn, sx);
        float det = dot(sx, r1) * fd;
        return normalize(abs(det) * sn - sign(det) * (dh.x * r1 + dh.y * r2));
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        float ang = atan(vObjPos.z, vObjPos.y);
        float cu = vObjPos.x / 0.05;
        float row = floor(cu);
        float cv = ang * 3.6 + mod(row, 2.0) * 0.5;
        vec2 f = vec2(fract(cv) - 0.5, fract(cu));
        float d = length(vec2(f.x * 1.1, (f.y - 0.95) * 0.95));
        float hgt = smoothstep(0.8, 0.22, d) * smoothstep(-0.2, 0.05, vObjPos.y + 0.12);
        float fw = clamp(1.0 - max(fwidth(cu), fwidth(cv)) * 1.4, 0.0, 1.0);
        normal = featherPerturb(-vViewPosition, normal, vec2(dFdx(hgt), dFdy(hgt)) * 0.4 * fw, faceDirection);
        diffuseColor.rgb *= mix(1.0, 0.96 + 0.04 * hgt, fw);
      }`)},p.add(u(new le(x,g)));for(let G of[-1,1]){let W=u(new le(new Yt(1,20,14),t));Ht(W.geometry,"#f2ece2"),W.scale.set(.12,.09,.085),W.position.set(-.06,-.12,G*.105),W.rotation.z=-.5,p.add(W)}let m=gp(!1),_=gp(!0),y=gp(!0,.9),v=new Pt;v.position.set(-.3,.035,0),d.add(v);{let G=[];for(let Be=0;Be<14;Be++){let ke=(Be/13-.5)*2;G.push({x:.03,y:-Math.abs(ke)*.012+Be%2*.004,z:ke*.07,ry:Math.PI+ke*.5,rz:-.22-Math.abs(ke)*.08,sx:.19-Math.abs(ke)*.04,sy:.055,sz:.055})}let W=mi(m,n,G,{colorJitter:.05});W.userData.part="pelican",f.push(W),v.add(W)}let A={hip:{1:F(-.08,-.115,.1),[-1]:F(-.08,-.115,-.1)},shoulder:{1:F(.16,.085,.15),[-1]:F(.16,.085,-.15)},neck:F(.265,.07,0),pri:{1:F(-.42,.07,.07),[-1]:F(-.42,.07,-.07)},sec:{1:F(-.3,-.07,.2),[-1]:F(-.3,-.07,-.2)},cov:{1:F(-.2,.03,.21),[-1]:F(-.2,.03,-.21)},side:{1:F(0,.38,1).normalize(),[-1]:F(0,.38,-1).normalize()}},E=30,R=22,S=new fc(E,R,!1,!0);{let G=new Float32Array((E*R+1)*3).fill(.97),W=e("#f8f6f1"),Be=e("#f4e0a0");for(let ke=0;ke<E;ke++)for(let et=0;et<R;et++){let ht=ke/(E-1),lt=et/R*Nt,ut=W.clone().lerp(Be,je(.25,0,ht)*je(.2,1,Math.sin(lt))*.45);G.set([ut.r,ut.g,ut.b],(ke*R+et)*3)}S.geo.setAttribute("color",new dt(G,3))}let M=u(new le(S.geo,t));M.frustumCulled=!1,s.add(M);let w=Array.from({length:E},()=>F()),D=Array.from({length:E},()=>F()),U=new Pt;s.add(U);let z=Ci(26,24,G=>F(wt(-.075,.072,G),.004*Math.sin(G*Math.PI),0),F(0,1,0),(G,W,Be)=>{let ke=Math.pow(Math.sin(Math.PI*yn(G*.93+.02,0,1)),.5),et=Math.sin(W),ht=Math.cos(W),lt=.052*ke*(1-.25*G*G)+(G>.85?.004:0),ut=.056*ke*(1-.12*G);Be[0]=ht*lt,Be[1]=et*ut*(et>0?1:.9)});{let G=z.attributes.position,W=new Float32Array(G.count*3),Be=e("#f8f6f1"),ke=e("#f2b07c"),et=new ee;for(let ht=0;ht<G.count;ht++){let lt=G.getX(ht),ut=G.getY(ht),Qe=G.getZ(ht),vt=Math.hypot(lt-.026,(ut-.012)*1.3)/.03,Mt=je(.02,.06,lt)*je(.03,-.01,Math.abs(ut-0));et.copy(Be).lerp(ke,Math.max(je(1,.55,vt)*je(.02,.04,Math.abs(Qe)),Mt*.85)),W.set([et.r,et.g,et.b],ht*3)}z.setAttribute("color",new dt(W,3))}U.add(u(new le(z,t)));{let G=[];for(let Be=0;Be<7;Be++){let ke=(Be/6-.5)*2;G.push({x:-.055,y:.03-Math.abs(ke)*.01,z:ke*.018,ry:Math.PI+ke*.35,rz:.18+Be%2*.1,sx:.05,sy:.02,sz:.02})}let W=mi(m,n,G);W.userData.part="pelican",f.push(W),U.add(W)}let V=[];for(let G of[-1,1]){let W=new Yt(.0108,20,14),Be=W.attributes.position,ke=new Float32Array(Be.count*3),et=e("#050505"),ht=e("#d9c27a"),lt=e("#7a5a2a"),ut=e("#e8e0d0"),Qe=new ee;for(let $t=0;$t<Be.count;$t++){let Ct=Be.getZ($t)/.0108;Ct>.9?Qe.copy(et):Ct>.62?Qe.copy(ht).lerp(lt,je(.78,.64,Ct)):Qe.copy(ut),ke.set([Qe.r,Qe.g,Qe.b],$t*3)}W.setAttribute("color",new dt(ke,3));let vt=new Pt;vt.position.set(.027,.013,G*.044),vt.rotation.y=G>0?.35:Math.PI-.35;let Mt=u(new le(W,l),!1);vt.add(Mt);let kt=u(new le(new Yt(.0119,18,10,0,Nt,0,Math.PI*.55),h),!1);vt.add(kt);let Ut=u(new le(new Ms(.0108,.0022,6,20),h),!1);Ut.position.z=.0035,vt.add(Ut),U.add(vt),V.push(kt)}let ie=.4,J=G=>F(.045+G*ie,.004-.018*G-.012*G*G*G,0),re=Ci(40,20,J,F(0,1,0),(G,W,Be)=>{let ke=wt(.03,.0155,je(0,.7,G))+.003*je(.85,.97,G)-.012*je(.97,1,G),et=wt(.033,.0105,je(0,.55,G))+.006*je(.86,.98,G)-.008*je(.98,1,G),ht=Math.sin(W),lt=Math.cos(W);Be[0]=lt*ke,Be[1]=ht>0?Math.pow(ht,.8)*et:ht*.0045});{let G=re.attributes.position,W=new Float32Array(G.count*3),Be=e("#eca15a"),ke=e("#f4a536"),et=e("#e8792c"),ht=e("#d24a2e"),lt=e("#e58c3a"),ut=new ee;for(let Qe=0;Qe<G.count;Qe++){let vt=(G.getX(Qe)-.045)/ie;ut.copy(Be).lerp(ke,je(0,.25,vt)).lerp(et,je(.6,.92,vt)).lerp(ht,je(.93,.98,vt)),ut.lerp(lt,je(.004,0,Math.abs(G.getZ(Qe)))*.6*(1-je(.9,.95,vt))),W.set([ut.r,ut.g,ut.b],Qe*3)}re.setAttribute("color",new dt(W,3))}U.add(u(new le(re,i)));{let G=u(new le(new fi(.0085,.028,10),new Pn({color:e("#c9432c"),roughness:.35,clearcoat:.6}))),W=J(1);G.position.set(W.x-.004,W.y-.006,0),G.rotation.z=Math.PI*.92,U.add(G)}{let G=new Jn;G.moveTo(0,0),G.lineTo(.032,0),G.quadraticCurveTo(.024,.014,.01,.015),G.closePath();let W=new Bi(G,{depth:.005,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:2});W.translate(0,0,-.0025);let Be=u(new le(W,new Pn({color:e("#f0a03a"),roughness:.45,clearcoat:.4}))),ke=J(.55);Be.position.set(ke.x-.016,ke.y+.006,0),Be.rotation.z=-.07,U.add(Be)}let $=new Pt;$.position.set(.05,-.012,0),U.add($);let se=Ci(34,14,G=>F(G*(ie-.01),.0085-.018*G-.012*G*G*G,0),F(0,1,0),(G,W,Be)=>{let ke=wt(.028,.0145,je(0,.7,G))-.006*je(.9,1,G),et=Math.sin(W),ht=Math.cos(W);Be[0]=ht*ke,Be[1]=et>0?et*.003:et*.006});Ht(se,"#f3a13c"),$.add(u(new le(se,i)));let fe=new Pt;$.add(fe);let Ge=G=>.095*Math.pow(Math.sin(Math.PI*yn(.18+G*.82,0,1)),.9)*(1-.3*G)+.004,Ce=Ci(34,22,G=>F(wt(-.075,ie-.035,G),.007-.022*G,0),F(0,1,0),(G,W,Be)=>{let ke=Ge(G)*(G<.12?wt(.75,1,G/.12):1),et=wt(.034,.012,je(0,1,G)),ht=Math.sin(W),lt=Math.cos(W);Be[0]=lt*et*(1+.55*Math.max(0,-ht)),Be[1]=(ht-1)*ke*.5});fe.add(u(new le(Ce,r)));let K={femur:.26,tibio:.34,tarsus:.15},oe={},Pe=(G,W,Be)=>{let ke=G.attributes.position;for(let et=0;et<ke.count;et++){let ht=ke.getY(et),lt=1+W*Math.pow(Math.abs(Math.sin(ht*Be)),3);ke.setX(et,ke.getX(et)*lt),ke.setZ(et,ke.getZ(et)*lt)}return G.computeVertexNormals(),G};function _e(G){let W=[],Be=[],et=[{a:-58,L:.052,r:.0062},{a:-24,L:.08,r:.0072},{a:0,L:.098,r:.0078},{a:22,L:.092,r:.0074}].map(Mt=>{let kt=Mt.a*On*G,Ut=F(Math.cos(kt),0,Math.sin(kt)),$t=[];for(let Ct=0;Ct<=8;Ct++){let Ft=Ct/8,xn=Mt.L*Ft,on=je(.62,1,Ft);$t.push(F(Ut.x*xn*(1-.18*on),.008-on*on*.026,Ut.z*xn))}return{pts:$t,tp:Mt}});for(let{pts:Mt,tp:kt}of et){let Ut=new Gn(Mt);W.push(Ci(14,8,xn=>Ut.getPoint(xn),F(0,1,0),Xo(xn=>{let on=kt.r*(1-.55*xn);return[on,on*.8]})));let $t=Ut.getPoint(1),Ct=Ut.getTangent(1),Ft=new fi(.0035,.014,6);Ft.applyQuaternion(new Zt().setFromUnitVectors(Up,Ct)),Ft.translate($t.x+Ct.x*.005,$t.y+Ct.y*.005,$t.z+Ct.z*.005),Be.push(null),W.push({claw:Ft})}let ht=[],lt=[];for(let Mt=0;Mt<3;Mt++){let kt=et[Mt].pts,Ut=et[Mt+1].pts,$t=ht.length/3,Ct=8;for(let Ft=0;Ft<=Ct;Ft++){let xn=Ft/Ct*.9,on=kt[Math.round(xn*8)],T=Ut[Math.round(xn*8)],O=1-.28*Math.pow(Math.sin(xn/.9*Math.PI),1.5)*(xn>.2?1:0),Z=on.clone().lerp(T,.5),q=Z.clone().lerp(on,1),B=Z.clone().lerp(T,1),be=Z.clone().multiplyScalar(O);if(be.y=(on.y+T.y)/2-.0015,ht.push(q.x,q.y-.001,q.z,be.x,be.y,be.z,B.x,B.y-.001,B.z),Ft>0){let j=$t+(Ft-1)*3,k=$t+Ft*3;lt.push(j,k,j+1,j+1,k,k+1,j+1,k+1,j+2,j+2,k+1,k+2)}}}let ut=new ct;ut.setAttribute("position",new Oe(ht,3)),ut.setIndex(lt),ut.computeVertexNormals();let Qe=W.filter(Mt=>Mt.claw).map(Mt=>Mt.claw),vt=W.filter(Mt=>!Mt.claw);return vt.push(new Yt(.013,12,10).scale(1.3,.8,1.1).translate(-.004,.009,0)),{toes:Sn(vt),web:ut,claws:Sn(Qe)}}for(let G of[1,-1]){let W={s:G};W.femur=u(new le(new Fi([[0,-.08],[.05,-.05],[.078,.08],[.074,.35],[.06,.62],[.044,.86],[.033,.98],[.018,1.04],[0,1.06]].map(([ke,et])=>new ce(ke,et)),20),t)),Ht(W.femur.geometry,"#f3eee5"),W.drum=u(new le(new Yt(1,16,12),o)),W.tibio=u(new le(new jt(.0155,.026,1,12,1).translate(0,.5,0),o)),W.ankle=u(new le(new Yt(.0185,12,10),o)),W.tarsus=u(new le(Pe(new jt(.0138,.0165,1,12,24).translate(0,.5,0),.06,70),o));let Be=_e(G);W.foot=new Pt,W.foot.add(u(new le(Be.toes,o)),u(new le(Be.web,a)),u(new le(Be.claws,c))),s.add(W.femur,W.drum,W.tibio,W.ankle,W.tarsus,W.foot),W.H=F(),W.K=F(),W.A=F(),W.B=F(),oe[G]=W}let Ze={hum:.17,fore:.25,hand:.17},nt={},We=10,$e=12,he=11,ge=9,L=6,Ve=3;for(let G of[1,-1]){let W={s:G};W.edge=new fc(18,14,!0,!0),W.edgeMesh=u(new le(W.edge.geo,t)),W.edgeMesh.frustumCulled=!1,Ht(W.edge.geo,"#f6f3ec"),W.edgePts=Array.from({length:18},()=>F());let Be=9,ke=new ct,et=(Be+1)*(Be+2)/2;ke.setAttribute("position",new dt(new Float32Array(et*3),3));let ht=[],lt=Qe=>Qe*(Be+1)-Qe*(Qe-1)/2;for(let Qe=0;Qe<Be;Qe++)for(let vt=0;vt<Be-Qe;vt++){let Mt=lt(Qe)+vt,kt=Mt+1,Ut=lt(Qe+1)+vt;ht.push(Mt,kt,Ut),vt<Be-Qe-1&&ht.push(kt,Ut+1,Ut)}ke.setIndex(ht),Ht(ke,"#f4f1ea"),W.patch=ke,W.PN=Be,W.patchMesh=u(new le(ke,n)),W.patchMesh.frustumCulled=!1,W.dark=new vs(_,n,We+$e),W.white=new vs(m,n,he+ge+L+Ve);for(let Qe of[W.dark,W.white])Qe.castShadow=!0,Qe.receiveShadow=!0,Qe.frustumCulled=!1,Qe.userData.part="pelican",f.push(Qe);let ut=new ee;for(let Qe=0;Qe<We+$e;Qe++)W.dark.setColorAt(Qe,ut.setScalar(.9+.1*ji(Qe,G+5)));for(let Qe=0;Qe<W.white.count;Qe++)W.white.setColorAt(Qe,ut.setScalar(.94+.06*ji(Qe,G+9)));W.wrist=u(new le(new Yt(.025,14,10),t)),Ht(W.wrist.geometry,"#f6f3ec"),s.add(W.edgeMesh,W.patchMesh,W.dark,W.white,W.wrist),W.Sh=F(),W.E=F(),W.Wr=F(),W.Ht=F(),nt[G]=W}let pe=new ft,Fe=(G,W)=>W.copy(G).applyMatrix4(pe),ve=F(),Le=F(),Ue=F(),P=new Zt,b=new Zt,X=F(0,0,1),ue=F(0,1,0),me=F(),ae=F(),Ye=F(),He=new ft,Je=F(),pt=(G,W,Be,ke,et,ht,lt,ut)=>{me.copy(ke).addScaledVector(et,-ke.dot(et)).normalize(),Ye.crossVectors(me,et).normalize(),ae.crossVectors(Ye,me),He.makeBasis(me,ae,Ye).scale(Je.set(ht,lt,lt)),He.setPosition(Be.x+et.x*ut,Be.y+et.y*ut,Be.z+et.z*ut),G.setMatrixAt(W,He)},we=(G,W,Be,ke,et,ht=X)=>{ve.subVectors(Be,W);let lt=ve.length();return xb(ve,ht,G.quaternion),G.position.copy(W),G.scale.set(ke,lt,et),lt},C={headPos:F(.64,1.47,0),headBase:F(),headQ:new Zt,headE:new Fn(0,0,0,"YXZ"),yaw:0,pitch:0,tYaw:0,tPitch:0,lookTimer:2,blinkT:0,blinkNext:3,jaw:0,honkT:-1,yawnT:-1,idleT:0,pouchY:0,pouchV:0,prevHW:F(),prevVy:0,hw:F(),wave:0,waveT:-1,waveSide:-1,lookCam:0,lookCamT:0,lookBasket:0,lookBasketT:0},ne=F(),de=F(),xe=F(),Ke=F(),Xe=F(),mt=F(),N=F(),Se=F(),Y=F(),te=F(),Me=F(),De=F(),it=F();function Dt(G,W){let{time:Be,theta:ke}=W,et=yn(W.speed/8,0,1),ht=W.effort,lt=.0065*Math.cos(2*ke)*ht;d.position.set(.27+.012*et,.985+lt,.004*Math.sin(ke)*ht),d.rotation.set(.028*Math.sin(ke)*ht+W.lean*.12,.022*Math.sin(ke)*ht,(18-4*et)*On+.01*Math.sin(Be*1.3),"YXZ");let ut=Math.sin(Be*1.45);p.scale.set(1,1+.012*ut,1+.009*ut),d.updateMatrix(),pe.copy(d.matrix),v.rotation.set(.04*Math.sin(Be*7.3)*et,.05*Math.sin(Be*2.1+1),-.05+.03*Math.sin(Be*9.1)*et);for(let j of[1,-1]){let k=oe[j],ze=W.pedal[j],tt=W.pedalPitch[j],st=ke+(j===1?0:Math.PI);Fe(A.hip[j],k.H);let Te=Math.cos(-tt),at=Math.sin(-tt);k.B.set(ze.x-.02*Te-.012*at,ze.y-.02*at+.012*Te,ze.z-j*.004);let At=(54+17*Math.cos(st-3.3))*On,xt=Math.PI-At-tt;k.A.set(k.B.x+K.tarsus*Math.cos(xt),k.B.y+K.tarsus*Math.sin(xt),k.B.z+(k.H.z-k.B.z)*.25),Pg(k.H,k.A,K.femur,K.tibio,Ue.set(1,.2,j*.32),k.K),we(k.femur,k.H,k.K,1,1);let en=we(k.tibio,k.K,k.A,1,1);k.drum.quaternion.copy(k.tibio.quaternion),k.drum.position.copy(k.K),k.drum.scale.set(.027,.027,.027),k.ankle.position.copy(k.A),we(k.tarsus,k.A,k.B,1,1),P.setFromAxisAngle(X,-tt),b.setFromAxisAngle(ue,-j*.14),k.foot.quaternion.copy(P).multiply(b),k.foot.position.copy(k.B)}if(C.waveT>=0){C.waveT+=G;let j=2.6;C.wave=C.waveT<.35?je(0,.35,C.waveT):C.waveT>j-.45?je(j,j-.45,C.waveT):1,C.waveT>j&&(C.waveT=-1,C.wave=0)}for(let j of[1,-1]){let k=nt[j],ze=W.grip[j];Fe(A.shoulder[j],k.Sh);let tt=ve.set(ze.x-.012,ze.y+.032,ze.z-j*.01),st=j===C.waveSide?C.wave:0;if(st>0){let Ne=Be*10;Le.set(k.Sh.x+.14,k.Sh.y+.22+.035*Math.sin(Ne),k.Sh.z+j*(.3+.07*Math.sin(Ne))),tt.lerp(Le,st)}Pg(k.Sh,tt,Ze.hum,Ze.fore,Ue.set(-1,-.55+st*.9,j*(.22+st*.5)),k.E),k.Wr.subVectors(tt,k.E).normalize().multiplyScalar(Ze.fore).add(k.E),Ke.subVectors(k.Wr,k.E).normalize(),mt.copy(A.side[j]).transformDirection(pe),Fe(A.pri[j],N),Fe(A.sec[j],Se),Fe(A.cov[j],Y),te.copy(Ke).add(xe.set(0,.7,0)).normalize(),Me.set(-1,-.3,0),Me.addScaledVector(Ke,-Me.dot(Ke)).normalize(),De.crossVectors(te,Me).normalize(),De.z*j<0&&De.negate(),de.copy(mt).lerp(De,st).normalize(),ne.subVectors(N,k.Wr).normalize().lerp(te,st).normalize(),k.Ht.copy(k.Wr).addScaledVector(ne,Ze.hand);let Te=(Ne,Ae,cn,Et)=>it.subVectors(Ne,Ae).add(xe.set(0,cn,0)).normalize().lerp(Et,st).normalize();for(let Ne=0;Ne<We;Ne++){let Ae=Ne/(We-1);Le.lerpVectors(k.Ht,k.Wr,Ae*.92),Ue.copy(te).multiplyScalar(1-Ae*.6).addScaledVector(Me,Ae*.9).normalize(),Te(N,Le,-.06*Ae,Ue),pt(k.dark,Ne,Le,it,de,.43-.06*Ae,.056,.002+.0011*(We-Ne))}for(let Ne=0;Ne<$e;Ne++){let Ae=(Ne+.5)/$e;Le.lerpVectors(k.Wr,k.E,Ae),Te(Se,Le,-.05*(1-Ae),Me),pt(k.dark,We+Ne,Le,it,de,.28+.03*Ae,.06,.016+9e-4*Ne)}k.dark.instanceMatrix.needsUpdate=!0;let at=0;Xe.subVectors(k.Sh,k.E).normalize();for(let Ne=0;Ne<he;Ne++,at++){let Ae=(Ne+.4)/he;Le.lerpVectors(k.Wr,k.E,Ae).addScaledVector(Xe,.03),Te(Y,Le,-.02,Me),pt(k.white,at,Le,it,de,.15,.058,.028+8e-4*Ne)}for(let Ne=0;Ne<ge;Ne++,at++){let Ae=(Ne+.5)/ge;Le.lerpVectors(k.Wr,k.Sh,Ae*.85).lerp(Ue.lerpVectors(k.E,k.Sh,Ae),.35),Te(Y,Le,.02,Me),pt(k.white,at,Le,it,de,.1,.05,.036+8e-4*Ne)}for(let Ne=0;Ne<L;Ne++,at++){let Ae=(Ne+.5)/L;Le.lerpVectors(k.Sh,k.E,Ae*.8).addScaledVector(mt,-.012),Te(N,Le,.05,Me),pt(k.white,at,Le,it,ve.copy(mt).add(xe.set(0,.8,0)).normalize(),.21-.03*Ae,.065,.01)}for(let Ne=0;Ne<Ve;Ne++,at++)Le.copy(k.Wr).addScaledVector(de,.012),Ue.set(1,-.55-Ne*.25,-j*.15).normalize(),st>0&&Ue.lerp(te,st).normalize(),pt(k.white,at,Le,Ue,ve.set(.3,.6,j).normalize(),.06-.008*Ne,.03,.004*Ne);k.white.instanceMatrix.needsUpdate=!0;for(let Ne=0;Ne<18;Ne++){let Ae=Ne/17;k.edgePts[Ne].lerpVectors(k.Sh,k.Wr,Ae).addScaledVector(de,.015*Math.sin(Math.PI*Ae)).add(xe.set(0,.012*Math.sin(Math.PI*Ae),0))}k.edge.update(k.edgePts,de,Xo(Ne=>[wt(.052,.026,Ne),wt(.028,.015,Ne)])),k.wrist.position.copy(k.Wr);let At=k.patch.attributes.position,xt=k.PN,en=0;for(let Ne=0;Ne<=xt;Ne++)for(let Ae=0;Ae<=xt-Ne;Ae++){let cn=Ne/xt,Et=Ae/xt,ln=1-cn-Et,vi=.02*(cn*Et+Et*ln+ln*cn)*3+.008;At.setXYZ(en++,k.Sh.x*ln+k.E.x*cn+k.Wr.x*Et+de.x*vi,k.Sh.y*ln+k.E.y*cn+k.Wr.y*Et+de.y*vi,k.Sh.z*ln+k.E.z*cn+k.Wr.z*Et+de.z*vi)}At.needsUpdate=!0,k.patch.computeVertexNormals()}if(C.lookTimer-=G,C.lookTimer<0){let j=Xt()<.3;C.tYaw=It(-.45,.45)*(j?2.1:1),C.tPitch=It(-.12,.1),C.lookTimer=j?It(.9,1.6):It(1.8,4.5),W.stopped&&Xt()<.35&&C.yawnT<0&&(C.yawnT=0)}let Qe=C.tYaw*(W.stopped?1:.55)+yn(W.turnK*7,-.5,.5),vt=C.tPitch;if(C.lookCamT=Math.max(0,C.lookCamT-G),C.lookCam=Oi(C.lookCam,C.lookCamT>0?1:0,5,G),C.lookBasketT=Math.max(0,C.lookBasketT-G),C.lookBasket=Oi(C.lookBasket,C.lookBasketT>0?1:0,5,G),C.lookCam>.001&&W.camLocal){ve.subVectors(W.camLocal,C.headPos);let j=yn(Math.atan2(-ve.z,ve.x),-1.3,1.3),k=yn(Math.atan2(ve.y,Math.hypot(ve.x,ve.z))+.25,-.5,.6);Qe=wt(Qe,j,C.lookCam),vt=wt(vt,k,C.lookCam)}C.lookBasket>.001&&(Qe=wt(Qe,0,C.lookBasket),vt=wt(vt,-.55,C.lookBasket));let Mt=0;if(C.yawnT>=0){C.yawnT+=G;let j=C.yawnT;Mt=j<.6?je(0,.6,j):j>1.8?je(2.4,1.8,j):1,j>2.4&&(C.yawnT=-1)}vt+=Mt*.55,C.yaw=Oi(C.yaw,Qe,3.5,G),C.pitch=Oi(C.pitch,vt,4,G),C.headBase.set(.675+.02*et,1.375-.02*et,0),C.headPos.copy(C.headBase).add(ve.set(-.02*Math.abs(C.yaw),.015*C.pitch,-.05*Math.sin(C.yaw))),C.headE.set(-W.lean*.85,C.yaw,-.3+C.pitch,"YXZ"),C.headQ.setFromEuler(C.headE),U.position.copy(C.headPos),U.quaternion.copy(C.headQ);let kt=Mt*.75;if(C.honkT>=0){C.honkT+=G;let j=C.honkT;kt=Math.max(kt,.42*Math.max(0,Math.sin(Math.min(j,1.1)/1.1*Math.PI*3))*(j<1.1?1:0)),j>1.3&&(C.honkT=-1)}C.jaw=Oi(C.jaw,kt,14,G),$.rotation.z=-C.jaw,U.updateMatrixWorld(),U.getWorldPosition(C.hw),C.inited||(C.prevHW.copy(C.hw),C.inited=!0);let Ut=(C.hw.y-C.prevHW.y)/Math.max(G,.001),$t=(Ut-C.prevVy)/Math.max(G,.001);C.prevHW.copy(C.hw),C.prevVy=Ut,G>0&&(C.pouchV+=(-180*C.pouchY-7*C.pouchV-yn($t,-60,60)*.012+(kt-C.jaw)*4)*G,C.pouchY=yn(C.pouchY+C.pouchV*G,-.25,.3)),fe.scale.set(1,1+C.pouchY+C.jaw*.35,1+C.pouchY*.3),C.blinkT+=G;let Ct=C.blinkT>C.blinkNext?je(0,.07,C.blinkT-C.blinkNext)*je(.2,.12,C.blinkT-C.blinkNext):0;C.blinkT>C.blinkNext+.2&&(C.blinkT=0,C.blinkNext=It(2.2,5.5));for(let j of V)j.rotation.x=wt(-1.15,1.45,Ct);let Ft=Fe(A.neck,ve),xn=Le.set(.3,1,0).normalize().transformDirection(pe),on=Ue.set(-.028,-.018,0).applyQuaternion(C.headQ).add(C.headPos),T=xe.set(.62,.78,0).applyQuaternion(C.headQ).normalize(),O=F().copy(Ft).addScaledVector(xn,.12),Z=F().copy(on).addScaledVector(T,-.12),q=F().copy(Ft).addScaledVector(xn,-.05),B=Xe.set(1,0,0).transformDirection(pe),be=Ke.set(1,0,0).applyQuaternion(C.headQ);for(let j=0;j<E;j++){let k=j/(E-1),ze=1-k;w[j].set(0,0,0).addScaledVector(q,ze*ze*ze).addScaledVector(O,3*ze*ze*k).addScaledVector(Z,3*ze*k*k).addScaledVector(on,k*k*k),D[j].lerpVectors(B,be,je(.1,.95,k)).normalize()}S.update(w,D,(j,k,ze)=>{let tt=j<.25?wt(.1,.072,je(0,.25,j)):j<.7?wt(.072,.056,(j-.25)/.45):wt(.056,.04,je(.7,1,j)),st=Math.sin(k),Te=Math.cos(k);ze[0]=Te*tt,ze[1]=st*tt*1.12+tt*.12*je(.6,1,j)*(st>0?1:.3)})}return{root:s,body:d,head:U,jaw:$,pouch:fe,legs:oe,wings:nt,parts:f,update:Dt,state:C,greet(G=-1){C.waveSide=G,C.waveT=0,C.honkT=0,C.lookCamT=2.6},lookAtBasket(){C.lookBasketT=1.8,C.honkT=.55}}}Nb();var Ob=Ub(),Hb=Fb(Ob),Vi=zb();sn.root.add(Vi.root);var kb=new si({side:Kt}),Vb=[];function $o(s,e,t,n){let i=new le(s,kb);return i.visible=!1,i.position.copy(t),i.userData.part=n,e.add(i),Vb.push(i),i}$o(new Yt(.3,12,8).scale(1.15,.85,.8),Vi.body,F(0,0,0),"pelican");$o(new Yt(.11,10,8),Vi.head,F(0,0,0),"pelican");$o(new Wt(.45,.12,.09),Vi.head,F(.25,-.04,0),"pelican");$o(new jt(.09,.09,.5,8),Vi.root,F(.6,1.25,0),"pelican");$o(new Yt(.06,10,8),sn.bellG,F(0,.01,0),"bell");$o(new Wt(.34,.24,.4),sn.basket,F(0,.12,0),"basket");var Re={s:40,v:0,vTarget:17/3.6,wheel:0,crank:Math.PI/2,crankW:0,pedaling:!0,lean:0,steer:0,dist:0,effort:.5,turnK:0,stopT:0,wob:0,lane:-.85,headingReady:!1,timeScale:1,paused:!1,bellT:-1,x:0,z:0,h:0},Gb=9.81,Fo={},xp={},Tp={1:F(),[-1]:F()},Ap={1:0,[-1]:0},$g={1:F(),[-1]:F()},Fg=F();function Wb(s,e){let t=Re.vTarget-Re.v,n=t>0?Math.min(t,1.4*s):Math.max(t,-(Re.vTarget<.1?2.2:1.6)*s);Re.v=Math.max(0,Re.v+n);let i=Re.v;if(Re.s=(Re.s+i*s)%ai,Re.dist+=i*s,kr(Re.s,Fo),kr(Re.s+5,xp),Re.turnK=Oi(Re.turnK,xp.k,3.8,s),!Re.headingReady)Re.h=Fo.h,Re.headingReady=!0;else{let v=hc(Fo.h-Re.h);Re.h=hc(Re.h+v*(1-Math.exp(-10*s)))}let r=wt(Fo.k,xp.k,.28),o=je(.9,.15,i);Re.stopT=i<.05?Re.stopT+s:0;let a=-Math.atan(i*i*r/Gb),c=Math.sin(e*1.7)*.028+Math.sin(e*3.1+1)*.012,l=wt(a+Math.sin(e*1.1)*.004*je(0,3,i),c,o);Re.lean=Oi(Re.lean,l,5,s);let h=Math.atan(ot.wheelbase*r)+Math.sin(e*2.3)*.006*je(0,2,i)+Math.sin(e*.9)*.004,f=wt(h,.42+Math.sin(e*1.7+.6)*.07,o);Re.steer=Oi(Re.steer,f,6,s);let u=i/ot.R;Re.wheel+=u*s;let d=Math.abs(Re.lean)>13.5*On,p=Re.v>Re.vTarget+.25||d||i<.05;if(Re.pedaling=!p,!p)Re.crankW=Oi(Re.crankW,u/ot.ratio,8,s);else{let v;if(d&&i>.05)v=Re.lean<0?Math.PI:0;else{let E=Math.PI;v=Math.round((Re.crank-Math.PI/2)/E)*E+Math.PI/2}let A=hc(v-Re.crank);Re.crankW=Oi(Re.crankW,yn(A*5,-4,6),10,s)}Re.crank+=Re.crankW*s,Re.effort=Oi(Re.effort,p?.12:yn(.35+i/12+(t>.3?.35:0),0,1),3,s);let x=-Math.sin(Re.h)*Re.lane,g=-Math.cos(Re.h)*Re.lane;Re.x=Fo.x+x,Re.z=Fo.z+g,sn.root.position.set(Re.x,0,Re.z),sn.root.rotation.set(Re.lean,Re.h,0,"YXZ"),sn.steer.rotation.y=Re.steer,sn.wheelR.rotation.z=-Re.wheel,sn.wheelF.rotation.z=-Re.wheel*1,sn.crank.rotation.z=-Re.crank,sn.cog.rotation.z=-Re.crank*ot.ratio,sn.chain.update(Re.crank*ot.r1);let m=Re.crank,_=Math.sin(m),y=Math.cos(m);Tp[1].set(ot.BB.x+ot.crank*_,ot.BB.y+ot.crank*y,ot.pedalZ),Tp[-1].set(ot.BB.x-ot.crank*_,ot.BB.y-ot.crank*y,-ot.pedalZ);for(let v of[1,-1]){let A=m+(v===1?0:Math.PI);Ap[v]=.1+.16*Math.cos(A-3.6),sn.pedals[v].rotation.z=m-Ap[v]}for(let v of[1,-1])$g[v].copy(sn.grip[v].c).sub(ot.P0).applyAxisAngle(ot.dirHT,Re.steer).add(ot.P0);if(Re.bellT>=0){Re.bellT+=s;let v=Re.bellT;sn.bellLever.rotation.y=-.9*Math.max(0,Math.sin(Math.min(v,.5)/.5*Math.PI*2))*(v<.5?1:0),sn.bellDome.scale.setScalar(1+.04*Math.exp(-v*6)*Math.sin(v*160)),v>1.2&&(Re.bellT=-1)}for(let v of sn.fishes)if(v.flop<=0&&Xt()<s*.12&&(v.flop=.7),v.flop>0){v.flop-=s;let A=Math.sin(v.flop*28)*je(0,.2,v.flop)*.6;v.tail.rotation.y=A,v.g.rotation.y=v.base.y+A*.15}}function Xb(s){let{THREE:e,scene:t,camera:n,renderer:i,sky:r,skyUniforms:o,sunLight:a,hemiLight:c,env:l,uWind:h,uTime:f,terrain:u,ocean:d,road:p,groundY:x,roadSample:g,ROAD_LEN:m,HOUSES:_,WATER_Y:y,pelican:v,bike:A,ride:E,cam:R}=s,S=(H,Ee=0,ye=1)=>Math.max(Ee,Math.min(ye,H)),M=(H,Ee,ye)=>H+(Ee-H)*ye,w=(H,Ee,ye)=>{let Ie=S((ye-H)/(Ee-H));return Ie*Ie*(3-2*Ie)},D=73159,U=()=>(D=Math.imul(1664525,D)+1013904223>>>0,D/4294967296),z=0,V={condition:"clear"},ie=0,J=8,re=100,$=0,Q=0,se=0,fe=!1,Ge=!0,Ce={cloud:.1,rain:0,snow:0,mist:0,storm:0,cover:0,ice:0,wet:0},K={...Ce},oe={near:60,far:900},Pe={near:60,far:900,overview:0,groundMist:0},_e=new e.Vector3,Ze=new e.Vector3,nt=new e.Vector3,We=new e.Group;We.name="island-weather",t.add(We);let $e={wxTime:{value:0},wxRain:{value:0},wxSnow:{value:0},wxCloud:{value:.1},wxWet:{value:0},wxCover:{value:0},wxIce:{value:0},wxNight:{value:0},wxMist:{value:0},wxFlash:{value:0},wxCamera:{value:n.position},wxRight:{value:new e.Vector3(1,0,0)},wxUp:{value:new e.Vector3(0,1,0)},wxBody:{value:new e.Matrix4},wxFog:{value:new e.Vector2(60,900)},wxFogColor:{value:new e.Color},wxLight:{value:1},wxImpactCenter:{value:new e.Vector3},wxSurface:{value:null}},he=-180,ge=360,L=192,Ve=_.map(H=>({...H,c:Math.cos(H.ry),s:Math.sin(H.ry),base:Math.min(x(H.x-H.w/2,H.z),x(H.x+H.w/2,H.z),x(H.x,H.z-H.d/2),x(H.x,H.z+H.d/2))-.1}));function pe(H,Ee){let ye=x(H,Ee),Ie=!1;for(let rt of Ve){let bt=H-rt.x,Vt=Ee-rt.z,Xn=bt*rt.c-Vt*rt.s,Pi=bt*rt.s+Vt*rt.c,Cs=rt.w/2+.35;if(Math.abs(Xn)<Cs&&Math.abs(Pi)<(rt.d+.5)/2){let vc=rt.base+rt.h+rt.w*.32*(1-Math.abs(Xn)/Cs);vc>ye&&(ye=vc,Ie=!0)}}return{y:Math.max(y,ye),water:ye<y&&!Ie,roof:Ie}}let Fe=new Float32Array(L*L*4),ve=0,Le=0;for(let H=0;H<L;H++)for(let Ee=0;Ee<L;Ee++){let ye=pe(he+(Ee+.5)/L*ge,he+(H+.5)/L*ge),Ie=(H*L+Ee)*4;Fe[Ie]=ye.y,Fe[Ie+1]=ye.water?1:0,Fe[Ie+2]=ye.roof?1:0,Fe[Ie+3]=1,ve+=Number(ye.water),Le+=Number(ye.roof)}let Ue=new e.DataTexture(Fe,L,L,e.RGBAFormat,e.FloatType);Ue.minFilter=e.LinearFilter,Ue.magFilter=e.LinearFilter,Ue.needsUpdate=!0,$e.wxSurface.value=Ue;let P=t.children.filter(H=>H.isMesh&&H.material?.fog===!1&&H.material?.isMeshStandardMaterial),b=[],X=P[0]?.material.clone();if(X){X.transparent=!0,X.depthWrite=!1,P.forEach(H=>H.visible=!1);for(let H=0;H<64;H++){let Ee=P[H%P.length],ye=new e.Mesh(Ee.geometry,X),Ie=H*2.39996323,rt=120+Math.sqrt((H+.5)/64)*730;ye.position.set(Math.cos(Ie)*rt,145+U()*95,Math.sin(Ie)*rt),ye.rotation.y=U()*Math.PI*2;let bt=.75+U()*.85;ye.userData={size:bt,rank:H/64},ye.scale.setScalar(.001),ye.visible=!1,We.add(ye),b.push(ye)}}let ue=r.material.fragmentShader;r.material.uniforms.wxCloud=$e.wxCloud,r.material.uniforms.wxRain=$e.wxRain,r.material.uniforms.wxFlash=$e.wxFlash,r.material.fragmentShader=ue.replace("varying vec3 vW;",`varying vec3 vW;
    uniform float wxCloud,wxRain,wxFlash;
    float wxNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      float a=h3(vec3(i,1.)),b=h3(vec3(i+vec2(1.,0.),1.));
      float c=h3(vec3(i+vec2(0.,1.),1.)),e=h3(vec3(i+vec2(1.),1.));
      return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
  `).replace("float wxNoise(vec2 p)",`float h3(vec3 p);
float wxNoise(vec2 p)`).replace("gl_FragColor = vec4(col, 1.0);",`
      vec2 cp=d.xz/max(.1,d.y+.17)*2.1+vec2(uTime*.006,0.);
      float cloudField=.58*wxNoise(cp)+.28*wxNoise(cp*2.1)+.14*wxNoise(cp*4.3);
      float cloudSheet=smoothstep(.76-wxCloud*.66,.9-wxCloud*.65,cloudField);
      cloudSheet*=smoothstep(-.06,.18,h)*smoothstep(.45,.9,wxCloud);
      vec3 gray=mix(vec3(.48,.53,.58),vec3(.10,.13,.17),wxRain*.8);
      gray*=mix(1.,.095,uNight);
      col=mix(col,gray,cloudSheet*.92);
      col+=vec3(.18,.22,.30)*wxFlash*(.25+cloudSheet*.75);
      gl_FragColor = vec4(col, 1.0);`),r.material.needsUpdate=!0;let me=`uniform float wxRain,wxCover,wxWet,wxMist,wxTime,wxIce;
    varying vec3 wxWorld,wxNormal;`,ae=new Map;function Ye(H){if(!H?.isMeshStandardMaterial||ae.has(H)||H===d.material||H===X||P.some(Ie=>Ie.material===H))return;ae.set(H,{roughness:H.roughness});let Ee=H.onBeforeCompile.bind(H),ye=H.customProgramCacheKey.bind(H)();H.onBeforeCompile=(Ie,rt)=>{Ee(Ie,rt),Object.assign(Ie.uniforms,$e),Ie.vertexShader=Ie.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 wxWorld,wxNormal;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
          wxNormal=inverseTransformDirection(transformedNormal,viewMatrix);`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 wxVertex=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wxVertex=instanceMatrix*wxVertex;
          #endif
          wxWorld=(modelMatrix*wxVertex).xyz;`),Ie.fragmentShader=Ie.fragmentShader.replace("#include <common>",`#include <common>
${me}`).replace("#include <color_fragment>",`#include <color_fragment>
          float wxUpward=smoothstep(.24,.78,normalize(wxNormal).y);
          float wxNoise=.88+.12*sin(wxWorld.x*7.3+sin(wxWorld.z*3.2))*sin(wxWorld.z*5.7);
          float wxAccum=clamp(wxCover*wxUpward*wxNoise,0.,1.);
          diffuseColor.rgb*=1.-wxWet*.25*wxUpward;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.93,.97),wxAccum);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor,max(.12,roughnessFactor*.29),wxWet*wxUpward);
          roughnessFactor=mix(roughnessFactor,.92,wxAccum);`).replace("#include <fog_fragment>",`#include <fog_fragment>
          float wxD=distance(cameraPosition,wxWorld);
          float wxGroundHaze=wxMist*(1.-smoothstep(1.,14.,wxWorld.y))*smoothstep(5.,42.,wxD)*.26;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,wxGroundHaze);`)},H.customProgramCacheKey=()=>ye+"|preview-weather-surface-v3",H.needsUpdate=!0}t.traverse(H=>{for(let Ee of Array.isArray(H.material)?H.material:[H.material])Ye(Ee)});let He=d.material.onBeforeCompile.bind(d.material);d.material.onBeforeCompile=(H,Ee)=>{He(H,Ee),Object.assign(H.uniforms,$e),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float wxRain,wxIce;`).replace(/(0\.\d+ \* att)/g,"($1 * (1. + wxRain * 1.5) * (1. - wxIce * .96))"),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
      uniform float wxRain,wxIce,wxTime;float oh(vec2 p);
      float wxRing(vec2 p,float scale,float offset){
        p=p*scale;vec2 cell=floor(p);vec2 f=fract(p)-.5;
        vec2 shift=vec2(oh(cell),oh(cell+9.))*.45-.225;
        float age=fract(wxTime*1.7+oh(cell+offset));
        float radius=age*.49;
        return exp(-abs(length(f-shift)-radius)*72.)*(1.-age)*age*4.;
      }`).replace("smoothstep(0.18, 0.32, vCrest)","smoothstep(.18+wxRain*.35,.32+wxRain*.65,vCrest)").replace("diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 0.97), oFoam);",`
        float surge=.5+.5*sin(uTime*1.65+vWPos.x*.08+vWPos.z*.055);
        float wash=(1.-smoothstep(.15,.95+surge*.7,vDepth))*(.3+surge*.7);
        float crest=smoothstep(.35+wxRain*.25,.7+wxRain*.5,vCrest)*pow(fn,2.5);
        oFoam=clamp(oFoam+wxRain*(wash*.65+crest*.58),0.,1.);
        float rainRing=wxRing(vWPos.xz,1.7,4.)+wxRing(vWPos.xz+4.5,2.9,17.);
        float closeFade=1.-smoothstep(25.,95.,distance(cameraPosition,vWPos));
        oFoam=clamp(oFoam+rainRing*wxRain*.19*closeFade,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,.97),oFoam);
        float vein=pow(abs(sin(vWPos.x*.37+sin(vWPos.z*.28)*1.7)),28.);
        vec3 iceColor=mix(vec3(.32,.57,.66),vec3(.78,.90,.95),.58+vein*.3);
        diffuseColor.rgb=mix(diffuseColor.rgb,iceColor,wxIce);`).replace("roughnessFactor = mix(roughnessFactor, 0.85, oFoam);",`
        roughnessFactor=mix(roughnessFactor,.85,oFoam);
        roughnessFactor=mix(roughnessFactor,.44,wxIce);`).replace("normal = normalize(normal + (viewMatrix * vec4(rw, 0.0)).xyz);",`
        float impact=(wxRing(rp,1.7,4.)-wxRing(rp+vec2(.025,0.),1.7,4.))*wxRain;
        rw.x+=impact*.65;rw.z+=impact*.4;
        normal=normalize(normal+(viewMatrix*vec4(rw*(1.-wxIce*.94),0.)).xyz);`)},d.material.customProgramCacheKey=()=>"preview-weather-ocean-v3",d.material.needsUpdate=!0;let Je=`
    uniform float wxTime,wxRain,wxSnow,wxNight,wxLight;
    uniform vec3 wxCamera,wxRight,wxUp,wxImpactCenter,wxFogColor;
    uniform vec2 wxFog;uniform sampler2D wxSurface;uniform mat4 wxBody;
    varying vec2 vUV;varying float vAlpha,vDistance;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    vec4 wxHit(vec2 p){
      if(max(abs(p.x),abs(p.y))>179.)return vec4(-.9,1.,0.,1.);
      return texture2D(wxSurface,(p+180.)/360.);
    }
    float wxWaterHeight(vec2 p){
      return -.9+wxRain*(sin(p.x*.12+p.y*.23-wxTime*2.5)*.22+sin(p.x*-.27+p.y*.18-wxTime*3.2)*.12);
    }
    void wxProject(vec3 world){
      vec4 mvPosition=viewMatrix*vec4(world,1.);
      gl_Position=projectionMatrix*mvPosition;
      vDistance=length(mvPosition.xyz);
      #include <logdepthbuf_vertex>
    }
  `,pt=`
    uniform float wxTime,wxRain,wxSnow,wxNight,wxLight;
    uniform vec3 wxFogColor;uniform vec2 wxFog;
    varying vec2 vUV;varying float vAlpha,vDistance;
    #include <common>
    #include <logdepthbuf_pars_fragment>
    vec3 wxFogged(vec3 c){return mix(c,wxFogColor,smoothstep(wxFog.x,wxFog.y,vDistance));}
  `;function we(H){let Ee=new e.InstancedBufferGeometry;Ee.setAttribute("position",new e.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),Ee.setIndex([0,1,2,0,2,3]);let ye=new Float32Array(H*3);for(let Ie=0;Ie<ye.length;Ie++)ye[Ie]=U();return Ee.setAttribute("aSeed",new e.InstancedBufferAttribute(ye,3)),Ee.instanceCount=H,Ee}function C(H,Ee,ye,Ie={}){let rt=new e.ShaderMaterial({uniforms:{...$e,...Ie},vertexShader:Je+Ee,fragmentShader:pt+ye,transparent:!0,depthWrite:!1,depthTest:!0,side:e.DoubleSide,toneMapped:!1}),bt=new e.Mesh(H,rt);return bt.frustumCulled=!1,bt.renderOrder=7,We.add(bt),bt}function ne(H,Ee,ye=!1){let Ie=C(we(H),`
      attribute vec3 aSeed;
      void main(){
        const float span=${Ee.toFixed(1)};
        const float snow=${ye?"1.":"0."};
        float speed=mix(21.+wxRain*15.,1.5+aSeed.y*1.4,snow);
        vec3 center=vec3(0.);
        float drift=wxTime*(1.8+wxRain*3.8)*mix(1.,.22,snow);
        center.x=mod(aSeed.x*span-drift-wxCamera.x+span*.5,span)+wxCamera.x-span*.5;
        center.z=mod(aSeed.z*span+drift*.3-wxCamera.z+span*.5,span)+wxCamera.z-span*.5;
        center.y=mod(aSeed.y*36.-wxTime*speed,36.)+wxCamera.y-11.;
        center.x+=sin(wxTime*.7+aSeed.z*80.)*snow*.9;
        vec4 hit=wxHit(center.xz);
        float hitY=mix(hit.x,wxWaterHeight(center.xz),hit.y);
        vAlpha=step(hitY+.035,center.y)*(.5+aSeed.x*.5);
        float size=mix(.011+.008*aSeed.y,.035+aSeed.x*.035,snow);
        float len=mix(.24+wxRain*.68,.06+aSeed.z*.065,snow);
        vec3 fall=normalize(vec3(-.12,1.,.04));
        vec3 world=center+wxRight*position.x*size+mix(fall,wxUp,snow)*position.y*len;
        vUV=position.xy+vec2(.5);wxProject(world);
      }`,`
      void main(){
        const float snow=${ye?"1.":"0."};
        float rainShape=smoothstep(0.,.18,vUV.y)*(1.-smoothstep(.64,1.,vUV.y));
        rainShape*=pow(max(0.,1.-abs(vUV.x-.5)*2.),.75);
        float flake=1.-smoothstep(.18,.5,length(vUV-.5));
        float opacity=mix(rainShape,flake,snow)*vAlpha*mix(wxRain,wxSnow,snow);
        opacity*=mix(.28+wxRain*.24,.86,snow);
        if(opacity<.012)discard;
        #include <logdepthbuf_fragment>
        vec3 color=mix(vec3(.60,.72,.81),vec3(.88,.94,.99),snow)*(.52+wxLight*.48);
        gl_FragColor=vec4(wxFogged(color),opacity);
      }`);return Ie.name=ye?"weather-snowflakes":"weather-rain-streaks",Ie.visible=!1,Ie}let de=ne(6500,42),xe=ne(3400,125),Ke=ne(2200,54,!0),Xe=we(1400),N=C(Xe,`uniform float camSpan;
`+`
    attribute vec3 aSeed;varying float vAge,vWater;
    void main(){
      float span=camSpan;
      vec2 p=mod(aSeed.xz*span-wxImpactCenter.xz+span*.5,span)+wxImpactCenter.xz-span*.5;
      vec4 hit=wxHit(p);vWater=hit.y;
      vAge=fract(wxTime*(1.5+aSeed.x*.7)+aSeed.y*23.);
      float radius=mix(.018,.13,vAge)*mix(1.,1.7,hit.y);
      vec3 world=vec3(p.x,mix(hit.x,wxWaterHeight(p),hit.y)+.035,p.y);
      world.xz+=position.xy*radius*2.;
      vUV=position.xy*2.;vAlpha=(1.-vAge)*wxRain;wxProject(world);
    }`,`
    varying float vAge,vWater;
    void main(){
      float d=length(vUV);float ring=exp(-abs(d-.78)*42.);
      float secondary=exp(-abs(d-.45)*45.)*.35;
      float opacity=(ring+secondary)*vAlpha*mix(.4,.64,vWater);
      if(opacity<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.70,.83,.88)),opacity);
    }`,{camSpan:{value:70}});N.name="weather-surface-impact-rings",N.visible=!1;let Se=we(1400*4),Y=Se.attributes.aSeed.array;for(let H=0;H<1400;H++)for(let Ee=0;Ee<4;Ee++){let ye=H*3,Ie=(H*4+Ee)*3;Y[Ie]=Xe.attributes.aSeed.array[ye],Y[Ie+1]=Xe.attributes.aSeed.array[ye+1],Y[Ie+2]=Xe.attributes.aSeed.array[ye+2]}let te=new Float32Array(1400*4);for(let H=0;H<te.length;H++)te[H]=H%4;Se.setAttribute("aJet",new e.InstancedBufferAttribute(te,1));let Me=C(Se,`
    uniform float camSpan;attribute vec3 aSeed;attribute float aJet;
    void main(){
      vec2 p=mod(aSeed.xz*camSpan-wxImpactCenter.xz+camSpan*.5,camSpan)+wxImpactCenter.xz-camSpan*.5;
      vec4 hit=wxHit(p);
      float age=fract(wxTime*(1.5+aSeed.x*.7)+aSeed.y*23.);
      float t=age*.4,angle=aJet*1.570796+aSeed.z*6.28318;
      vec3 world=vec3(p.x,mix(hit.x,wxWaterHeight(p),hit.y)+.04,p.y);
      world+=vec3(cos(angle)*t*.6,2.1*t-7.5*t*t,sin(angle)*t*.6);
      world+=wxRight*position.x*.012+wxUp*position.y*.025;
      vUV=position.xy*2.;vAlpha=wxRain*(1.-age)*step(0.,2.1*t-7.5*t*t);wxProject(world);
    }`,`void main(){
      float a=(1.-smoothstep(.1,1.,length(vUV)))*vAlpha*.65;
      if(a<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.77,.87,.94)),a);
    }`,{camSpan:N.material.uniforms.camSpan});Me.name="weather-roof-ground-water-splashes",Me.visible=!1;let De=we(160),it=new Float32Array(480);De.setAttribute("aHit",new e.InstancedBufferAttribute(it,3));let Dt=C(De,`
    attribute vec3 aSeed,aHit;
    void main(){
      float age=fract(wxTime*(2.2+aSeed.y)+aSeed.z*30.);
      float t=age*.28,angle=aSeed.x*6.28318;
      vec3 base=(wxBody*vec4(aHit,1.)).xyz;
      vec3 world=base+vec3(cos(angle)*t*.42,1.8*t-6.6*t*t,sin(angle)*t*.42);
      world+=wxRight*position.x*.009+wxUp*position.y*.016;
      vUV=position.xy*2.;vAlpha=(1.-age)*wxRain*step(.42,aSeed.y);wxProject(world);
    }`,`void main(){
      float a=(1.-smoothstep(.2,1.,length(vUV)))*vAlpha*.83;
      if(a<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.86,.93,.97)),a);
    }`);Dt.name="weather-pelican-impact-drops",Dt.visible=!1;function G(){t.updateMatrixWorld(!0);let H=new e.Box3().setFromObject(v.body),Ee=new e.Raycaster,ye=new e.Vector3(0,-1,0),Ie=[];v.root.traverse(rt=>{rt.isMesh&&rt.visible&&rt.material!==void 0&&Ie.push(rt)});for(let rt=0;rt<160;rt++){Ee.set(new e.Vector3(M(H.min.x,H.max.x,U()),H.max.y+.2,M(H.min.z,H.max.z,U())),ye);let bt=Ee.intersectObjects(Ie,!1);if(!bt.length){it.set([0,0,0],rt*3);continue}_e.copy(bt[0].point),_e.y+=.012,v.body.worldToLocal(_e),it.set(_e.toArray(),rt*3),se++}De.attributes.aHit.needsUpdate=!0}let W=!1,Be=[],ke=[],et=[],ht=160,lt=8;for(let H=0;H<=ht;H++){let Ee=-155+H/ht*315,ye=-112,Ie=-18;for(let bt=0;bt<19;bt++){let Vt=(ye+Ie)*.5;x(Ee,Vt)>y?Ie=Vt:ye=Vt}let rt=(ye+Ie)*.5;for(let bt=0;bt<=lt;bt++){let Vt=bt/lt,Xn=rt-.3+Vt*3.4;if(Be.push(Ee,x(Ee,Xn)+.026,Xn),ke.push(H/ht,Vt),H<ht&&bt<lt){let Pi=H*(lt+1)+bt,Cs=Pi+lt+1;et.push(Pi,Cs,Pi+1,Cs,Cs+1,Pi+1)}}}let ut=new e.BufferGeometry;ut.setAttribute("position",new e.Float32BufferAttribute(Be,3)),ut.setAttribute("uv",new e.Float32BufferAttribute(ke,2)),ut.setIndex(et);let Qe=C(ut,`
    void main(){vUV=uv;vAlpha=wxRain;wxProject(position);}
  `,`void main(){
    float advance=.2+.65*(.5+.5*sin(wxTime*1.2+vUV.x*18.));
    float front=exp(-abs(vUV.y-advance)*20.);
    float bubbles=.55+.45*sin(vUV.x*1740.+sin(vUV.y*71.)*4.);
    float wash=front*(.35+.65*bubbles);
    float a=wash*vAlpha*.65*smoothstep(0.,.1,vUV.y)*(1.-smoothstep(.82,1.,vUV.y));
    if(a<.015)discard;
    #include <logdepthbuf_fragment>
    gl_FragColor=vec4(wxFogged(vec3(.77,.87,.9)),a);
  }`);Qe.name="weather-beach-swash",Qe.visible=!1;let vt=new e.BufferGeometry,Mt=new Float32Array(900);vt.setAttribute("position",new e.BufferAttribute(Mt,3)),vt.setDrawRange(0,0);let kt=new e.LineSegments(vt,new e.LineBasicMaterial({color:11981567,transparent:!0,opacity:0,toneMapped:!1}));kt.frustumCulled=!1,kt.name="weather-lightning",We.add(kt);let Ut=new e.DirectionalLight(11980799,0);Ut.position.set(40,120,-60),We.add(Ut);function $t(){if(!Ge||Ce.storm<.15)return!1;let H=0,Ee=new e.Vector3;n.getWorldDirection(Ee),Ee.y=0,Ee.normalize();let ye=new e.Vector3(E.x+Ee.x*180,210,E.z+Ee.z*180),Ie=ye.clone();for(let rt=1;rt<=19;rt++){let bt=new e.Vector3(ye.x+(U()-.5)*24,ye.y-rt*10,ye.z+(U()-.5)*12);if(Ie.toArray(Mt,H),H+=3,bt.toArray(Mt,H),H+=3,rt>4&&rt%4===0){let Vt=bt.clone();for(let Xn=0;Xn<4;Xn++){let Pi=Vt.clone().add(new e.Vector3((U()-.2)*15,-5-U()*9,(U()-.5)*10));Vt.toArray(Mt,H),H+=3,Pi.toArray(Mt,H),H+=3,Vt.copy(Pi)}}Ie=bt}return vt.setDrawRange(0,H/3),vt.attributes.position.needsUpdate=!0,re=0,J=z+10+U()*12,$++,!0}let Ct={sky:new e.Color,horizon:new e.Color,bottom:new e.Color,fog:new e.Color,cloud:new e.Color},Ft={cloudDay:new e.Color("#e0e7eb"),cloudNight:new e.Color("#35425a"),stormDay:new e.Color("#394753"),stormNight:new e.Color("#131d2d"),skyDay:new e.Color("#788a9a"),skyNight:new e.Color("#0b1426"),horizonDay:new e.Color("#a0afb8"),horizonNight:new e.Color("#1a2436"),stormSky:new e.Color("#293948"),stormHorizon:new e.Color("#485969"),fogDay:new e.Color("#b9c8cb"),fogNight:new e.Color("#323d4d")};function xn(H){let Ee=V.condition;V={condition:"clear",...H};let ye=V.condition;Object.assign(K,{cloud:ye==="clear"?.08:ye==="partly-cloudy"?.27:ye==="cloudy"?.76:ye==="fog"?.88:1,rain:ye==="rain"?.34:ye==="heavy-rain"?1:ye==="storm"?.97:0,snow:ye==="snow"?1:0,mist:ye==="fog"?1:ye==="storm"?.19:ye==="heavy-rain"?.15:ye==="rain"?.06:0,storm:ye==="storm"?1:0,wet:["rain","heavy-rain","storm"].includes(ye)?1:0,cover:ye==="snow"?S(V.snowCover??.94):0,ice:ye==="snow"&&V.temperatureC<=-4&&V.coldHours>=48?S(V.iceCover??.8):0}),ye==="storm"&&Ee!==ye&&(J=z+4)}function on(H){if(fe)return;z+=H,$e.wxTime.value=z;let Ee=1-Math.exp(-H*3.4);for(let Ie of Object.keys(Ce))Ce[Ie]=M(Ce[Ie],K[Ie],Ee);for(let[Ie,rt]of[["rain","wxRain"],["snow","wxSnow"],["cloud","wxCloud"],["wet","wxWet"],["cover","wxCover"],["ice","wxIce"],["mist","wxMist"]])$e[rt].value=Ce[Ie];h.value=1+Ce.rain*2+Ce.storm,de.visible=xe.visible=Ce.rain>.008,de.geometry.instanceCount=Math.round(900+Ce.rain*5600),xe.geometry.instanceCount=Math.round(600+Ce.rain*2800),Ke.visible=Ce.snow>.008,Ke.geometry.instanceCount=Math.round(180+Ce.snow*2020),N.visible=Me.visible=Ce.rain>.01,Qe.visible=Ce.rain>.01&&Ce.ice<.2,N.geometry.instanceCount=Math.round(200+Ce.rain*1200),Me.geometry.instanceCount=N.geometry.instanceCount*4,Dt.visible=W&&Ce.rain>.01,Dt.geometry.instanceCount=Math.round(35+Ce.rain*125);for(let Ie of b){let rt=w(Ie.userData.rank-.035,Ie.userData.rank+.035,Ce.cloud);Ie.visible=rt>.01,Ie.scale.setScalar(Math.max(.001,Ie.userData.size*rt*(1+Ce.cloud*.5))),Ie.position.x+=H*h.value*.9,Ie.position.x>1e3&&(Ie.position.x-=2e3)}re+=H,Ce.storm>.7&&z>J&&$t();let ye=Ge&&re<.54?(Math.exp(-re*24)+.65*Math.exp(-Math.pow((re-.19)/.028,2)))*Ce.storm:0;$e.wxFlash.value=ye,kt.material.opacity=Math.min(1,ye*2.8),kt.visible=ye>.025,Ut.intensity=ye*.9}function T(){let H=l.night,Ee=Ce.cloud,ye=Ce.rain,Ie=Ce.mist;$e.wxNight.value=H,Ct.sky.copy(Ft.skyDay).lerp(Ft.stormSky,ye*.84).lerp(Ft.skyNight,H),Ct.horizon.copy(Ft.horizonDay).lerp(Ft.stormHorizon,ye*.88).lerp(Ft.horizonNight,H),Ct.bottom.copy(Ct.horizon).multiplyScalar(.65);let rt=w(.3,1,Ee)*.55,bt=rt*(1-H);o.uTop.value.lerp(Ct.sky,rt),o.uHor.value.lerp(Ct.horizon,rt),o.uBot.value.lerp(Ct.bottom,rt),o.uGlow.value.multiplyScalar(1-bt*.28),o.uSunVis.value*=1-bt*.36,a.intensity*=1-bt*.24,a.shadow.intensity=1-rt*.86,c.intensity*=1-ye*.14-Ee*.06,t.environmentIntensity*=1-ye*.22-Ee*.08,Ct.fog.copy(Ct.horizon).lerp(Ft.fogDay,.25*Ie*(1-H)).lerp(Ft.fogNight,Ie*H*.8),t.fog.color.lerp(Ct.fog,rt*.8+Ie*.2),t.fog.near=M(t.fog.near,4,Ie),t.fog.far=M(t.fog.far,29,Ie),oe.near=t.fog.near,oe.far=t.fog.far,$e.wxFogColor.value.copy(t.fog.color),$e.wxFog.value.set(t.fog.near,t.fog.far),$e.wxLight.value=M(1,.45,H)*(1-ye*.24),X&&(Ct.cloud.copy(Ft.cloudDay).lerp(Ft.stormDay,ye*.83).lerp(Ft.cloudNight,H),X.color.copy(Ct.cloud),X.emissive.copy(Ct.cloud),X.emissiveIntensity=.16+H*.17+$e.wxFlash.value*.25),o.uMoonPhase&&(o.uMoonPhase.value=S((V.moonIllumination??65)/100,.03,1)*(1-rt*.9))}let O=.09,Z=.068,q=Math.min(12e3,Math.max(512,Math.floor(m*.72/O))),B=new Float32Array(q*4*3),be=new Float32Array(q*4*2),j=new Uint16Array(q*18);for(let H=0;H<q;H++)for(let Ee=0;Ee<4;Ee++)be[(H*4+Ee)*2]=Ee/3;let k=new e.BufferGeometry,ze=new e.BufferAttribute(B,3).setUsage(e.DynamicDrawUsage),tt=new e.BufferAttribute(j,1).setUsage(e.DynamicDrawUsage);k.setAttribute("position",ze),k.setAttribute("uv",new e.BufferAttribute(be,2));let st=new Float32Array(q*4*3);for(let H=1;H<st.length;H+=3)st[H]=1;k.setAttribute("normal",new e.BufferAttribute(st,3)),k.setIndex(tt),k.setDrawRange(0,0);let Te=new e.MeshStandardMaterial({color:16777215,roughness:.97,transparent:!0,opacity:0,depthWrite:!1,side:e.DoubleSide});Te.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying float wxTireEdge;`).replace("#include <uv_vertex>",`#include <uv_vertex>
wxTireEdge=uv.x;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying float wxTireEdge;`).replace("#include <color_fragment>",`#include <color_fragment>
        float wxEdge=abs(wxTireEdge*2.-1.);
        diffuseColor.rgb=mix(vec3(.21,.28,.34),vec3(.80,.87,.92),smoothstep(.3,1.,wxEdge));
        diffuseColor.a*=1.-smoothstep(.78,1.,wxEdge);`)},Te.customProgramCacheKey=()=>"preview-joined-snow-track-v1";let at=new e.Mesh(k,Te);at.frustumCulled=!1,at.name="weather-snow-tire-tracks",at.renderOrder=4,at.receiveShadow=!0,We.add(at);let At=new e.Vector3,xt=0,en=0,Ne=null,Ae=null,cn=0,Et=0;function ln(H,Ee,ye,Ie,rt){let bt=H*12;for(let Vt=0;Vt<4;Vt++){let Xn=(Vt/3-.5)*Z;B[bt+Vt*3]=Ee+Ie*Xn,B[bt+Vt*3+1]=.009,B[bt+Vt*3+2]=ye+rt*Xn}ze.addUpdateRange(bt,12)}function vi(H,Ee){let ye=H*18;for(let Ie=0;Ie<3;Ie++){let rt=Ee*4+Ie,bt=H*4+Ie,Vt=ye+Ie*6;j.set([rt,bt,rt+1,rt+1,bt,bt+1],Vt)}tt.addUpdateRange(ye,18)}function In(H,Ee,ye,Ie,rt=!0){let bt=xt;xt=(xt+1)%q,ln(xt,H,Ee,ye,Ie),rt?vi(xt,bt):(j.fill(0,xt*18,xt*18+18),tt.addUpdateRange(xt*18,18));let Vt=(xt+1)%q;j.fill(0,Vt*18,Vt*18+18),tt.addUpdateRange(Vt*18,18),en=Math.min(q-1,en+1),k.setDrawRange(0,Math.min(q,en+1)*18)}function $s(){if(Ce.cover<.05){Ne&&(j.fill(0),tt.needsUpdate=!0,k.setDrawRange(0,0)),Ne=null,Ae=null,xt=0,en=0;return}A.root.getWorldPosition(At);let H=At.x,Ee=At.z,ye=Math.sin(E.h),Ie=Math.cos(E.h);if(!Ne)ln(0,H,Ee,ye,Ie),In(H,Ee,ye,Ie),Ae={x:H,z:Ee};else{let rt=Math.hypot(H-Ne.x,Ee-Ne.z);if(rt>1.5)In(H,Ee,ye,Ie,!1),Ae={x:H,z:Ee},Et++;else{ie+=rt;let bt=H-Ae.x,Vt=Ee-Ae.z,Xn=Math.hypot(bt,Vt);if(Xn>1e-7){let Pi=Math.floor(Xn/O),Cs=Ae.x,vc=Ae.z;for(let Cu=1;Cu<=Pi;Cu++){let Gp=Cu*O/Xn,Pu=Cs+bt*Gp,Iu=vc+Vt*Gp;ln(xt,Pu,Iu,ye,Ie),In(Pu,Iu,ye,Ie),Ae.x=Pu,Ae.z=Iu,cn=Math.max(cn,O)}ln(xt,H,Ee,ye,Ie)}}}Ne={x:H,z:Ee},ze.needsUpdate=!0,tt.needsUpdate=!0}function qt(){let H=xt*12;return{head:Ne?{x:(B[H]+B[H+9])*.5,z:(B[H+2]+B[H+11])*.5}:null,contact:Ne&&{...Ne},maxStep:cn,spacing:O,breaks:Et,segments:en,capacity:q,bytes:B.byteLength+j.byteLength+be.byteLength+st.byteLength}}function _i(H){if(fe)return;n.updateMatrixWorld();let Ee=n.position.distanceTo(R.focus),Ie=w(28,125,Ee)*w(10,55,n.position.y)*w(.25,.85,Ce.mist);t.fog.near=M(oe.near,Math.max(45,Ee*.2),Ie),t.fog.far=M(oe.far,Math.max(460,Ee+240),Ie),$e.wxFog.value.set(t.fog.near,t.fog.far),$e.wxMist.value=Ce.mist*M(1,.35,Ie),Pe.near=t.fog.near,Pe.far=t.fog.far,Pe.overview=Ie,Pe.groundMist=$e.wxMist.value,Te.opacity=Ce.cover*.72,at.visible=Ce.cover>.03,$e.wxRight.value.setFromMatrixColumn(n.matrixWorld,0),$e.wxUp.value.setFromMatrixColumn(n.matrixWorld,1),$e.wxBody.value.copy(v.body.matrixWorld);let rt=["aerial","coast","overlook"].includes(R.mode);$e.wxImpactCenter.value.set(rt?0:E.x,0,rt?0:E.z),N.material.uniforms.camSpan.value=rt?210:42,W||(G(),W=!0),$s()}let Rs={rain:"\u8DEF\u9762\u6E7F\u6ED1\uFF0C\u51FA\u884C\u8BB0\u5F97\u5E26\u4F1E\uFF0C\u9A91\u884C\u548C\u5F00\u8F66\u90FD\u8BF7\u653E\u6162\u4E00\u70B9\u3002","heavy-rain":"\u6B63\u5728\u4E0B\u66B4\u96E8\uFF0C\u80FD\u89C1\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u907F\u5F00\u79EF\u6C34\u8DEF\u6BB5\uFF0C\u6CE8\u610F\u51FA\u884C\u5B89\u5168\u3002",storm:"\u96F7\u96E8\u6B63\u5728\u6301\u7EED\uFF0C\u8BF7\u5C3D\u91CF\u7559\u5728\u5BA4\u5185\uFF0C\u8FDC\u79BB\u5927\u6811\u548C\u7A7A\u65F7\u5730\u5E26\u3002",fog:"\u5F53\u524D\u6709\u5927\u96FE\uFF0C\u51FA\u884C\u8BF7\u653E\u6162\u901F\u5EA6\uFF0C\u4FDD\u6301\u8DDD\u79BB\uFF0C\u6CE8\u610F\u5B89\u5168\u3002",snow:"\u6B63\u5728\u4E0B\u96EA\uFF0C\u8DEF\u9762\u53EF\u80FD\u7ED3\u51B0\uFF0C\u8BF7\u6CE8\u610F\u9632\u6ED1\uFF0C\u7ED9\u51FA\u884C\u591A\u7559\u4E00\u70B9\u65F6\u95F4\u3002"};function Qn(H){let Ee=H.getHours(),ye=V.condition,Ie=Ee>=7&&Ee<10?"\u65E9\u4E0A\u597D\uFF0C\u73B0\u5728\u662F\u4E0A\u73ED\u65F6\u95F4\u3002":Ee>=11&&Ee<14?"\u4E2D\u5348\u597D\uFF0C\u5FD9\u788C\u4E4B\u4F59\u4E5F\u6B47\u6B47\u773C\u775B\u3002":Ee>=17&&Ee<20?"\u8F9B\u82E6\u5566\uFF0C\u73B0\u5728\u662F\u4E0B\u73ED\u65F6\u95F4\u3002":Ee>=22||Ee<6?"\u591C\u6DF1\u4E86\uFF0C\u65E9\u70B9\u4F11\u606F\u3002":"\u5FD9\u788C\u4E4B\u4F59\uFF0C\u4E5F\u8BB0\u5F97\u7167\u987E\u81EA\u5DF1\u3002";return ye==="heavy-rain"&&Ee>=17&&Ee<20?"\u8F9B\u82E6\u5566\uFF0C\u73B0\u5728\u662F\u4E0B\u73ED\u65F6\u95F4\uFF0C\u5916\u9762\u6B63\u5728\u4E0B\u66B4\u96E8\u3002\u56DE\u5BB6\u8BF7\u6CE8\u610F\u5B89\u5168\uFF0C\u907F\u5F00\u79EF\u6C34\u8DEF\u6BB5\u3002":ye==="fog"&&Ee>=7&&Ee<10?"\u65E9\u4E0A\u597D\uFF0C\u73B0\u5728\u662F\u4E0A\u73ED\u65F6\u95F4\uFF0C\u5916\u9762\u6709\u5927\u96FE\u3002\u51FA\u884C\u8BF7\u653E\u6162\u901F\u5EA6\uFF0C\u4FDD\u6301\u8DDD\u79BB\uFF0C\u6CE8\u610F\u5B89\u5168\u3002":Rs[ye]?Ie+Rs[ye]:""}let yi={setWeather:xn,step:on,lighting:T,afterCamera:_i,reminder:Qn,strike:$t,trackState:qt,setFlashAllowed(H){Ge=!!H,Ge||($e.wxFlash.value=0,kt.visible=!1,Ut.intensity=0)},triggerReminder(){Q++,yi.onRemind?.()},stats(){return{condition:V.condition,profile:{...Ce},fog:{...Pe},clouds:b.filter(H=>H.visible).length,rainStreaks:de.visible?de.geometry.instanceCount+xe.geometry.instanceCount:0,surfaceImpacts:N.visible?N.geometry.instanceCount:0,bodySamples:se,bodyDrops:Dt.visible?Dt.geometry.instanceCount:0,snowflakes:Ke.visible?Ke.geometry.instanceCount:0,trackMeters:ie,trackSegments:en,track:qt(),lightningCount:$,reminderCount:Q,surfaceWater:ve,surfaceRoof:Le,shoreSwash:Qe.visible,materialCount:ae.size,geometries:i.info.memory.geometries,textures:i.info.memory.textures,drawCalls:i.info.render.calls}},dispose(){fe||(fe=!0,We.traverse(H=>{(H.isMesh||H.isLine)&&(b.includes(H)||H.geometry?.dispose(),H.material!==X&&H.material?.dispose())}),X?.dispose(),Ue.dispose(),t.remove(We))}};return window.addEventListener("pagehide",()=>yi.dispose(),{once:!0}),yi}var Vr=window.DayanIslandDirector,Kg=!1,_t={mode:"",focus:F(),fromP:F(),fromT:F(),lastRider:F(),followBlend:!1,blend:1,init:!1},Bo=F(),zo=F(),HS=F(),Ys=F(),gu=F(),Bg=F(),Qi=document.getElementById("greeting"),dc=window.parent===window,bu=0,vp=-1/0,xu="",Rp=0,Cp=1/0,Br=0,Pp=0,Oo=0,Zo=0,pc=!1,xc=!1,Ip=0,Ho=0,yu=0,Qg=()=>new Date,Au=()=>Qg(),Ru=null,Gr=Xb({THREE:su,scene:yt,camera:nn,renderer:Tn,sky:gc,skyUniforms:Ai,sunLight:Jt,hemiLight:uc,env:Ri,uWind:Mu,uTime:Jo,terrain:Op,ocean:Zs,road:Hr,groundY:bn,roadSample:kr,ROAD_LEN:ai,roadDist:qo,HOUSES:kp,WATER_Y:tn,pelican:Vi,bike:sn,ride:Re,cam:_t}),Lp=-1/0,As=null,mc=null;function qb(s){let e=Ru?.location;if(!e||!Number.isFinite(e.latitude)||!Number.isFinite(e.longitude)){As=null,mc=null;return}Math.abs(s.getTime()-Lp)<1e3||(Lp=s.getTime(),As=_p.default.getPosition(s,e.latitude,e.longitude),mc=_p.default.getMoonPosition(s,e.latitude,e.longitude))}function jg(s){Ru=s,Lp=-1/0,Gr.setWeather(s)}function Yb(s){Gr.step(s)}function Zb(){Gr.lighting()}function Jb(s,e=!0){if(!["follow","side","orbit","aerial","coast","chase","low","wide","overlook"].includes(s)||s===_t.mode)return;let t=n=>["aerial","coast"].includes(n);_t.followBlend=!t(_t.mode)&&!t(s),_t.fromP.copy(nn.position),_t.fromT.copy(_t.focus),_t.lastRider.set(Re.x,0,Re.z),_t.mode=s,_t.blend=e&&_t.init?0:1,Cp=performance.now()+6500}function $b(s,e){let t=Vr.shot(e);Jb(t.mode);let n=Math.max(1,Math.min(1.4,1.1/nn.aspect)),i=nn.aspect<1?70:54;if(nn.fov!==i&&(nn.fov=i,nn.updateProjectionMatrix()),gu.set(Math.cos(Re.h),0,-Math.sin(Re.h)),Bg.set(Math.sin(Re.h),0,Math.cos(Re.h)),zo.set(Re.x+2.8*gu.x,.55,Re.z+2.8*gu.z),_t.mode==="aerial"){let o=t.phase*.28;Bo.set(-140*Math.cos(o)*n,115*n,165*Math.cos(o)*n),zo.set(0,0,0)}else if(_t.mode==="coast")Bo.set(26,3.1,-48),zo.set(34,-.6,-66);else{let o=5.8,a=-1.25,c=1.55;_t.mode==="side"?(o=5.5,a=2.15,c=1.45):_t.mode==="orbit"?(o=5.9,a=2.4*Math.sin(Br/38),c=1.6):_t.mode==="chase"?(o=7,a=0,c=1.35):_t.mode==="low"?(o=6.4,a=-1.65,c=.95):_t.mode==="wide"?(o=11,a=3.8,c=3.8):_t.mode==="overlook"&&(o=20,a=-9,c=12);let l=n*1.08;Bo.copy(zo).addScaledVector(gu,-o*l).addScaledVector(Bg,a*l),Bo.y+=c*l}if(_t.blend<1&&_t.followBlend){let o=Re.x-_t.lastRider.x,a=Re.z-_t.lastRider.z;_t.fromP.x+=o,_t.fromP.z+=a,_t.fromT.x+=o,_t.fromT.z+=a}_t.lastRider.set(Re.x,0,Re.z),_t.blend=Math.min(1,_t.blend+s/8);let r=_t.blend*_t.blend*(3-2*_t.blend);_t.blend<1?(nn.position.lerpVectors(_t.fromP,Bo,r),_t.focus.lerpVectors(_t.fromT,zo,r)):(nn.position.copy(Bo),_t.focus.copy(zo)),nn.position.y=Math.max(nn.position.y,bn(nn.position.x,nn.position.z)+(_t.mode==="low"?1.1:1.6)),nn.lookAt(_t.focus),nn.updateMatrixWorld(),_t.init=!0}function Kb(){Op.renderOrder=0,Zs.renderOrder=1,Zs.material.depthTest=!0,Zs.material.depthWrite=!1,Hr.renderOrder=2,Hr.material.polygonOffset=!0,Hr.material.polygonOffsetFactor=-1,Hr.material.polygonOffsetUnits=-1;for(let e of[Wg,Xg])e.polygonOffset=!0,e.polygonOffsetFactor=-2,e.polygonOffsetUnits=-2;for(let e of[_u,Zg,Jg,Sp])e.polygonOffset=!0,e.polygonOffsetFactor=-1,e.polygonOffsetUnits=-1;yt.traverse(e=>{let t=Array.isArray(e.material)?e.material:[e.material];for(let n of t){if(!n?.color)continue;let i=n.color.getHex();i!==3819093&&i!==3358798||(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1)}});let s=Zs.material.onBeforeCompile;Zs.material.onBeforeCompile=(e,t)=>{s(e,t),e.fragmentShader=e.fragmentShader.replace("diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 5.5, vDepth));",`if(vDepth < -0.08) discard;
         diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 5.5, vDepth));`)},Zs.material.needsUpdate=!0}function Qb(s,e){let n=(Vr.period(s)||"daytime")+":"+(Ru?.condition||"clear");if(xu&&n!==xu&&(bu=0,vp=-1/0,xu=""),!dc||["aerial","coast","overlook"].includes(_t.mode)||_t.blend<1||e-vp<720*1e3)return;let i=Gr.reminder(s)||Vr.greeting(s);i&&(Qi.textContent=i,bu=e+14e3,vp=e,xu=n,Vi.greet(-1),Rp=e+3200)}window.addEventListener("message",s=>{s.source!==window.parent||s.data?.type!=="dayan:wallpaper-context"||(s.data.weather&&jg(s.data.weather),typeof s.data.greetings=="boolean"&&(dc=s.data.greetings,dc||(Qi.hidden=!0,bu=0)))});function jb(s){if(!dc||s>=bu||["aerial","coast","overlook"].includes(_t.mode)){Qi.hidden=!0;return}if(Vi.head.getWorldPosition(Ys),Ys.y+=.25,Ys.project(nn),Ys.z>1||Math.abs(Ys.x)>1||Math.abs(Ys.y)>1){Qi.hidden=!0;return}Qi.hidden=!1;let e=(Ys.x*.5+.5)*innerWidth,t=(-Ys.y*.5+.5)*innerHeight;Qi.style.left=Math.max(16,Math.min(innerWidth-Qi.offsetWidth-16,e+22))+"px",Qi.style.top=Math.max(20,Math.min(innerHeight-Qi.offsetHeight-20,t-Qi.offsetHeight-22))+"px"}function Dp(){Ho>=3||(Ho++,Ho===1&&(es=Math.max(1,es*.86)),Ho===2&&(Su.enabled=!1),Ho===3&&(Jt.shadow.mapSize.set(1024,1024),Jt.shadow.map&&(Jt.shadow.map.dispose(),Jt.shadow.map=null)),Tn.setPixelRatio(es),ts.setPixelRatio(es),Hg())}function ex(s){if(pc||xc||(Zo=requestAnimationFrame(ex),Oo&&s-Oo<32))return;let e=Math.min(Oo?(s-Oo)/1e3:1/30,.065);Oo=s;let t=performance.now(),n=Au();Ip=Vr.localHour(n),qb(n),Yb(e),Eu(Ip),Zb(),Re.timeScale=s<Rp?.55:1;let i=e*Re.timeScale;Br+=i,Jo.value=Br,Wb(i,Br),sn.root.updateMatrixWorld(),sn.root.worldToLocal(Fg.copy(nn.position)),Vi.update(i,{time:Br,theta:Re.crank,speed:Re.v,effort:Re.effort,lean:Re.lean,pedal:Tp,pedalPitch:Ap,grip:$g,turnK:Re.turnK,stopped:Re.v<.1,camLocal:Fg});for(let l of Hb.update)l(i,Br);let r=Ri.night;sn.headlight.intensity=r*60,sn.lensMat.emissiveIntensity=.1+r*8,sn.rearLightMat.emissiveIntensity=.3+r*2.2*(.75+.25*Math.sin(Br*6)),$b(e,n),gc.position.copy(nn.position);let o=!["aerial","coast","overlook"].includes(_t.mode);Jt.castShadow!==o&&(Jt.castShadow=o,Jt.shadow.needsUpdate=!0);let a=Jt.userData.dir||lc,c=o?8:0;Jt.target.position.set(Re.x+.5+Math.cos(Re.h)*c,0,Re.z-Math.sin(Re.h)*c),Jt.position.copy(Jt.target.position).addScaledVector(a,80),s>=Cp&&!["aerial","coast","overlook"].includes(_t.mode)&&(Vi.greet(-1),Rp=s+3500,Cp=1/0),Gr.afterCamera(e),Qb(n,s),jb(s),ts.render(),!Tn.getContext().isContextLost()&&(Pp++,window.__dayanIslandLifecycle?.frame(),yu=yu*.97+(performance.now()-t)*.03,Pp%600===0&&yu>38&&Dp(),window.__appReady||(window.__appReady=!0,document.documentElement.dataset.ready="true",document.getElementById("loader").hidden=!0))}function Vp(){cancelAnimationFrame(Zo),Oo=0,pc=document.hidden||document.documentElement.dataset.fallback==="true",!pc&&!xc&&(Zo=requestAnimationFrame(ex))}document.addEventListener("visibilitychange",Vp);Tn.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),xc=!0,cancelAnimationFrame(Zo)});Tn.domElement.addEventListener("webglcontextrestored",()=>{xc=!1,Kg=!1,Eu(Vr.localHour(Au()),!1),Vp(),tx()});window.addEventListener("dayan:island-pause",()=>{pc=!0,cancelAnimationFrame(Zo)});window.addEventListener("pagehide",()=>{cancelAnimationFrame(Zo)});Re.vTarget=17/3.6;Re.v=Re.vTarget;Kb();Eu(Vr.localHour(Au()),!1);var eS=window.requestIdleCallback?s=>window.requestIdleCallback(s,{timeout:1500}):s=>window.setTimeout(s,80);function tx(){window.__dayanIslandLifecycle?.attempt||eS(()=>{!xc&&!pc&&Eu(Vr.localHour(Au()),!0)})}window.__pelican={testWeatherLayer:new URLSearchParams(location.search).get("test")==="1"?Gr:void 0,THREE:su,scene:yt,camera:nn,renderer:Tn,composer:ts,bloomPass:Su,sunLight:Jt,ride:Re,bike:sn,pelican:Vi,cam:_t,getState:()=>({effects:Gr.stats(),astronomy:As&&{sun:{...As},moon:{...mc}},hour:Ip,night:Ri.night,mode:_t.mode,frames:Pp,timeScale:Re.timeScale,greetingsAllowed:dc,qualityTier:Ho,renderCost:yu,weather:Ru}),setTestDate:s=>{new URLSearchParams(location.search).get("test")==="1"&&(Qg=s===null?()=>new Date:()=>new Date(s))},setTestRoute:s=>{new URLSearchParams(location.search).get("test")==="1"&&(Re.s=Math.max(0,Math.min(1,s))*ai)},setTestWeather:s=>{new URLSearchParams(location.search).get("test")==="1"&&jg(s)}};window.__dayanIslandLifecycle?.attempt&&(Dp(),Dp());Tn.compileAsync(yt,nn).then(()=>{document.documentElement.dataset.fallback!=="true"&&(Vp(),tx())}).catch(s=>window.__dayanIslandLifecycle?.fail("shader-initialization",s.message));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
