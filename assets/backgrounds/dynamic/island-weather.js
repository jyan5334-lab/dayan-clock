/* Environmental effects shared with the visually accepted standalone preview. */
function createWeatherLayer(ctx) {
  const {THREE,scene,camera,renderer,sky,skyUniforms,sunLight,hemiLight,env,uWind,uTime,
    terrain,ocean,road,groundY,roadSample,ROAD_LEN,HOUSES,WATER_Y,pelican,bike,ride,cam}=ctx;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,t)=>{const f=clamp((t-a)/(b-a));return f*f*(3-2*f);};
  let rng=73159;
  const random=()=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296;};
  let elapsed=0,weather={condition:'clear'},trackLength=0,lightningAt=8,lightningAge=100;
  let lightningCount=0,reminderCount=0,bodySamples=0,disposed=false,flashAllowed=true;
  const profile={cloud:.1,rain:0,snow:0,mist:0,storm:0,cover:0,ice:0,wet:0};
  const target={...profile};
  const baseFog={near:60,far:900};
  const fogView={near:60,far:900,overview:0,groundMist:0};
  const v3=new THREE.Vector3(),look=new THREE.Vector3(),right=new THREE.Vector3();
  const root=new THREE.Group();root.name='island-weather';scene.add(root);
  const uniforms={
    wxTime:{value:0},wxRain:{value:0},wxSnow:{value:0},wxCloud:{value:.1},wxWet:{value:0},
    wxCover:{value:0},wxIce:{value:0},wxNight:{value:0},wxMist:{value:0},
    wxFlash:{value:0},wxCamera:{value:camera.position},wxRight:{value:new THREE.Vector3(1,0,0)},
    wxUp:{value:new THREE.Vector3(0,1,0)},wxBody:{value:new THREE.Matrix4()},
    wxFog:{value:new THREE.Vector2(60,900)},wxFogColor:{value:new THREE.Color()},
    wxLight:{value:1},wxImpactCenter:{value:new THREE.Vector3()},
    wxSurface:{value:null}
  };
  const surfaceMin=-180,surfaceSpan=360,surfaceSize=192;
  const houseBounds=HOUSES.map(h=>({...h,c:Math.cos(h.ry),s:Math.sin(h.ry),
    base:Math.min(groundY(h.x-h.w/2,h.z),groundY(h.x+h.w/2,h.z),groundY(h.x,h.z-h.d/2),groundY(h.x,h.z+h.d/2))-.1}));
  function surfaceAt(x,z){
    let y=groundY(x,z),roof=false;
    for(const h of houseBounds){
      const dx=x-h.x,dz=z-h.z,lx=dx*h.c-dz*h.s,lz=dx*h.s+dz*h.c;
      const half=h.w/2+.35;
      if(Math.abs(lx)<half&&Math.abs(lz)<(h.d+.5)/2){
        const hy=h.base+h.h+h.w*.32*(1-Math.abs(lx)/half);
        if(hy>y){y=hy;roof=true;}
      }
    }
    return {y:Math.max(WATER_Y,y),water:y<WATER_Y&&!roof,roof};
  }
  const data=new Float32Array(surfaceSize*surfaceSize*4);
  let surfaceWater=0,surfaceRoof=0;
  for(let j=0;j<surfaceSize;j++)for(let i=0;i<surfaceSize;i++){
    const p=surfaceAt(surfaceMin+(i+.5)/surfaceSize*surfaceSpan,surfaceMin+(j+.5)/surfaceSize*surfaceSpan),n=(j*surfaceSize+i)*4;
    data[n]=p.y;data[n+1]=p.water?1:0;data[n+2]=p.roof?1:0;data[n+3]=1;
    surfaceWater+=Number(p.water);surfaceRoof+=Number(p.roof);
  }
  const surfaceTexture=new THREE.DataTexture(data,surfaceSize,surfaceSize,THREE.RGBAFormat,THREE.FloatType);
  surfaceTexture.minFilter=THREE.LinearFilter;surfaceTexture.magFilter=THREE.LinearFilter;surfaceTexture.needsUpdate=true;
  uniforms.wxSurface.value=surfaceTexture;
  // Reuse the artist's actual cumulus geometry, including its flat bases and colors.
  const originalClouds=scene.children.filter(o=>o.isMesh&&o.material?.fog===false&&o.material?.isMeshStandardMaterial);
  const clouds=[],cloudMaterial=originalClouds[0]?.material.clone();
  if(cloudMaterial){
    cloudMaterial.transparent=true;cloudMaterial.depthWrite=false;
    originalClouds.forEach(o=>o.visible=false);
    for(let i=0;i<64;i++){
      const source=originalClouds[i%originalClouds.length];
      const mesh=new THREE.Mesh(source.geometry,cloudMaterial);
      const a=i*2.39996323,r=120+Math.sqrt((i+.5)/64)*730;
      mesh.position.set(Math.cos(a)*r,145+random()*95,Math.sin(a)*r);
      mesh.rotation.y=random()*Math.PI*2;
      const size=.75+random()*.85;
      mesh.userData={size,rank:i/64};mesh.scale.setScalar(.001);mesh.visible=false;
      root.add(mesh);clouds.push(mesh);
    }
  }
  const skyOriginal=sky.material.fragmentShader;
  sky.material.uniforms.wxCloud=uniforms.wxCloud;
  sky.material.uniforms.wxRain=uniforms.wxRain;
  sky.material.uniforms.wxFlash=uniforms.wxFlash;
  sky.material.fragmentShader=skyOriginal.replace('varying vec3 vW;',`varying vec3 vW;
    uniform float wxCloud,wxRain,wxFlash;
    float wxNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      float a=h3(vec3(i,1.)),b=h3(vec3(i+vec2(1.,0.),1.));
      float c=h3(vec3(i+vec2(0.,1.),1.)),e=h3(vec3(i+vec2(1.),1.));
      return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
  `).replace('float wxNoise(vec2 p)', 'float h3(vec3 p);\nfloat wxNoise(vec2 p)')
    .replace('gl_FragColor = vec4(col, 1.0);',`
      vec2 cp=d.xz/max(.1,d.y+.17)*2.1+vec2(uTime*.006,0.);
      float cloudField=.58*wxNoise(cp)+.28*wxNoise(cp*2.1)+.14*wxNoise(cp*4.3);
      float cloudSheet=smoothstep(.76-wxCloud*.66,.9-wxCloud*.65,cloudField);
      cloudSheet*=smoothstep(-.06,.18,h)*smoothstep(.45,.9,wxCloud);
      vec3 gray=mix(vec3(.48,.53,.58),vec3(.10,.13,.17),wxRain*.8);
      gray*=mix(1.,.095,uNight);
      col=mix(col,gray,cloudSheet*.92);
      col+=vec3(.18,.22,.30)*wxFlash*(.25+cloudSheet*.75);
      gl_FragColor = vec4(col, 1.0);`);
  sky.material.needsUpdate=true;

  const commonUniforms=`uniform float wxRain,wxCover,wxWet,wxMist,wxTime,wxIce;
    varying vec3 wxWorld,wxNormal;`;
  const materialBases=new Map();
  function patchSurface(mat){
    if(!mat?.isMeshStandardMaterial||materialBases.has(mat)||mat===ocean.material||mat===cloudMaterial||originalClouds.some(c=>c.material===mat))return;
    materialBases.set(mat,{roughness:mat.roughness});
    const previous=mat.onBeforeCompile.bind(mat);
    const key=mat.customProgramCacheKey.bind(mat)();
    mat.onBeforeCompile=(shader,render)=>{
      previous(shader,render);Object.assign(shader.uniforms,uniforms);
      shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
        varying vec3 wxWorld,wxNormal;`)
        .replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
          wxNormal=inverseTransformDirection(transformedNormal,viewMatrix);`)
        .replace('#include <project_vertex>',`#include <project_vertex>
          vec4 wxVertex=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wxVertex=instanceMatrix*wxVertex;
          #endif
          wxWorld=(modelMatrix*wxVertex).xyz;`);
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>\n${commonUniforms}`)
        .replace('#include <color_fragment>',`#include <color_fragment>
          float wxUpward=smoothstep(.24,.78,normalize(wxNormal).y);
          float wxNoise=.88+.12*sin(wxWorld.x*7.3+sin(wxWorld.z*3.2))*sin(wxWorld.z*5.7);
          float wxAccum=clamp(wxCover*wxUpward*wxNoise,0.,1.);
          diffuseColor.rgb*=1.-wxWet*.25*wxUpward;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.93,.97),wxAccum);`)
        .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor,max(.12,roughnessFactor*.29),wxWet*wxUpward);
          roughnessFactor=mix(roughnessFactor,.92,wxAccum);`)
        .replace('#include <fog_fragment>',`#include <fog_fragment>
          float wxD=distance(cameraPosition,wxWorld);
          float wxGroundHaze=wxMist*(1.-smoothstep(1.,14.,wxWorld.y))*smoothstep(5.,42.,wxD)*.26;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,wxGroundHaze);`);
    };
    mat.customProgramCacheKey=()=>key+'|preview-weather-surface-v3';mat.needsUpdate=true;
  }
  scene.traverse(o=>{for(const mat of (Array.isArray(o.material)?o.material:[o.material]))patchSurface(mat);});
  const oceanBefore=ocean.material.onBeforeCompile.bind(ocean.material);
  ocean.material.onBeforeCompile=(shader,render)=>{
    oceanBefore(shader,render);Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>\nuniform float wxRain,wxIce;`)
      .replace(/(0\.\d+ \* att)/g,'($1 * (1. + wxRain * 1.5) * (1. - wxIce * .96))');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      uniform float wxRain,wxIce,wxTime;float oh(vec2 p);
      float wxRing(vec2 p,float scale,float offset){
        p=p*scale;vec2 cell=floor(p);vec2 f=fract(p)-.5;
        vec2 shift=vec2(oh(cell),oh(cell+9.))*.45-.225;
        float age=fract(wxTime*1.7+oh(cell+offset));
        float radius=age*.49;
        return exp(-abs(length(f-shift)-radius)*72.)*(1.-age)*age*4.;
      }`)
      .replace('smoothstep(0.18, 0.32, vCrest)', 'smoothstep(.18+wxRain*.35,.32+wxRain*.65,vCrest)')
      .replace('diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 0.97), oFoam);',`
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
        diffuseColor.rgb=mix(diffuseColor.rgb,iceColor,wxIce);`)
      .replace('roughnessFactor = mix(roughnessFactor, 0.85, oFoam);',`
        roughnessFactor=mix(roughnessFactor,.85,oFoam);
        roughnessFactor=mix(roughnessFactor,.44,wxIce);`)
      .replace('normal = normalize(normal + (viewMatrix * vec4(rw, 0.0)).xyz);',`
        float impact=(wxRing(rp,1.7,4.)-wxRing(rp+vec2(.025,0.),1.7,4.))*wxRain;
        rw.x+=impact*.65;rw.z+=impact*.4;
        normal=normalize(normal+(viewMatrix*vec4(rw*(1.-wxIce*.94),0.)).xyz);`);
  };
  ocean.material.customProgramCacheKey=()=> 'preview-weather-ocean-v3';ocean.material.needsUpdate=true;

  const shaderHead=`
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
  `;
  const fragHead=`
    uniform float wxTime,wxRain,wxSnow,wxNight,wxLight;
    uniform vec3 wxFogColor;uniform vec2 wxFog;
    varying vec2 vUV;varying float vAlpha,vDistance;
    #include <common>
    #include <logdepthbuf_pars_fragment>
    vec3 wxFogged(vec3 c){return mix(c,wxFogColor,smoothstep(wxFog.x,wxFog.y,vDistance));}
  `;
  function instancedQuad(count){
    const geometry=new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));
    geometry.setIndex([0,1,2,0,2,3]);
    const seeds=new Float32Array(count*3);
    for(let i=0;i<seeds.length;i++)seeds[i]=random();
    geometry.setAttribute('aSeed',new THREE.InstancedBufferAttribute(seeds,3));geometry.instanceCount=count;
    return geometry;
  }
  function effectMesh(geometry,vertex,fragment,extra={}){
    const mat=new THREE.ShaderMaterial({uniforms:{...uniforms,...extra},vertexShader:shaderHead+vertex,fragmentShader:fragHead+fragment,
      transparent:true,depthWrite:false,depthTest:true,side:THREE.DoubleSide,toneMapped:false});
    const mesh=new THREE.Mesh(geometry,mat);mesh.frustumCulled=false;mesh.renderOrder=7;root.add(mesh);return mesh;
  }
  function precipitation(count,span,snow=false){
    const mesh=effectMesh(instancedQuad(count),`
      attribute vec3 aSeed;
      void main(){
        const float span=${span.toFixed(1)};
        const float snow=${snow?'1.':'0.'};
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
      }`, `
      void main(){
        const float snow=${snow?'1.':'0.'};
        float rainShape=smoothstep(0.,.18,vUV.y)*(1.-smoothstep(.64,1.,vUV.y));
        rainShape*=pow(max(0.,1.-abs(vUV.x-.5)*2.),.75);
        float flake=1.-smoothstep(.18,.5,length(vUV-.5));
        float opacity=mix(rainShape,flake,snow)*vAlpha*mix(wxRain,wxSnow,snow);
        opacity*=mix(.28+wxRain*.24,.86,snow);
        if(opacity<.012)discard;
        #include <logdepthbuf_fragment>
        vec3 color=mix(vec3(.60,.72,.81),vec3(.88,.94,.99),snow)*(.52+wxLight*.48);
        gl_FragColor=vec4(wxFogged(color),opacity);
      }`);
    mesh.name=snow?'weather-snowflakes':'weather-rain-streaks';mesh.visible=false;return mesh;
  }
  const rainNear=precipitation(6500,42),rainFar=precipitation(3400,125),snowfall=precipitation(2200,54,true);

  // All impact locations use the same roof/terrain/water height atlas as the rain.
  const impactGeo=instancedQuad(1400);
  const impactVertex=`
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
    }`;
  const impactRings=effectMesh(impactGeo,'uniform float camSpan;\n'+impactVertex,`
    varying float vAge,vWater;
    void main(){
      float d=length(vUV);float ring=exp(-abs(d-.78)*42.);
      float secondary=exp(-abs(d-.45)*45.)*.35;
      float opacity=(ring+secondary)*vAlpha*mix(.4,.64,vWater);
      if(opacity<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.70,.83,.88)),opacity);
    }`,{camSpan:{value:70}});
  impactRings.name='weather-surface-impact-rings';impactRings.visible=false;
  const splashGeo=instancedQuad(1400*4),splashSeeds=splashGeo.attributes.aSeed.array;
  for(let i=0;i<1400;i++)for(let k=0;k<4;k++){
    const src=i*3,dst=(i*4+k)*3;
    splashSeeds[dst]=impactGeo.attributes.aSeed.array[src];splashSeeds[dst+1]=impactGeo.attributes.aSeed.array[src+1];splashSeeds[dst+2]=impactGeo.attributes.aSeed.array[src+2];
  }
  const jets=new Float32Array(1400*4);for(let i=0;i<jets.length;i++)jets[i]=i%4;
  splashGeo.setAttribute('aJet',new THREE.InstancedBufferAttribute(jets,1));
  const splashJets=effectMesh(splashGeo,`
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
    }`, `void main(){
      float a=(1.-smoothstep(.1,1.,length(vUV)))*vAlpha*.65;
      if(a<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.77,.87,.94)),a);
    }`,{camSpan:impactRings.material.uniforms.camSpan});
  splashJets.name='weather-roof-ground-water-splashes';splashJets.visible=false;

  const bodyGeo=instancedQuad(160);
  const bodyPos=new Float32Array(160*3);
  bodyGeo.setAttribute('aHit',new THREE.InstancedBufferAttribute(bodyPos,3));
  const bodySplashes=effectMesh(bodyGeo,`
    attribute vec3 aSeed,aHit;
    void main(){
      float age=fract(wxTime*(2.2+aSeed.y)+aSeed.z*30.);
      float t=age*.28,angle=aSeed.x*6.28318;
      vec3 base=(wxBody*vec4(aHit,1.)).xyz;
      vec3 world=base+vec3(cos(angle)*t*.42,1.8*t-6.6*t*t,sin(angle)*t*.42);
      world+=wxRight*position.x*.009+wxUp*position.y*.016;
      vUV=position.xy*2.;vAlpha=(1.-age)*wxRain*step(.42,aSeed.y);wxProject(world);
    }`, `void main(){
      float a=(1.-smoothstep(.2,1.,length(vUV)))*vAlpha*.83;
      if(a<.012)discard;
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(wxFogged(vec3(.86,.93,.97)),a);
    }`);
  bodySplashes.name='weather-pelican-impact-drops';bodySplashes.visible=false;
  function samplePelican(){
    scene.updateMatrixWorld(true);
    const box=new THREE.Box3().setFromObject(pelican.body),ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0);
    const meshes=[];pelican.root.traverse(o=>{if(o.isMesh&&o.visible&&o.material!==undefined)meshes.push(o);});
    for(let i=0;i<160;i++){
      ray.set(new THREE.Vector3(mix(box.min.x,box.max.x,random()),box.max.y+.2,mix(box.min.z,box.max.z,random())),down);
      const hits=ray.intersectObjects(meshes,false);
      if(!hits.length){bodyPos.set([0,0,0],i*3);continue;}
      v3.copy(hits[0].point);v3.y+=.012;pelican.body.worldToLocal(v3);bodyPos.set(v3.toArray(),i*3);bodySamples++;
    }
    bodyGeo.attributes.aHit.needsUpdate=true;
  }
  let sampled=false;

  // A terrain-conforming swash strip carries the advancing foam onto the sand.
  const shoreVertices=[],shoreUV=[],shoreIndices=[];
  const shoreSteps=160,shoreRows=8;
  for(let i=0;i<=shoreSteps;i++){
    const x=-155+i/shoreSteps*315;
    let lo=-112,hi=-18;
    for(let j=0;j<19;j++){const z=(lo+hi)*.5;if(groundY(x,z)>WATER_Y)hi=z;else lo=z;}
    const shore=(lo+hi)*.5;
    for(let j=0;j<=shoreRows;j++){
      const t=j/shoreRows,z=shore-.3+t*3.4;
      shoreVertices.push(x,groundY(x,z)+.026,z);shoreUV.push(i/shoreSteps,t);
      if(i<shoreSteps&&j<shoreRows){const a=i*(shoreRows+1)+j,b=a+shoreRows+1;shoreIndices.push(a,b,a+1,b,b+1,a+1);}
    }
  }
  const shoreGeo=new THREE.BufferGeometry();shoreGeo.setAttribute('position',new THREE.Float32BufferAttribute(shoreVertices,3));
  shoreGeo.setAttribute('uv',new THREE.Float32BufferAttribute(shoreUV,2));shoreGeo.setIndex(shoreIndices);
  const shoreSwash=effectMesh(shoreGeo,`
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
  }`);
  shoreSwash.name='weather-beach-swash';shoreSwash.visible=false;

  const boltGeometry=new THREE.BufferGeometry(),boltPositions=new Float32Array(900);
  boltGeometry.setAttribute('position',new THREE.BufferAttribute(boltPositions,3));boltGeometry.setDrawRange(0,0);
  const bolt=new THREE.LineSegments(boltGeometry,new THREE.LineBasicMaterial({color:0xb6d2ff,transparent:true,opacity:0,toneMapped:false}));
  bolt.frustumCulled=false;bolt.name='weather-lightning';root.add(bolt);
  const stormLight=new THREE.DirectionalLight(0xb6cfff,0);stormLight.position.set(40,120,-60);root.add(stormLight);
  function strike(){
    if(!flashAllowed||profile.storm<.15)return false;
    let n=0;
    const facing=new THREE.Vector3();camera.getWorldDirection(facing);facing.y=0;facing.normalize();
    const start=new THREE.Vector3(ride.x+facing.x*180,210,ride.z+facing.z*180);
    let prev=start.clone();
    for(let i=1;i<=19;i++){
      const next=new THREE.Vector3(start.x+(random()-.5)*24,start.y-i*10,start.z+(random()-.5)*12);
      prev.toArray(boltPositions,n);n+=3;next.toArray(boltPositions,n);n+=3;
      if(i>4&&i%4===0){const branch=next.clone();for(let j=0;j<4;j++){
        const end=branch.clone().add(new THREE.Vector3((random()-.2)*15,-5-random()*9,(random()-.5)*10));
        branch.toArray(boltPositions,n);n+=3;end.toArray(boltPositions,n);n+=3;branch.copy(end);
      }}prev=next;
    }
    boltGeometry.setDrawRange(0,n/3);boltGeometry.attributes.position.needsUpdate=true;
    lightningAge=0;lightningAt=elapsed+10+random()*12;lightningCount++;return true;
  }

  const colors={sky:new THREE.Color(),horizon:new THREE.Color(),bottom:new THREE.Color(),fog:new THREE.Color(),cloud:new THREE.Color()};
  const palette={cloudDay:new THREE.Color('#e0e7eb'),cloudNight:new THREE.Color('#35425a'),
    stormDay:new THREE.Color('#394753'),stormNight:new THREE.Color('#131d2d'),
    skyDay:new THREE.Color('#788a9a'),skyNight:new THREE.Color('#0b1426'),
    horizonDay:new THREE.Color('#a0afb8'),horizonNight:new THREE.Color('#1a2436'),
    stormSky:new THREE.Color('#293948'),stormHorizon:new THREE.Color('#485969'),
    fogDay:new THREE.Color('#b9c8cb'),fogNight:new THREE.Color('#323d4d')};
  function setWeather(value){
    const previousCondition=weather.condition;
    weather={condition:'clear',...value};
    const c=weather.condition;
    Object.assign(target,{
      cloud:c==='clear'?.08:c==='partly-cloudy'?.27:c==='cloudy'?.76:c==='fog'?.88:1,
      rain:c==='rain'?.34:c==='heavy-rain'?1:c==='storm'?.97:0,
      snow:c==='snow'?1:0,mist:c==='fog'?1:c==='storm'?.19:c==='heavy-rain'?.15:c==='rain'?.06:0,
      storm:c==='storm'?1:0,wet:['rain','heavy-rain','storm'].includes(c)?1:0,
      cover:c==='snow'?clamp(weather.snowCover??.94):0,
      ice:c==='snow'&&weather.temperatureC<=-4&&weather.coldHours>=48?clamp(weather.iceCover??.8):0
    });
    if(c==='storm'&&previousCondition!==c)lightningAt=elapsed+4;
  }
  function step(dt){
    if(disposed)return;
    elapsed+=dt;uniforms.wxTime.value=elapsed;
    const rate=1-Math.exp(-dt*3.4);
    for(const key of Object.keys(profile))profile[key]=mix(profile[key],target[key],rate);
    for(const [key,uniform] of [['rain','wxRain'],['snow','wxSnow'],['cloud','wxCloud'],['wet','wxWet'],['cover','wxCover'],['ice','wxIce'],['mist','wxMist']])uniforms[uniform].value=profile[key];
    uWind.value=1+profile.rain*2+profile.storm;
    rainNear.visible=rainFar.visible=profile.rain>.008;
    rainNear.geometry.instanceCount=Math.round(900+profile.rain*5600);
    rainFar.geometry.instanceCount=Math.round(600+profile.rain*2800);
    snowfall.visible=profile.snow>.008;
    snowfall.geometry.instanceCount=Math.round(180+profile.snow*2020);
    impactRings.visible=splashJets.visible=profile.rain>.01;
    shoreSwash.visible=profile.rain>.01&&profile.ice<.2;
    impactRings.geometry.instanceCount=Math.round(200+profile.rain*1200);
    splashJets.geometry.instanceCount=impactRings.geometry.instanceCount*4;
    bodySplashes.visible=sampled&&profile.rain>.01;
    bodySplashes.geometry.instanceCount=Math.round(35+profile.rain*125);
    for(const cloud of clouds){
      const amount=smooth(cloud.userData.rank-.035,cloud.userData.rank+.035,profile.cloud);
      cloud.visible=amount>.01;
      cloud.scale.setScalar(Math.max(.001,cloud.userData.size*amount*(1+profile.cloud*.5)));
      cloud.position.x+=dt*uWind.value*.9;
      if(cloud.position.x>1000)cloud.position.x-=2000;
    }
    lightningAge+=dt;
    if(profile.storm>.7&&elapsed>lightningAt)strike();
    const flash=flashAllowed&&lightningAge<.54
      ?(Math.exp(-lightningAge*24)+.65*Math.exp(-Math.pow((lightningAge-.19)/.028,2)))*profile.storm:0;
    uniforms.wxFlash.value=flash;bolt.material.opacity=Math.min(1,flash*2.8);bolt.visible=flash>.025;
    stormLight.intensity=flash*.9;
  }
  function lighting(){
    const n=env.night,c=profile.cloud,r=profile.rain,m=profile.mist;
    uniforms.wxNight.value=n;
    colors.sky.copy(palette.skyDay).lerp(palette.stormSky,r*.84).lerp(palette.skyNight,n);
    colors.horizon.copy(palette.horizonDay).lerp(palette.stormHorizon,r*.88).lerp(palette.horizonNight,n);
    colors.bottom.copy(colors.horizon).multiplyScalar(.65);
    const overcast=smooth(.3,1,c)*.55;
    const daytimeOvercast=overcast*(1-n);
    skyUniforms.uTop.value.lerp(colors.sky,overcast);
    skyUniforms.uHor.value.lerp(colors.horizon,overcast);
    skyUniforms.uBot.value.lerp(colors.bottom,overcast);
    skyUniforms.uGlow.value.multiplyScalar(1-daytimeOvercast*.28);
    skyUniforms.uSunVis.value*=1-daytimeOvercast*.36;
    sunLight.intensity*=1-daytimeOvercast*.24;
    sunLight.shadow.intensity=1-overcast*.86;
    hemiLight.intensity*=1-r*.14-c*.06;
    scene.environmentIntensity*=1-r*.22-c*.08;
    colors.fog.copy(colors.horizon).lerp(palette.fogDay,.25*m*(1-n)).lerp(palette.fogNight,m*n*.8);
    scene.fog.color.lerp(colors.fog,overcast*.8+m*.2);
    scene.fog.near=mix(scene.fog.near,4,m);
    scene.fog.far=mix(scene.fog.far,29,m);
    baseFog.near=scene.fog.near;baseFog.far=scene.fog.far;
    uniforms.wxFogColor.value.copy(scene.fog.color);
    uniforms.wxFog.value.set(scene.fog.near,scene.fog.far);
    uniforms.wxLight.value=mix(1,.45,n)*(1-r*.24);
    if(cloudMaterial){
      colors.cloud.copy(palette.cloudDay).lerp(palette.stormDay,r*.83).lerp(palette.cloudNight,n);
      cloudMaterial.color.copy(colors.cloud);
      cloudMaterial.emissive.copy(colors.cloud);cloudMaterial.emissiveIntensity=.16+n*.17+uniforms.wxFlash.value*.25;
    }
    if(skyUniforms.uMoonPhase)skyUniforms.uMoonPhase.value=clamp((weather.moonIllumination??65)/100,.03,1)*(1-overcast*.9);
  }
  // One joined ribbon: fixed sections behind the wheel, plus one live endpoint.
  // Adjacent triangles share edges; nothing overlaps or extends ahead of the tire.
  const trackSpacing=.09,trackWidth=.068;
  const trailCapacity=Math.min(12000,Math.max(512,Math.floor(ROAD_LEN*.72/trackSpacing)));
  const trailPositions=new Float32Array(trailCapacity*4*3);
  const trailUV=new Float32Array(trailCapacity*4*2);
  const trailIndices=new Uint16Array(trailCapacity*18);
  for(let i=0;i<trailCapacity;i++)for(let j=0;j<4;j++)trailUV[(i*4+j)*2]=j/3;
  const trailGeometry=new THREE.BufferGeometry();
  const trailPositionAttribute=new THREE.BufferAttribute(trailPositions,3).setUsage(THREE.DynamicDrawUsage);
  const trailIndexAttribute=new THREE.BufferAttribute(trailIndices,1).setUsage(THREE.DynamicDrawUsage);
  trailGeometry.setAttribute('position',trailPositionAttribute);
  trailGeometry.setAttribute('uv',new THREE.BufferAttribute(trailUV,2));
  const trailNormals=new Float32Array(trailCapacity*4*3);
  for(let i=1;i<trailNormals.length;i+=3)trailNormals[i]=1;
  trailGeometry.setAttribute('normal',new THREE.BufferAttribute(trailNormals,3));
  trailGeometry.setIndex(trailIndexAttribute);trailGeometry.setDrawRange(0,0);
  const trailMaterial=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.97,transparent:true,opacity:0,
    depthWrite:false,side:THREE.DoubleSide});
  trailMaterial.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float wxTireEdge;')
      .replace('#include <uv_vertex>','#include <uv_vertex>\nwxTireEdge=uv.x;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float wxTireEdge;')
      .replace('#include <color_fragment>',`#include <color_fragment>
        float wxEdge=abs(wxTireEdge*2.-1.);
        diffuseColor.rgb=mix(vec3(.21,.28,.34),vec3(.80,.87,.92),smoothstep(.3,1.,wxEdge));
        diffuseColor.a*=1.-smoothstep(.78,1.,wxEdge);`);
  };
  trailMaterial.customProgramCacheKey=()=> 'preview-joined-snow-track-v1';
  const tireTrail=new THREE.Mesh(trailGeometry,trailMaterial);tireTrail.frustumCulled=false;
  tireTrail.name='weather-snow-tire-tracks';tireTrail.renderOrder=4;tireTrail.receiveShadow=true;root.add(tireTrail);
  const trackContact=new THREE.Vector3();
  let trailHead=0,trailCount=0,lastTrack=null,trackAnchor=null,maxTrackStep=0,trackBreaks=0;
  function writeTrackSection(slot,x,z,nx,nz){
    const base=slot*12;
    for(let j=0;j<4;j++){
      const width=(j/3-.5)*trackWidth;
      trailPositions[base+j*3]=x+nx*width;
      trailPositions[base+j*3+1]=.009;
      trailPositions[base+j*3+2]=z+nz*width;
    }
    trailPositionAttribute.addUpdateRange(base,12);
  }
  function connectTrackSection(slot,previous){
    const base=slot*18;
    for(let j=0;j<3;j++){
      const a=previous*4+j,b=slot*4+j,k=base+j*6;
      trailIndices.set([a,b,a+1,a+1,b,b+1],k);
    }
    trailIndexAttribute.addUpdateRange(base,18);
  }
  function nextTrackSection(x,z,nx,nz,connect=true){
    const previous=trailHead;
    trailHead=(trailHead+1)%trailCapacity;
    writeTrackSection(trailHead,x,z,nx,nz);
    if(connect)connectTrackSection(trailHead,previous);
    else{trailIndices.fill(0,trailHead*18,trailHead*18+18);trailIndexAttribute.addUpdateRange(trailHead*18,18);}
    // Cut the oldest connection before recycling a cross-section.
    const next=(trailHead+1)%trailCapacity;
    trailIndices.fill(0,next*18,next*18+18);trailIndexAttribute.addUpdateRange(next*18,18);
    trailCount=Math.min(trailCapacity-1,trailCount+1);
    trailGeometry.setDrawRange(0,Math.min(trailCapacity,trailCount+1)*18);
  }
  function paintTracks(){
    if(profile.cover<.05){
      if(lastTrack){trailIndices.fill(0);trailIndexAttribute.needsUpdate=true;trailGeometry.setDrawRange(0,0);}
      lastTrack=null;trackAnchor=null;trailHead=0;trailCount=0;return;
    }
    bike.root.getWorldPosition(trackContact);
    const x=trackContact.x,z=trackContact.z,nx=Math.sin(ride.h),nz=Math.cos(ride.h);
    if(!lastTrack){
      writeTrackSection(0,x,z,nx,nz);nextTrackSection(x,z,nx,nz);
      trackAnchor={x,z};
    }else{
      const moved=Math.hypot(x-lastTrack.x,z-lastTrack.z);
      if(moved>1.5){nextTrackSection(x,z,nx,nz,false);trackAnchor={x,z};trackBreaks++;}
      else{
        trackLength+=moved;
        const dx=x-trackAnchor.x,dz=z-trackAnchor.z,distance=Math.hypot(dx,dz);
        if(distance>1e-7){
          const steps=Math.floor(distance/trackSpacing);
          const ax=trackAnchor.x,az=trackAnchor.z;
          for(let i=1;i<=steps;i++){
            const t=i*trackSpacing/distance,px=ax+dx*t,pz=az+dz*t;
            writeTrackSection(trailHead,px,pz,nx,nz);
            nextTrackSection(px,pz,nx,nz);trackAnchor.x=px;trackAnchor.z=pz;
            maxTrackStep=Math.max(maxTrackStep,trackSpacing);
          }
          writeTrackSection(trailHead,x,z,nx,nz);
        }
      }
    }
    lastTrack={x,z};
    trailPositionAttribute.needsUpdate=true;trailIndexAttribute.needsUpdate=true;
  }
  function trackState(){
    const a=trailHead*12;
    const head=lastTrack?{x:(trailPositions[a]+trailPositions[a+9])*.5,z:(trailPositions[a+2]+trailPositions[a+11])*.5}:null;
    return {head,contact:lastTrack&&{...lastTrack},maxStep:maxTrackStep,spacing:trackSpacing,breaks:trackBreaks,
      segments:trailCount,capacity:trailCapacity,bytes:trailPositions.byteLength+trailIndices.byteLength+trailUV.byteLength+trailNormals.byteLength};
  }
  function afterCamera(dt){
    if(disposed)return;
    camera.updateMatrixWorld();
    // Keep foggy aerial shots legible without changing the sky or close views.
    // Actual camera distance follows the transition in both directions.
    const focusDistance=camera.position.distanceTo(cam.focus);
    const overview=smooth(28,125,focusDistance)*smooth(10,55,camera.position.y);
    const fogRelief=overview*smooth(.25,.85,profile.mist);
    scene.fog.near=mix(baseFog.near,Math.max(45,focusDistance*.2),fogRelief);
    scene.fog.far=mix(baseFog.far,Math.max(460,focusDistance+240),fogRelief);
    uniforms.wxFog.value.set(scene.fog.near,scene.fog.far);
    uniforms.wxMist.value=profile.mist*mix(1,.35,fogRelief);
    fogView.near=scene.fog.near;fogView.far=scene.fog.far;
    fogView.overview=fogRelief;fogView.groundMist=uniforms.wxMist.value;
    trailMaterial.opacity=profile.cover*.72;tireTrail.visible=profile.cover>.03;
    uniforms.wxRight.value.setFromMatrixColumn(camera.matrixWorld,0);
    uniforms.wxUp.value.setFromMatrixColumn(camera.matrixWorld,1);
    uniforms.wxBody.value.copy(pelican.body.matrixWorld);
    const aerial=['aerial','coast','overlook'].includes(cam.mode);
    uniforms.wxImpactCenter.value.set(aerial?0:ride.x,0,aerial?0:ride.z);
    impactRings.material.uniforms.camSpan.value=aerial?210:42;
    if(!sampled){samplePelican();sampled=true;}
    paintTracks();
  }
  const advice={
    rain:'路面湿滑，出行记得带伞，骑行和开车都请放慢一点。',
    'heavy-rain':'正在下暴雨，能见度较低，请避开积水路段，注意出行安全。',
    storm:'雷雨正在持续，请尽量留在室内，远离大树和空旷地带。',
    fog:'当前有大雾，出行请放慢速度，保持距离，注意安全。',
    snow:'正在下雪，路面可能结冰，请注意防滑，给出行多留一点时间。'
  };
  function reminder(date){
    const h=date.getHours(),c=weather.condition;
    const period=h>=7&&h<10?'早上好，现在是上班时间。':h>=11&&h<14?'中午好，忙碌之余也歇歇眼睛。':h>=17&&h<20?'辛苦啦，现在是下班时间。':h>=22||h<6?'夜深了，早点休息。':'忙碌之余，也记得照顾自己。';
    if(c==='heavy-rain'&&h>=17&&h<20)return '辛苦啦，现在是下班时间，外面正在下暴雨。回家请注意安全，避开积水路段。';
    if(c==='fog'&&h>=7&&h<10)return '早上好，现在是上班时间，外面有大雾。出行请放慢速度，保持距离，注意安全。';
    if(!advice[c])return '';
    return period+advice[c];
  }
  const api={
    setWeather,step,lighting,afterCamera,reminder,strike,trackState,
    setFlashAllowed(value){flashAllowed=!!value;if(!flashAllowed){uniforms.wxFlash.value=0;bolt.visible=false;stormLight.intensity=0;}},
    triggerReminder(){reminderCount++;api.onRemind?.();},
    stats(){return {condition:weather.condition,profile:{...profile},fog:{...fogView},clouds:clouds.filter(c=>c.visible).length,
      rainStreaks:rainNear.visible?rainNear.geometry.instanceCount+rainFar.geometry.instanceCount:0,
      surfaceImpacts:impactRings.visible?impactRings.geometry.instanceCount:0,bodySamples,
      bodyDrops:bodySplashes.visible?bodySplashes.geometry.instanceCount:0,snowflakes:snowfall.visible?snowfall.geometry.instanceCount:0,
      trackMeters:trackLength,trackSegments:trailCount,track:trackState(),lightningCount,reminderCount,surfaceWater,surfaceRoof,shoreSwash:shoreSwash.visible,materialCount:materialBases.size,
      geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,drawCalls:renderer.info.render.calls};},
    dispose(){
      if(disposed)return;disposed=true;
      root.traverse(o=>{if(o.isMesh||o.isLine){if(!clouds.includes(o))o.geometry?.dispose();if(o.material!==cloudMaterial)o.material?.dispose();}});
      cloudMaterial?.dispose();surfaceTexture.dispose();scene.remove(root);
    }
  };
  window.addEventListener('pagehide',()=>api.dispose(),{once:true});
  return api;
}
