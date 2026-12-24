import{T as X,N as $,L as ee,S as B,O as I,M as W,P as Z,a as oe,C as te,V as _,D as se,b as ae,c as ne,d as re,W as ie,e as le}from"./vendor-89147712.js";le.enabled=!1;const L=document.documentElement,M=()=>L.classList.remove("hero-anim-pending"),g={start:0,grow:1500,zoom:1900},y={start:800,grow:1200},ce=[[".spark-hero","#3fbf6b"],[".hand-note","#b9ecc9"],[".hand-arrow","#b9ecc9"],[".bubble-b","#3fbf6b"],[".bubble-a","#b9ecc9"],[".hero-badge","#3fbf6b"]],k=1500,H=160,D=420,ue=320,N=650,U=170,de=.55,f=o=>Math.min(1,Math.max(0,o)),x=o=>1-Math.pow(1-o,3),me=o=>1+2.70158*Math.pow(o-1,3)+1.70158*Math.pow(o-1,2),he=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fe=`
  precision highp float;
  uniform sampler2D uTex;
  uniform float uUseTex;   // 1 = photo, 0 = flat colour
  uniform vec3  uColor;
  uniform float uP;        // eased growth 0 -> 1
  uniform float uT;        // seconds, for the wobble
  uniform float uAspect;   // width / height of the quad
  uniform float uMaxR;     // radius that fully covers the quad
  uniform float uFade;     // overall alpha
  uniform float uZoom;     // photo zoom (1 = normal framing)
  uniform vec2  uScale;    // object-fit: cover scale
  uniform vec2  uOffset;   // object-fit: cover offset
  varying vec2 vUv;

  void main() {
    vec2 q = vUv - 0.5;
    q.x *= uAspect;                       // keep the drop round in pixels
    float r = length(q);
    float a = atan(q.y, q.x);

    float rad = uMaxR * uP;
    // living edge: a few sine waves, calmer as the drop grows
    float wob = (0.035 * sin(a * 3.0 + uT * 5.0)
               + 0.020 * sin(a * 5.0 - uT * 7.0)
               + 0.012 * sin(a * 8.0 + uT * 3.0)) * (1.0 - 0.85 * uP);
    float edge = rad + wob * min(1.0, rad * 6.0);
    float mask = 1.0 - smoothstep(edge - 0.006, edge + 0.006, r);

    vec3 col = uColor;
    if (uUseTex > 0.5) {
      vec2 uv = (vUv - 0.5) / uZoom + 0.5;
      col = texture2D(uTex, uv * uScale + uOffset).rgb;
    }
    // glossy rim of the drop while it is still small
    float rim = smoothstep(edge - 0.05, edge, r) * mask;
    col = mix(col, vec3(1.0), rim * 0.35 * (1.0 - uP));

    float alpha = mask * uFade;
    gl_FragColor = vec4(col * alpha, alpha);   // premultiplied
  }
`;function C({tex:o=null,color:s="#b9ecc9"}={}){return new oe({uniforms:{uTex:{value:o},uUseTex:{value:o?1:0},uColor:{value:new te(s)},uP:{value:0},uT:{value:0},uAspect:{value:1},uMaxR:{value:.75},uFade:{value:1},uZoom:{value:1},uScale:{value:new _(1,1)},uOffset:{value:new _(0,0)}},vertexShader:he,fragmentShader:fe,transparent:!0,depthTest:!1,depthWrite:!1,side:se,blending:ae,blendSrc:ne,blendDst:re})}function G(o,s){const n=new ie({alpha:!0,antialias:!1,premultipliedAlpha:!0});return n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.setClearColor(0,0),n.domElement.className=s,n.domElement.setAttribute("aria-hidden","true"),o.appendChild(n.domElement),n}function j(o,s){const n=G(o,"hero-canvas"),m=new B,w=new I(-.5,.5,.5,-.5,0,1);m.add(new W(new Z(1,1),s));const T=()=>{const r=o.clientWidth,c=o.clientHeight;n.setSize(r,c,!1);const h=r/c;return s.uniforms.uAspect.value=h,s.uniforms.uMaxR.value=Math.sqrt((h/2)**2+.25)+.06,{w:r,h:c}};return T(),{renderer:n,scene:m,camera:w,size:T,material:s}}async function pe(){if(!L.classList.contains("hero-anim-pending"))return;const o=document.querySelector(".hero-visual"),s=o&&o.querySelector(".hero-photo"),n=s&&s.querySelector("img"),m=o&&o.querySelector(".hero-shape");if(!s||!n||!m)return M();const w=document.createElement("canvas");if(!(w.getContext("webgl2")||w.getContext("webgl")))return M();const r=await new X().loadAsync(n.currentSrc||n.src);if(r.colorSpace=$,r.minFilter=ee,r.generateMipmaps=!1,!L.classList.contains("hero-anim-pending")){r.dispose();return}window.__heroAnimStarted=!0;const c=C({tex:r}),h=j(s,c),q=()=>{const{w:i,h:a}=h.size(),t=r.image.width/r.image.height,e=i/a,l=t>e?e/t:1,u=t>e?1:t/e,d=getComputedStyle(n).objectPosition.split(" ").map(Q=>parseFloat(Q)/100),J=isNaN(d[0])?.5:d[0],K=isNaN(d[1])?.5:d[1];c.uniforms.uScale.value.set(l,u),c.uniforms.uOffset.value.set((1-l)*J,(1-u)*(1-K))};q();const A=C({color:getComputedStyle(m).backgroundColor||"#b9ecc9"}),p=j(m,A),v=G(o,"hero-splash"),O=new B,b=new I(0,1,0,1,-10,10),S=ce.map(([i,a],t)=>{const e=o.querySelector(i);if(!e)return null;const l=C({color:a});l.uniforms.uMaxR.value=.5;const u=new W(new Z(1,1),l);return u.visible=!1,O.add(u),e.style.opacity="0",{el:e,mat:l,mesh:u,start:k+t*H,done:!1}}).filter(Boolean),R=()=>{const i=v.domElement.getBoundingClientRect();v.setSize(i.width,i.height,!1),b.right=i.width,b.bottom=i.height,b.updateProjectionMatrix(),S.forEach(a=>{const t=a.el.getBoundingClientRect(),e=Math.max(t.width,t.height)*1.08;a.mesh.position.set(t.left+t.width/2-i.left,t.top+t.height/2-i.top,0),a.mesh.scale.set(e,e,1)})};R();const F=()=>{q(),p.size(),R()};window.addEventListener("resize",F),s.classList.add("hero-img-hidden"),m.classList.add("hero-shape-hidden"),M();const V=performance.now();let E=!1,P=!1;const Y=k+(S.length-1)*H+U+N,z=i=>{const a=i-V,t=a/1e3;if(c.uniforms.uT.value=t,c.uniforms.uP.value=x(f((a-g.start)/g.grow)),c.uniforms.uZoom.value=1+.7*(1-x(f((a-g.start)/g.zoom))),E||h.renderer.render(h.scene,h.camera),!E&&a>=g.zoom&&(E=!0,s.classList.remove("hero-img-hidden")),A.uniforms.uT.value=t,A.uniforms.uP.value=x(f((a-y.start)/y.grow)),P||p.renderer.render(p.scene,p.camera),!P&&a>=y.start+y.grow&&(P=!0,m.classList.remove("hero-shape-hidden")),S.forEach(e=>{const l=a-e.start;e.mat.uniforms.uT.value=t,e.mat.uniforms.uP.value=x(f(l/D));const u=1-f((l-D+60)/ue);if(e.mat.uniforms.uFade.value=u*de,e.mesh.visible=l>0&&u>0,e.done)return;const d=f((l-U)/N);d<=0||(e.el.style.opacity=String(f(d*2.2)),e.el.style.scale=String(.15+.85*me(d)),d>=1&&(e.el.style.opacity="",e.el.style.scale="",e.done=!0))}),v.render(O,b),a<Y+50){requestAnimationFrame(z);return}setTimeout(()=>{window.removeEventListener("resize",F),[h,p].forEach(e=>{e.renderer.domElement.remove(),e.material.dispose(),e.renderer.dispose()}),S.forEach(e=>{e.mat.dispose(),e.mesh.geometry.dispose()}),v.domElement.remove(),v.dispose(),r.dispose()},500)};requestAnimationFrame(z)}pe().catch(()=>{document.querySelectorAll(".hero-visual [style]").forEach(o=>{o.style.opacity="",o.style.scale=""}),document.querySelectorAll(".hero-img-hidden, .hero-shape-hidden").forEach(o=>o.classList.remove("hero-img-hidden","hero-shape-hidden")),M()});
//# sourceMappingURL=hero-intro-animation-5b0a0cf7.js.map
