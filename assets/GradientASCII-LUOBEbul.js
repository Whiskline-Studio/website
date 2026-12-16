import{l as ze,r as ge,c as Be,d as qe,D as He,w as Ve,x as We,p as $e,z as Ke,M as Ye,H as je}from"./vue-CWwxOfKD.js";const be=8,Q=4,Z=24,we=1.2,_e=.7,Se=.015,Je=2.4,B=60,P=100,Qe=16,Ze=.78,et=" =+xX0S8#@",tt='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',ot=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Fe=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,at=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,nt=ze({__name:"GradientASCII",props:{colors:{default:()=>["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"]},shape:{default:"horizon"},characters:{default:" =+xX0S8#@"},cellSize:{default:18},density:{default:.8},glyphOpacity:{default:.85},glow:{default:.2},depthOfField:{default:0},flicker:{default:.2},softness:{default:.5},scale:{default:1},flow:{default:.5},speed:{default:1},gradientOpacity:{default:.9},grain:{default:.08},variation:{default:0},mouseInteraction:{type:Boolean,default:!0},scrambleRadius:{default:.1},clickEffect:{default:"wave"},intro:{type:Boolean,default:!0},lightMode:{type:Boolean,default:!1},fontFamily:{default:'"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'},dpr:{default:void 0},className:{default:""},style:{default:void 0}},setup(Me){const Ce=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],Le={horizon:0,pinch:1,rise:2,eclipse:3},Ue={none:0,wave:1,burst:2},De=`#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${Fe}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal;
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`,ee=`
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
${Fe}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  if (uLight < 0.5) {
    vec3 light = field.rgb * 0.55 + vec3(0.03) * field.a;
    return vec4(light * alpha, 0.6 * field.a * alpha);
  }
  vec3 ink = visible * 0.8;
  return vec4(ink * alpha, alpha);
}
`,Ie=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${ee}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,Oe=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${ee}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`,v=(t,i,e)=>Math.min(e,Math.max(i,t)),q=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,Ge=([t,i,e])=>{const n=q(t),u=q(i),f=q(e),x=Math.cbrt(.4122214708*n+.5363325363*u+.0514459929*f),d=Math.cbrt(.2119034982*n+.6806995451*u+.1073969566*f),m=Math.cbrt(.0883024619*n+.2817188376*u+.6299787005*f);return[.2104542553*x+.793617785*d-.0040720468*m,1.9779984951*x-2.428592205*d+.4505937099*m,.0259040371*x+.7827717662*d-.808675766*m]},te=(t,i,e)=>{const n=t.createShader(i);return n?(t.shaderSource(n,e),t.compileShader(n),n):null},k=(t,i)=>{const e=te(t,t.VERTEX_SHADER,ot),n=te(t,t.FRAGMENT_SHADER,i),u=t.createProgram();return!e||!n||!u?null:(t.attachShader(u,e),t.attachShader(u,n),t.linkProgram(u),t.deleteShader(e),t.deleteShader(n),{program:u,uniforms:{}})},oe=(t,i)=>{if(!t.getProgramParameter(i.program,t.LINK_STATUS))return!1;const e=t.getProgramParameter(i.program,t.ACTIVE_UNIFORMS);for(let n=0;n<e;n++){const u=t.getActiveUniform(i.program,n);if(!u)continue;const f=u.name.replace(/\[0\]$/,"");i.uniforms[f]=t.getUniformLocation(i.program,f)}return!0},H=(t,i)=>({textures:Array.from({length:i},()=>{const n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n}),framebuffer:t.createFramebuffer(),width:0,height:0}),V=(t,i,e,n)=>{i.width===e&&i.height===n||(i.width=e,i.height=n,t.bindFramebuffer(t.FRAMEBUFFER,i.framebuffer),i.textures.forEach((u,f)=>{t.bindTexture(t.TEXTURE_2D,u),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,n,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+f,t.TEXTURE_2D,u,0)}),t.bindFramebuffer(t.FRAMEBUFFER,null))},ae=(t,i,e)=>{const n=[...new Set([...i].filter(T=>T!==`
`&&T!=="\r"))];n.length||n.push(" ");const u=`300 ${Math.round(P*Ze)}px ${e}`,f=Math.min(Qe,n.length),x=Math.ceil(n.length/f),d=document.createElement("canvas");d.width=B*f,d.height=P*x;const m=d.getContext("2d");m&&(m.font=u,m.textAlign="center",m.textBaseline="middle",m.fillStyle="#fff",n.forEach((T,h)=>{const F=h%f,w=Math.floor(h/f);m.fillText(T,F*B+B/2,w*P+P/2+3)}));const I=t.createTexture();return t.bindTexture(t.TEXTURE_2D,I),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,d),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),{texture:I,count:n.length,grid:[f,x]}},s=Me,re=ge(null),ie=ge(null);let U=null,D=null;const R=Be(()=>{const t=(Array.isArray(s.colors)&&s.colors.length?s.colors:Ce).slice(0,be);return{colors:t.length>1?t:[t[0],t[0]],shape:Le[s.shape]??0,characters:s.characters||et,cellSize:v(s.cellSize,6,64),density:v(s.density,0,1),glyphOpacity:v(s.glyphOpacity,0,1),glow:v(s.glow,0,2),depthOfField:v(s.depthOfField,0,1),flicker:v(s.flicker,0,1),softness:v(s.softness,0,1),scale:v(s.scale,.4,2.5),flow:v(s.flow,0,2),speed:Math.max(0,s.speed),gradientOpacity:v(s.gradientOpacity,0,1),grain:v(s.grain,0,.4),variation:Math.max(0,s.variation),mouseInteraction:s.mouseInteraction,scrambleRadius:v(s.scrambleRadius,.02,.4),clickEffect:Ue[s.clickEffect]??1,intro:s.intro,lightMode:s.lightMode,fontFamily:s.fontFamily||tt,dpr:s.dpr}});return qe(()=>{var Ae;const t=re.value,i=ie.value,e=i==null?void 0:i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t||!i||!e)return;const n=e.getExtension("KHR_parallel_shader_compile"),u=k(e,De),f=k(e,Ie),x=k(e,at),d=k(e,Oe);if(!u||!f||!x||!d)return;const m=[u,f,x,d];if(!n&&!m.every(a=>oe(e,a))){m.forEach(a=>e.deleteProgram(a.program));return}const I=e.createVertexArray(),T=H(e,2),h=H(e,1),F=H(e,1),w=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ne=new Map,Pe=a=>{const r=String(a),o=ne.get(r);if(o)return o;let c=[0,0,0];if(w){w.clearRect(0,0,1,1),w.fillStyle="#000000",w.fillStyle=r,w.fillRect(0,0,1,1);const[l,b,_]=w.getImageData(0,0,1,1).data;c=[l/255,b/255,_/255]}return ne.set(r,c),c},S=((Ae=window.matchMedia)==null?void 0:Ae.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,A={width:1,height:1,ratio:1},ce=new Float32Array(be*3),W=new Float32Array(Q*4),g=[],$=new Float32Array(Z*4),y=[],E={x:0,y:0,inside:!1};let p=null,K="",le="",se=0,ue=0,O=R.value.intro&&!S?0:1,X=0,Y=0,M=0,C=0,N=!0,G=!1,z=!n;const fe=()=>!n||m.every(a=>e.getProgramParameter(a.program,n.COMPLETION_STATUS_KHR)),me=()=>{if(!e.isContextLost()){if(!z&&!fe()){requestAnimationFrame(me);return}m.forEach(a=>e.deleteProgram(a.program))}},ke=()=>{var o,c;const a=R.value,r=`${a.fontFamily}|${a.characters}`;r===K&&p||(K=r,p&&e.deleteTexture(p.texture),p=ae(e,a.characters,a.fontFamily),(c=(o=document.fonts)==null?void 0:o.load)==null||c.call(o,`300 64px ${a.fontFamily}`,a.characters).then(()=>{G||K!==r||(p&&e.deleteTexture(p.texture),p=ae(e,a.characters,a.fontFamily),j())},()=>{}))},Xe=()=>{const a=R.value,r=a.colors.join(",");r!==le&&(le=r,a.colors.forEach((o,c)=>ce.set(Ge(Pe(o)),c*3)))},de=(a,r,o)=>{if(!p)return;const c=R.value,l=a.uniforms,b=c.cellSize*A.ratio,_=b*(B/P);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,T.textures[0]),e.uniform1i(l.uField,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,T.textures[1]),e.uniform1i(l.uAux,1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,p.texture),e.uniform1i(l.uAtlas,2),e.uniform2f(l.uResolution,r,o),e.uniform2f(l.uCell,_,b),e.uniform2f(l.uOffset,(r-Math.ceil(r/_)*_)/2,(o-Math.ceil(o/b)*b)/2),e.uniform2f(l.uAtlasGrid,p.grid[0],p.grid[1]),e.uniform1f(l.uCount,p.count),e.uniform1f(l.uDensity,c.density),e.uniform1f(l.uOpacity,c.glyphOpacity),e.uniform1f(l.uFlicker,S?0:c.flicker),e.uniform1f(l.uDepth,c.depthOfField),e.uniform1f(l.uGlyphTime,ue),e.uniform1f(l.uSeedValue,c.variation),e.uniform1f(l.uLight,c.lightMode?1:0)},j=()=>{if(!z)return;const a=R.value,r=A.width/A.height;ke(),Xe(),e.bindVertexArray(I),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,T.framebuffer),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.viewport(0,0,T.width,T.height),e.useProgram(u.program);const o=u.uniforms;e.uniform1f(o.uAspect,r),e.uniform1f(o.uTime,se),e.uniform1i(o.uShape,a.shape),e.uniform3fv(o.uRamp,ce),e.uniform1i(o.uCount,a.colors.length),e.uniform1f(o.uScale,a.scale),e.uniform1f(o.uSoftness,a.softness),e.uniform1f(o.uFlow,a.flow),e.uniform2f(o.uSeed,a.variation*3.17,a.variation*1.91),e.uniform4fv(o.uTrail,$),e.uniform1f(o.uRadius,a.scrambleRadius),e.uniform4fv(o.uClicks,W),e.uniform1i(o.uClickEffect,a.clickEffect),e.uniform1f(o.uIntro,O),e.uniform1f(o.uFrame,X),e.drawArrays(e.TRIANGLES,0,3);const c=a.glow>.001;c&&(e.bindFramebuffer(e.FRAMEBUFFER,h.framebuffer),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.viewport(0,0,h.width,h.height),e.useProgram(f.program),de(f,i.width,i.height),e.uniform1f(f.uniforms.uDownscale,i.width/h.width),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(x.program),e.activeTexture(e.TEXTURE0),e.uniform1i(x.uniforms.uSource,0),e.bindFramebuffer(e.FRAMEBUFFER,F.framebuffer),e.bindTexture(e.TEXTURE_2D,h.textures[0]),e.uniform2f(x.uniforms.uStep,1/h.width,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,h.framebuffer),e.bindTexture(e.TEXTURE_2D,F.textures[0]),e.uniform2f(x.uniforms.uStep,0,1/h.height),e.drawArrays(e.TRIANGLES,0,3)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,i.width,i.height),e.useProgram(d.program),de(d,i.width,i.height);const l=d.uniforms;e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,h.textures[0]),e.uniform1i(l.uHalo,3),e.uniform1f(l.uGlow,c?a.glow:0),e.uniform1f(l.uGradient,a.gradientOpacity),e.uniform1f(l.uGrain,a.grain),e.uniform1f(l.uFrame,X),e.drawArrays(e.TRIANGLES,0,3)},he=()=>{const a=R.value;A.width=Math.max(1,t.clientWidth),A.height=Math.max(1,t.clientHeight),A.ratio=Math.min(a.dpr||window.devicePixelRatio||1,2),i.width=Math.max(1,Math.round(A.width*A.ratio)),i.height=Math.max(1,Math.round(A.height*A.ratio)),V(e,T,Math.max(1,Math.round(i.width/2)),Math.max(1,Math.round(i.height/2)));const r=Math.max(1,Math.round(i.width/4)),o=Math.max(1,Math.round(i.height/4));V(e,h,r,o),V(e,F,r,o),j(),L()},Ne=a=>{for(y.forEach(r=>{r.age+=a});y.length&&y[y.length-1].age>_e;)y.pop();for(let r=0;r<Z;r++){const o=y[r];if(!o){$[r*4+2]=0;continue}const c=1-o.age/_e;$.set([o.x,o.y,c*c,0],r*4)}for(g.forEach(r=>{r.age+=a});g.length&&g[g.length-1].age>we;)g.pop();for(let r=0;r<Q;r++){const o=g[r];if(!o){W[r*4+3]=0;continue}const c=o.age/we,l=Math.min(1,o.age/.08)*(1-c)*(1-c);W.set([o.x,o.y,o.age,l],r*4)}},J=a=>{if(M=0,G||!N||document.hidden)return;if(!z){if(!e.isContextLost()&&!fe()){M=requestAnimationFrame(J);return}if(!m.every(l=>oe(e,l))){Re();return}z=!0}const r=R.value,o=C?v((a-C)/1e3,.001,.05):1/60;C=a,S||(se+=o*r.speed*.5,ue+=o*Math.max(r.speed,.15)),O<1&&(O=Math.min(1,O+o/Je)),Y+=o,!S&&Y>1/24&&(Y=0,X=(X+1)%97),Ne(o),j(),!S||O<1||g.length>0||y.length>0?M=requestAnimationFrame(J):C=0};function L(){!M&&!G&&N&&!document.hidden&&(M=requestAnimationFrame(J))}const pe=a=>{const r=t.getBoundingClientRect(),o=(a.clientX-r.left)/Math.max(1,r.width),c=1-(a.clientY-r.top)/Math.max(1,r.height),l=r.width/Math.max(1,r.height);E.inside=o>=0&&o<=1&&c>=0&&c<=1,E.x=(o-.5)*l,E.y=c-.5},ve=a=>{pe(a);const r=R.value;if(!E.inside||!r.mouseInteraction||S)return;const o=y[0],c=o?Math.hypot(E.x-o.x,E.y-o.y):1/0;if(!(c<Se)){if(o&&o.age<.1){const l=Math.min(6,Math.floor(c/(Se*2)));for(let b=1;b<=l;b++){const _=b/(l+1);y.unshift({x:o.x+(E.x-o.x)*_,y:o.y+(E.y-o.y)*_,age:0})}}y.unshift({x:E.x,y:E.y,age:0}),y.length=Math.min(y.length,Z),L()}},xe=a=>{pe(a);const r=R.value;!E.inside||!r.clickEffect||S||(g.unshift({x:E.x,y:E.y,age:0}),g.length>Q&&g.pop(),L())},Ee=()=>{C=0,L()},Te=new ResizeObserver(he);Te.observe(t);const ye=new IntersectionObserver(a=>{N=a.some(r=>r.isIntersecting),N&&(C=0,L())});ye.observe(t),window.addEventListener("pointermove",ve,{passive:!0}),window.addEventListener("pointerdown",xe,{passive:!0}),document.addEventListener("visibilitychange",Ee),he(),U=L;const Re=()=>{var a;G||(G=!0,cancelAnimationFrame(M),U=null,Te.disconnect(),ye.disconnect(),window.removeEventListener("pointermove",ve),window.removeEventListener("pointerdown",xe),document.removeEventListener("visibilitychange",Ee),[T,h,F].forEach(r=>{r.textures.forEach(o=>e.deleteTexture(o)),e.deleteFramebuffer(r.framebuffer)}),p&&e.deleteTexture(p.texture),e.deleteVertexArray(I),i.isConnected?me():(m.forEach(r=>e.deleteProgram(r.program)),(a=e.getExtension("WEBGL_lose_context"))==null||a.loseContext()))};D=Re}),He(()=>{D==null||D(),D=null}),Ve(R,()=>{U==null||U()}),(t,i)=>($e(),We("div",{ref_key:"containerRef",ref:re,class:je(["gradient-ascii-container",t.className]),style:Ye(t.style)},[Ke("canvas",{ref_key:"canvasRef",ref:ie,class:"gradient-ascii-canvas","aria-hidden":"true"},null,512)],6))}});export{nt as default};
