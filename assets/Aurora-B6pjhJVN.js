import{l as ee,r as H,c as te,w as oe,d as ae,D as ne,x as re,p as ie,z as le,M as se,H as ce}from"./vue-CWwxOfKD.js";const T=5,Y=3,ue=2.4,fe=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,me=ee({__name:"Aurora",props:{colorStops:{default:()=>["#42b883","#7cff67","#42b883"]},amplitude:{default:1},blend:{default:.5},speed:{default:1},time:{default:void 0},height:{default:.45},scale:{default:1},glow:{default:.6},brightness:{default:1},layers:{default:1},direction:{default:"top"},mouseInteraction:{type:Boolean,default:!0},intro:{type:Boolean,default:!0},opacity:{default:1},lightMode:{type:Boolean,default:!1},paused:{type:Boolean,default:!1},dpr:{default:void 0},className:{default:""},style:{default:void 0}},setup(q){const W=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${T}];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform float uBrightness;
uniform int uLayers;
uniform float uFlip;
uniform vec3 uPointer;
uniform float uReveal;
uniform float uOpacity;
uniform float uLightMode;
out vec4 outColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  lch.x = mix(lch.x, min(lch.x, 0.7), uLightMode);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float y = 1.0 - frag.y / uResolution.y;
  y = mix(y, 1.0 - y, uFlip);
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < ${Y}; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);
    hem = mix(-0.25, hem, uReveal);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float fade = smootherstep(0.0, 0.7, uReveal) * uOpacity;
  float strength = clamp(uBrightness, 0.0, 2.0);
  glow *= fade * min(strength, 1.0);
  cover *= fade * min(strength, 1.0);
  glow = 1.0 - pow(1.0 - glow, vec3(max(strength, 1.0)));
  float dither = (hash(frag) - 0.5) / 255.0;

  if (uLightMode > 0.5) {
    vec3 tint = cover > 0.0001 ? glow / cover : vec3(0.0);
    cover *= smootherstep(0.0, 0.25, cover);
    float alpha = cover * 0.7;
    outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
    return;
  }
  outColor = vec4(glow + dither, clamp(cover + dither, 0.0, 1.0));
}`,w=(t,r,e)=>Math.min(e,Math.max(r,t)),$=t=>{const[r,e,a]=t.map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)),n=Math.cbrt(.4122214708*r+.5363325363*e+.0514459929*a),d=Math.cbrt(.2119034982*r+.6806995451*e+.1073969566*a),m=Math.cbrt(.0883024619*r+.2817188376*e+.6299787005*a),f=[.2104542553*n+.793617785*d-.0040720468*m,1.9779984951*n-2.428592205*d+.4505937099*m,.0259040371*n+.7827717662*d-.808675766*m];return[f[0],Math.hypot(f[1],f[2]),Math.atan2(f[2],f[1])]},j=t=>{const r=t.findIndex(n=>n[1]>.02);let a=r===-1?0:t[r][2];return t.map(n=>{let d=n[1]>.02?n[2]:a;for(;d-a>Math.PI;)d-=Math.PI*2;for(;d-a<-Math.PI;)d+=Math.PI*2;return a=d,[n[0],n[1],d]})},_=(t,r,e)=>{const a=t.createShader(r);return a?(t.shaderSource(a,e),t.compileShader(a),t.getShaderParameter(a,t.COMPILE_STATUS)?a:(t.deleteShader(a),null)):null},K=t=>{const r=_(t,t.VERTEX_SHADER,fe),e=_(t,t.FRAGMENT_SHADER,W),a=t.createProgram();if(!r||!e||!a)return null;if(t.attachShader(a,r),t.attachShader(a,e),t.bindAttribLocation(a,0,"aPosition"),t.linkProgram(a),t.deleteShader(r),t.deleteShader(e),!t.getProgramParameter(a,t.LINK_STATUS))return t.deleteProgram(a),null;const n={},d=t.getProgramParameter(a,t.ACTIVE_UNIFORMS);for(let m=0;m<d;m++){const f=t.getActiveUniform(a,m);f&&(n[f.name.replace("[0]","")]=t.getUniformLocation(a,f.name))}return{program:a,uniforms:n}},s=q,z=H(null),I=H(null);let b=null,M=null;const p=te(()=>{const t=(Array.isArray(s.colorStops)?s.colorStops:[]).filter(Boolean).map(String).slice(0,T);return{stops:t.length>=2?t:t.length===1?[t[0],t[0]]:["#42b883","#7cff67"],amplitude:Math.max(0,s.amplitude),blend:w(s.blend,0,1),speed:s.speed,time:s.time,height:w(s.height,0,1),scale:Math.max(.1,s.scale),glow:Math.max(0,s.glow),brightness:Math.max(0,s.brightness),layers:w(Math.round(s.layers),1,Y),flip:s.direction==="bottom"?1:0,mouseInteraction:s.mouseInteraction,intro:s.intro,opacity:w(s.opacity,0,1),lightMode:s.lightMode,paused:s.paused,dpr:s.dpr}});return oe(p,()=>{b==null||b()}),ae(()=>{var G;const t=z.value,r=I.value,e=r==null?void 0:r.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t||!r||!e)return;const a=K(e);if(!a)return;const n=a.uniforms,d=e.createBuffer(),m=e.createVertexArray();e.bindVertexArray(m),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const f=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),v=((G=window.matchMedia)==null?void 0:G.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,k=new Map,J=o=>{const i=k.get(o);if(i)return i;let u=[1,1,1];if(f){f.clearRect(0,0,1,1),f.fillStyle="#ffffff",f.fillStyle=o,f.fillRect(0,0,1,1);const[h,A,C]=f.getImageData(0,0,1,1).data;u=[h/255,A/255,C/255]}return k.set(o,u),u},F=new Float32Array(T*3),x={width:1,height:1},c={x:0,y:0,inside:!1},l={clock:0,px:0,py:.5,reach:0,reveal:p.value.intro&&!v?0:1};let y=0,g=0,R=!0;const E=()=>{const o=p.value;j(o.stops.map(u=>$(J(u)))).forEach((u,h)=>F.set(u,h*3));const i=l.reveal;e.viewport(0,0,r.width,r.height),e.useProgram(a.program),e.bindVertexArray(m),e.uniform2f(n.uResolution,r.width,r.height),e.uniform1f(n.uTime,o.time!==void 0?o.time*o.speed*.1:l.clock),e.uniform3fv(n.uStops,F),e.uniform1i(n.uStopCount,o.stops.length),e.uniform1f(n.uAmplitude,o.amplitude),e.uniform1f(n.uBlend,o.blend),e.uniform1f(n.uHeight,o.height),e.uniform1f(n.uScale,o.scale),e.uniform1f(n.uGlow,o.glow),e.uniform1f(n.uBrightness,o.brightness),e.uniform1i(n.uLayers,o.layers),e.uniform1f(n.uFlip,o.flip),e.uniform3f(n.uPointer,l.px,l.py,l.reach),e.uniform1f(n.uReveal,1-Math.pow(1-i,3)),e.uniform1f(n.uOpacity,o.opacity),e.uniform1f(n.uLightMode,o.lightMode?1:0),e.drawArrays(e.TRIANGLES,0,3)},O=o=>{if(y=0,!R||document.hidden)return;const i=p.value,u=g?w((o-g)/1e3,5e-4,.05):1/60;if(g=o,i.paused){l.reveal=1,E(),g=0;return}const h=v?0:1;l.clock+=u*i.speed*h;const A=i.mouseInteraction&&c.inside&&!v,C=1-Math.exp(-u/.6);if(A){const Q=(c.x-x.width/2)/x.height,Z=i.flip?1-c.y/x.height:c.y/x.height;l.px+=(Q-l.px)*C,l.py+=(Z-l.py)*C}l.reach+=((A?1:0)-l.reach)*(1-Math.exp(-u/(A?.9:1.4))),!i.intro||v?l.reveal=1:l.reveal<1&&(l.reveal=Math.min(1,l.reveal+u/ue)),E(),y=requestAnimationFrame(O)},S=()=>{!y&&R&&!document.hidden&&(y=requestAnimationFrame(O))},B=()=>{const o=p.value,i=Math.max(1,t.clientWidth),u=Math.max(1,t.clientHeight),h=Math.min(o.dpr||window.devicePixelRatio||1,2);x.width=i,x.height=u,r.width=Math.max(1,Math.round(i*h)),r.height=Math.max(1,Math.round(u*h)),E(),S()},L=o=>{const i=t.getBoundingClientRect();c.x=o.clientX-i.left,c.y=o.clientY-i.top;const u=c.inside;if(c.inside=c.x>=0&&c.y>=0&&c.x<=i.width&&c.y<=i.height,c.inside&&!u){const h=p.value;l.px=(c.x-i.width/2)/Math.max(1,i.height),l.py=h.flip?1-c.y/Math.max(1,i.height):c.y/Math.max(1,i.height)}p.value.paused||S()},P=o=>{o.pointerType!=="mouse"&&(c.inside=!1)},X=()=>{c.inside=!1},N=()=>{g=0,S()},V=new ResizeObserver(B);V.observe(t);const U=new IntersectionObserver(o=>{R=o.some(i=>i.isIntersecting),R&&(g=0,S())});U.observe(t),window.addEventListener("pointermove",L,{passive:!0}),window.addEventListener("pointerdown",L,{passive:!0}),window.addEventListener("pointerup",P,{passive:!0}),window.addEventListener("pointercancel",P,{passive:!0}),document.documentElement.addEventListener("pointerleave",X),document.addEventListener("visibilitychange",N),B();let D=p.value.dpr;b=()=>{const o=p.value;if(o.dpr!==D){D=o.dpr,B();return}y||E(),S()},M=()=>{var o;cancelAnimationFrame(y),b=null,V.disconnect(),U.disconnect(),window.removeEventListener("pointermove",L),window.removeEventListener("pointerdown",L),window.removeEventListener("pointerup",P),window.removeEventListener("pointercancel",P),document.documentElement.removeEventListener("pointerleave",X),document.removeEventListener("visibilitychange",N),e.deleteProgram(a.program),e.deleteBuffer(d),e.deleteVertexArray(m),r.isConnected||(o=e.getExtension("WEBGL_lose_context"))==null||o.loseContext()}}),ne(()=>{M==null||M(),M=null}),(t,r)=>(ie(),re("div",{ref_key:"containerRef",ref:z,class:ce(["aurora-container",t.className].filter(Boolean).join(" ")),style:se(t.style)},[le("canvas",{ref_key:"canvasRef",ref:I,class:"aurora-canvas","aria-hidden":"true"},null,512)],6))}});export{me as default};
