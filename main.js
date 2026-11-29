/* ==========================================================================
   Raghav Jangid — portfolio
   Everything you would normally edit is in CONTENT below.
   ========================================================================== */
(() => {
  'use strict';

  const gh = (repo) => `https://github.com/raghavjangid72309-svg/${repo}`;

  const CONTENT = {
    // The two lines of the big hero title. It switches between these.
    roles: [
      ['AI/ML', 'Developer'],
      ['Full-stack', 'Builder'],
    ],

    // Add a photo of yourself (portrait, roughly 4:5) as assets/portrait.jpg
    // and change this to 'assets/portrait.jpg'. Until then a monogram is used.
    portrait: '',

    // Selected work: the pinned, scroll-driven section. Keep it to about 5.
    // image: a file in assets/work, or 'gen:pricepilot' / 'gen:playground' for the drawn covers.
    work: [
      {
        name: 'ShareGrid',
        tech: 'Next.js · TypeScript · Supabase',
        status: 'Live', live: true,
        line: 'A campus workspace for sharing equipment. Students browse electronics, lab gear and tools, then <b>book what they need</b>.',
        image: 'assets/work/sharegrid.jpg',
        href: 'https://sharegrid-9tiw.vercel.app', cta: 'Visit live site',
      },
      {
        name: 'BrandSentinel AI',
        tech: 'Next.js · TypeScript · AI',
        status: 'Live', live: true,
        line: 'Reviews marketing copy and ad creatives against a brand’s guidelines and flags risky claims <b>before anything goes live</b>.',
        image: 'assets/work/brandsentinel.jpg',
        href: 'https://brand-sentinel-ai.vercel.app', cta: 'Visit live site',
      },
      {
        name: 'Nexus',
        tech: 'Next.js · TypeScript',
        status: 'Live', live: true,
        line: 'A personal productivity workspace with a daily task list, progress tracking and a <b>25-minute focus timer</b>.',
        image: 'assets/work/nexus.jpg',
        href: 'https://nexus-dashboard-chi-five.vercel.app', cta: 'Visit live site',
      },
      {
        name: 'PricePilot AI',
        tech: 'Next.js · TypeScript · AI',
        status: 'Code on GitHub',
        line: 'Helps you negotiate second-hand prices. It compares current listings, builds a fair range and writes <b>an opening offer ready to send</b>.',
        image: 'gen:pricepilot',
        href: gh('pricepilot-ai'), cta: 'View the code',
      },
      {
        name: 'Playground',
        tech: 'Hackathons & experiments',
        status: '6 more builds',
        line: 'TrustLens, LastBite AI, ScamShield AI, CultureKit, LearnLoop AI and PlayNova: <b>hackathon builds and side projects</b>.',
        image: 'gen:playground',
        href: '#playground', cta: 'See all builds',
      },
    ],

    // The "More builds" list. Add href to link a row.
    more: [
      { name: 'TrustLens', tech: 'Next.js · TypeScript', sum: 'An evidence-first research tool. Enter a claim and it sorts live web results into supporting, contradicting and unclear evidence.', href: gh('trustlens'), hue: '#7c5cff' },
      { name: 'LastBite AI', tech: 'Next.js · Firebase · AI', sum: 'A food surplus marketplace that connects restaurants with customers to cut food waste.', hue: '#f59e0b' },
      { name: 'ScamShield AI', tech: 'Next.js · AI', sum: 'Spots suspicious conversations, pressure tactics and payment requests that look like scams.', hue: '#ef4444' },
      { name: 'CultureKit', tech: 'Next.js · AI · Qloo', sum: 'Plans events around your interests, budget and preferences.', hue: '#ec4899' },
      { name: 'LearnLoop AI', tech: 'Next.js · AI', sum: 'An adaptive learning platform that explains things at each student’s level.', hue: '#22d3ee' },
      { name: 'PlayNova', tech: 'Next.js · Firebase', sum: 'A gaming platform for finding and joining competitive tournaments.', hue: '#22c55e' },
    ],

    skills: ['AI / ML', 'Python', 'Full-stack', 'Next.js', 'TypeScript', 'Supabase', 'Hackathons'],
  };

  /* ------------------------------------------------------------------------
     Basics
     ------------------------------------------------------------------------ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease3 = (t) => 1 - Math.pow(1 - t, 3);
  const pad2 = (n) => String(n).padStart(2, '0');
  const root = document.documentElement;
  const isTouch = matchMedia('(hover: none)').matches;
  const desktopMQ = matchMedia('(min-width: 821px)');
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  const state = {
    motion: !root.classList.contains('still'),
    dark: root.dataset.theme === 'dark',
    vh: innerHeight, vw: innerWidth,
    scrollVel: 0, lastY: scrollY,
  };
  const isExternal = (href) => /^https?:/.test(href);
  const linkAttrs = (href) => isExternal(href) ? ' target="_blank" rel="noopener"' : '';

  /* ------------------------------------------------------------------------
     Smooth scroll (Lenis) — desktop only, off when motion is off
     ------------------------------------------------------------------------ */
  let lenis = null;
  function startLenis() {
    if (lenis || !window.Lenis || isTouch || !state.motion) return;
    lenis = new window.Lenis({ lerp: 0.095 });
  }
  function stopLenis() { if (lenis) { lenis.destroy(); lenis = null; } }
  function scrollToY(y) {
    if (lenis) lenis.scrollTo(y, { duration: 1.5 });
    else window.scrollTo({ top: y, behavior: state.motion ? 'smooth' : 'auto' });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id.length > 1 && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    scrollToY(el.getBoundingClientRect().top + scrollY);
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });

  /* ------------------------------------------------------------------------
     Hero title: letters that switch between the two role lines
     ------------------------------------------------------------------------ */
  const roleEl = $('#role');
  roleEl.innerHTML = CONTENT.roles.map((lines, k) =>
    `<span class="role-layer${k === 0 ? ' on' : ''}">` +
    lines.map((l) => `<span class="ln">${[...l].map((c, i) => `<span class="rl" style="--i:${i}">${c}</span>`).join('')}</span>`).join('') +
    '</span>').join('');
  const roleLayers = $$('.role-layer', roleEl);
  if (state.motion) {
    roleEl.classList.add('intro-in');
    setTimeout(() => roleEl.classList.remove('intro-in'), 2600);
  }
  let roleIdx = 0;
  setInterval(() => {
    if (!state.motion || scrollY > state.vh || document.hidden || roleLayers.length < 2) return;
    roleLayers[roleIdx].classList.remove('on');
    roleIdx = (roleIdx + 1) % roleLayers.length;
    roleLayers[roleIdx].classList.add('on');
  }, 4600);

  /* ------------------------------------------------------------------------
     Intro statement: words light up with scroll
     ------------------------------------------------------------------------ */
  const introSec = $('#intro');
  const statement = $('#statement');
  statement.innerHTML = statement.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', statement);
  const introBar = $('#introBar');
  let lastLit = -1;
  function updateIntro() {
    const r = introSec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > state.vh) return;
    const p = clamp(-r.top / (r.height - state.vh));
    introBar.style.setProperty('--p', p.toFixed(3));
    const lit = p * (words.length + 3) - 1;
    if (Math.abs(lit - lastLit) < 0.01) return;
    lastLit = lit;
    words.forEach((w, i) => { w.style.opacity = (0.14 + 0.86 * clamp(lit - i)).toFixed(3); });
  }

  /* ------------------------------------------------------------------------
     WebGL helpers
     ------------------------------------------------------------------------ */
  function makeProgram(gl, vs, fs) {
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aPos');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name);
    }
    return { p, u };
  }
  function quad(gl) {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);
  }
  function texFrom(gl, src) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  const NOISE = `
    float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
    float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+17.1; a*=.5; } return v; }
  `;

  /* ------------------------------------------------------------------------
     Ink fluid (stable fluids on WebGL2). Used by the hero and the footer.
     Light theme renders ink on paper; dark theme renders champagne sparkle.
     ------------------------------------------------------------------------ */
  const FL_VS = `#version 300 es
    precision highp float;
    in vec2 aPos;
    uniform vec2 texelSize;
    out vec2 vUv; out vec2 vL; out vec2 vR; out vec2 vT; out vec2 vB;
    void main(){
      vUv=aPos*.5+.5;
      vL=vUv-vec2(texelSize.x,0.); vR=vUv+vec2(texelSize.x,0.);
      vT=vUv+vec2(0.,texelSize.y); vB=vUv-vec2(0.,texelSize.y);
      gl_Position=vec4(aPos,0.,1.);
    }`;
  const FL_HEAD = `#version 300 es
    precision highp float; precision highp sampler2D;
    in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
    out vec4 o;
  `;
  const FL_FS = {
    splat: `uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
      void main(){ vec2 p=vUv-point; p.x*=aspect; vec3 s=exp(-dot(p,p)/radius)*color; o=vec4(texture(uTarget,vUv).xyz+s,1.); }`,
    advect: `uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texelSize; uniform float dt; uniform float dissipation;
      void main(){ vec2 c=vUv-dt*texture(uVelocity,vUv).xy*texelSize; o=texture(uSource,c)/(1.+dissipation*dt); }`,
    divergence: `uniform sampler2D uVelocity;
      void main(){ float L=texture(uVelocity,vL).x, R=texture(uVelocity,vR).x, T=texture(uVelocity,vT).y, B=texture(uVelocity,vB).y;
        vec2 C=texture(uVelocity,vUv).xy; if(vL.x<0.)L=-C.x; if(vR.x>1.)R=-C.x; if(vT.y>1.)T=-C.y; if(vB.y<0.)B=-C.y;
        o=vec4(.5*(R-L+T-B),0.,0.,1.); }`,
    curl: `uniform sampler2D uVelocity;
      void main(){ float L=texture(uVelocity,vL).y, R=texture(uVelocity,vR).y, T=texture(uVelocity,vT).x, B=texture(uVelocity,vB).x;
        o=vec4(.5*(R-L-T+B),0.,0.,1.); }`,
    vorticity: `uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
      void main(){ float L=texture(uCurl,vL).x, R=texture(uCurl,vR).x, T=texture(uCurl,vT).x, B=texture(uCurl,vB).x, C=texture(uCurl,vUv).x;
        vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L)); f/=length(f)+.0001; f*=curl*C; f.y*=-1.;
        vec2 v=texture(uVelocity,vUv).xy+f*dt; o=vec4(clamp(v,-1000.,1000.),0.,1.); }`,
    pressure: `uniform sampler2D uPressure; uniform sampler2D uDivergence;
      void main(){ float L=texture(uPressure,vL).x, R=texture(uPressure,vR).x, T=texture(uPressure,vT).x, B=texture(uPressure,vB).x;
        o=vec4((L+R+B+T-texture(uDivergence,vUv).x)*.25,0.,0.,1.); }`,
    gradient: `uniform sampler2D uPressure; uniform sampler2D uVelocity;
      void main(){ float L=texture(uPressure,vL).x, R=texture(uPressure,vR).x, T=texture(uPressure,vT).x, B=texture(uPressure,vB).x;
        o=vec4(texture(uVelocity,vUv).xy-vec2(R-L,T-B),0.,1.); }`,
    clear: `uniform sampler2D uTexture; uniform float value; void main(){ o=value*texture(uTexture,vUv); }`,
    bands: `uniform float seed;
      float g(float y,float c,float w){ float d=(y-c)/w; return exp(-d*d); }
      void main(){
        float x=vUv.x, y=vUv.y+sin(x*7.5+seed)*.004+sin(x*17.+seed*2.)*.002;
        float d=1.35*g(y,.575,.058)+1.4*g(y,.385,.07)+1.0*g(y,.262,.022)+.25*g(y,.48,.012);
        o=vec4(vec3(d),1.); }`,
    display: `uniform sampler2D uDye; uniform vec2 dyeTexel; uniform float dark; uniform float time; uniform float spark;
      float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      void main(){
        float d=max(texture(uDye,vUv).r,0.);
        float l=texture(uDye,vUv-vec2(dyeTexel.x*2.,0.)).r, r=texture(uDye,vUv+vec2(dyeTexel.x*2.,0.)).r;
        float t=texture(uDye,vUv+vec2(0.,dyeTexel.y*2.)).r, b=texture(uDye,vUv-vec2(0.,dyeTexel.y*2.)).r;
        float a=1.-exp(-d*1.9);
        float sh=clamp((t-b)*2.4-(r-l)*.8,-1.,1.);
        vec3 paper=vec3(.914,.914,.902), ink=vec3(.063,.067,.075);
        vec3 c1=mix(paper,ink,a)+vec3(.62,.62,.64)*sh*a*(1.-a)*.9;
        float gr=hash(gl_FragCoord.xy)-.5;
        c1+=gr*.018;
        vec2 cell=floor(gl_FragCoord.xy/spark);
        float h1=hash(cell), h2=hash(cell+31.7);
        float tw=.5+.5*sin(time*(1.4+h2*3.6)+h1*60.);
        float sp=step(1.-a*.4,h1);
        vec3 gold=vec3(.86,.75,.54);
        vec3 c2=vec3(.04,.039,.037)+gold*a*.06+gold*sp*(.25+1.1*tw*h2)+gr*.01;
        o=vec4(mix(c1,c2,dark),1.);
      }`,
  };

  class Fluid {
    constructor(canvas, host, opts = {}) {
      this.canvas = canvas; this.host = host;
      this.o = Object.assign({ simRes: 128, dyeRes: 720, velDiss: 1.4, dyeDiss: 0.1, curl: 3, iters: 20, force: 2600 }, opts);
      this.ok = false;
      const gl = canvas.getContext('webgl2', { alpha: false, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false });
      if (!gl || !gl.getExtension('EXT_color_buffer_float')) return;
      gl.getExtension('OES_texture_float_linear');
      this.gl = gl;
      quad(gl);
      this.p = {};
      for (const k in FL_FS) this.p[k] = makeProgram(gl, FL_VS, FL_HEAD + FL_FS[k]);
      this.res = [];
      this.time = 0; this.darkMix = state.dark ? 1 : 0;
      this.pointer = { x: 0.5, y: 0.5, dx: 0, dy: 0, has: false, moved: false };
      this.queue = []; this.lastUser = 0; this.lastAmb = 0; this.script = null;
      this.visible = false; this.started = false;
      this.ok = true;
      this.resize(true);
      this.bind();
    }
    fbo(w, h) {
      const gl = this.gl;
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const f = { tex, fb, w, h, tx: 1 / w, ty: 1 / h, attach: (id) => { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, tex); return id; } };
      this.res.push(f);
      return f;
    }
    dfbo(w, h) {
      let a = this.fbo(w, h), b = this.fbo(w, h);
      return { w, h, tx: 1 / w, ty: 1 / h, get read() { return a; }, get write() { return b; }, swap() { const t = a; a = b; b = t; } };
    }
    resize(force) {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.max(2, Math.round(this.canvas.clientWidth * dpr));
      const h = Math.max(2, Math.round(this.canvas.clientHeight * dpr));
      const widthChanged = w !== this.canvas.width;
      this.canvas.width = w; this.canvas.height = h; this.dpr = dpr;
      if (force || widthChanged) this.initFBOs();
    }
    initFBOs() {
      const gl = this.gl;
      this.res.forEach((f) => { gl.deleteTexture(f.tex); gl.deleteFramebuffer(f.fb); });
      this.res = [];
      const ar = this.canvas.width / this.canvas.height;
      const size = (r) => (ar >= 1 ? [Math.round(r * ar), r] : [r, Math.round(r / ar)]);
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      const [sw, sh] = size(this.o.simRes);
      let [dw, dh] = size(this.o.dyeRes);
      dw = Math.min(dw, max); dh = Math.min(dh, max);
      this.vel = this.dfbo(sw, sh);
      this.div = this.fbo(sw, sh);
      this.curlF = this.fbo(sw, sh);
      this.pres = this.dfbo(sw, sh);
      this.dye = this.dfbo(dw, dh);
      if (this.o.init) this.o.init(this);
    }
    use(name) { const pr = this.p[name]; this.gl.useProgram(pr.p); return pr.u; }
    blit(t) {
      const gl = this.gl;
      if (t) { gl.viewport(0, 0, t.w, t.h); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); }
      else { gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    paintBands(seed) {
      const u = this.use('bands');
      this.gl.uniform1f(u.seed, seed);
      this.blit(this.dye.write); this.dye.swap();
    }
    splat(x, y, dx, dy, amt, radius) {
      const gl = this.gl;
      const u = this.use('splat');
      const ar = this.canvas.width / this.canvas.height;
      let r = radius / 100; if (ar > 1) r *= ar;
      gl.uniform1f(u.aspect, ar);
      gl.uniform2f(u.point, x, y);
      gl.uniform1f(u.radius, r);
      if (dx || dy) {
        gl.uniform1i(u.uTarget, this.vel.read.attach(0));
        gl.uniform3f(u.color, dx, dy, 0);
        this.blit(this.vel.write); this.vel.swap();
      }
      if (amt) {
        gl.uniform1i(u.uTarget, this.dye.read.attach(0));
        gl.uniform3f(u.color, amt, amt, amt);
        this.blit(this.dye.write); this.dye.swap();
      }
    }
    step(dt) {
      const gl = this.gl, v = this.vel;
      let u;
      gl.disable(gl.BLEND);
      u = this.use('curl');
      gl.uniform2f(u.texelSize, v.tx, v.ty); gl.uniform1i(u.uVelocity, v.read.attach(0));
      this.blit(this.curlF);
      u = this.use('vorticity');
      gl.uniform2f(u.texelSize, v.tx, v.ty); gl.uniform1i(u.uVelocity, v.read.attach(0)); gl.uniform1i(u.uCurl, this.curlF.attach(1));
      gl.uniform1f(u.curl, this.o.curl); gl.uniform1f(u.dt, dt);
      this.blit(v.write); v.swap();
      u = this.use('divergence');
      gl.uniform2f(u.texelSize, v.tx, v.ty); gl.uniform1i(u.uVelocity, v.read.attach(0));
      this.blit(this.div);
      u = this.use('clear');
      gl.uniform1i(u.uTexture, this.pres.read.attach(0)); gl.uniform1f(u.value, 0.8);
      this.blit(this.pres.write); this.pres.swap();
      u = this.use('pressure');
      gl.uniform2f(u.texelSize, v.tx, v.ty); gl.uniform1i(u.uDivergence, this.div.attach(0));
      for (let i = 0; i < this.o.iters; i++) {
        gl.uniform1i(u.uPressure, this.pres.read.attach(1));
        this.blit(this.pres.write); this.pres.swap();
      }
      u = this.use('gradient');
      gl.uniform2f(u.texelSize, v.tx, v.ty);
      gl.uniform1i(u.uPressure, this.pres.read.attach(0)); gl.uniform1i(u.uVelocity, v.read.attach(1));
      this.blit(v.write); v.swap();
      u = this.use('advect');
      gl.uniform2f(u.texelSize, v.tx, v.ty);
      const vid = v.read.attach(0);
      gl.uniform1i(u.uVelocity, vid); gl.uniform1i(u.uSource, vid);
      gl.uniform1f(u.dt, dt); gl.uniform1f(u.dissipation, this.o.velDiss);
      this.blit(v.write); v.swap();
      gl.uniform1i(u.uVelocity, v.read.attach(0)); gl.uniform1i(u.uSource, this.dye.read.attach(1));
      gl.uniform1f(u.dissipation, this.o.dyeDiss);
      this.blit(this.dye.write); this.dye.swap();
    }
    render() {
      const gl = this.gl;
      const u = this.use('display');
      gl.uniform1i(u.uDye, this.dye.read.attach(0));
      gl.uniform2f(u.dyeTexel, this.dye.tx, this.dye.ty);
      gl.uniform1f(u.dark, this.darkMix);
      gl.uniform1f(u.time, this.time);
      gl.uniform1f(u.spark, 1.35 * this.dpr);
      this.blit(null);
    }
    bind() {
      const pos = (e) => {
        const r = this.canvas.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
      };
      this.host.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const [x, y] = pos(e);
        const p = this.pointer;
        if (!p.has) { p.x = x; p.y = y; p.has = true; return; }
        p.dx += x - p.x; p.dy += y - p.y; p.x = x; p.y = y; p.moved = true;
        this.lastUser = performance.now();
      });
      this.host.addEventListener('pointerleave', () => { this.pointer.has = false; });
      this.host.addEventListener('pointerdown', (e) => {
        if (e.target.closest('a, button')) return;
        const [x, y] = pos(e);
        this.drop(x, y);
      });
    }
    drop(x, y, k = 1) {
      this.lastUser = performance.now();
      this.queue.push(() => {
        const a = Math.random() * Math.PI * 2;
        this.splat(x, y, Math.cos(a) * 90, Math.sin(a) * 90, 1.6 * k, 0.8);
        this.splat(x + 0.012, y - 0.01, 0, 0, 0.6 * k, 0.25);
      });
    }
    // A scripted stroke, as if someone dragged a brush across.
    play(path, dur) { this.script = { path, dur, t: 0, last: path(0) }; }
    frame(now, dt) {
      this.time += dt;
      this.darkMix += ((state.dark ? 1 : 0) - this.darkMix) * Math.min(1, dt * 3.5);
      if (state.motion) {
        const p = this.pointer;
        if (p.moved) {
          let sp = Math.hypot(p.dx, p.dy);
          if (sp > 0.08) { p.dx *= 0.08 / sp; p.dy *= 0.08 / sp; sp = 0.08; }
          const f = this.o.force;
          this.splat(p.x, p.y, p.dx * f, p.dy * f, Math.min(0.08, sp * 1.4), 0.3);
          p.dx = p.dy = 0; p.moved = false;
        }
        if (this.script) {
          const s = this.script;
          s.t = Math.min(1, s.t + dt / s.dur);
          const [x, y] = s.path(s.t);
          const dx = x - s.last[0], dy = y - s.last[1];
          this.splat(x, y, dx * 3000, dy * 3000, 0.2, 0.28);
          s.last = [x, y];
          if (s.t >= 1) this.script = null;
        }
        if (this.o.ambient && now - this.lastUser > 3500 && now - this.lastAmb > 1700) {
          this.lastAmb = now;
          const a = Math.random() * Math.PI * 2;
          this.splat(0.15 + Math.random() * 0.7, 0.25 + Math.random() * 0.5, Math.cos(a) * 70, Math.sin(a) * 40, 0, 1.6);
        }
      }
      while (this.queue.length) this.queue.shift()();
      if (state.motion) this.step(Math.min(dt, 1 / 40));
      this.render();
    }
  }

  /* ------------------------------------------------------------------------
     Selected work: images appear through an ink wash, the water stirs
     ------------------------------------------------------------------------ */
  const WORK_VS = 'attribute vec2 aPos; void main(){ gl_Position=vec4(aPos,0.,1.); }';
  const WORK_FS = `precision highp float;
    uniform sampler2D tA; uniform sampler2D tB; uniform vec2 sA; uniform vec2 sB;
    uniform float pA; uniform float pB; uniform float kA; uniform float kB; uniform float hasA;
    uniform vec4 rect; uniform vec2 mouse; uniform float stir; uniform float time; uniform vec3 inkC;
    ${NOISE}
    vec2 cover(vec2 q, vec2 s){ float ra=rect.z/rect.w, ia=s.x/s.y; vec2 uv=q;
      if(ra>ia) uv.y=(q.y-.5)*(ia/ra)+.5; else uv.x=(q.x-.5)*(ra/ia)+.5; return uv; }
    vec4 layer(sampler2D t, vec2 s, float p, float k, vec2 q){
      vec2 n=(q-.5)*2.;
      float sq=pow(pow(abs(n.x),4.)+pow(abs(n.y),4.),.25);
      float d=sq*.85+length(n)*.15;
      float nz=fbm(q*vec2(2.6,1.8)+k);
      float nz2=fbm(q*vec2(7.,5.)+k*1.7+time*.03);
      d+=(nz-.5)*.75+(nz2-.5)*.14;
      float R=p*2.45-.62;
      float m=smoothstep(R,R-.2,d);
      float fr=smoothstep(R-.5,R-.02,d)*m;
      float asp=rect.z/rect.w;
      float e=min(min(q.x,1.-q.x)*asp,min(q.y,1.-q.y));
      float torn=e+(fbm(q*vec2(11.,8.)+k*3.)-.5)*.05;
      float em=smoothstep(0.,.018,torn);
      float eInk=1.-smoothstep(0.,.08,torn);
      vec3 img=texture2D(t,cover(clamp(q,0.,1.),s)).rgb;
      float veins=pow(1.-abs(nz2*2.-1.),5.);
      float ink=clamp(fr*1.15+eInk*.6*p+veins*fr*.7,0.,1.);
      float g=dot(img,vec3(.299,.587,.114));
      vec3 c=mix(img,mix(vec3(g),inkC,.7),ink*.9);
      float a=m*em;
      float halo=(1.-em)*smoothstep(-.1,0.,torn)*smoothstep(R+.1,R-.45,d)*(.2+.55*nz2);
      return vec4(c*a+inkC*halo*(1.-a)*.55, a+halo*(1.-a)*.55);
    }
    void main(){
      vec2 px=gl_FragCoord.xy;
      vec2 q0=(px-rect.xy)/rect.zw;
      if(q0.x<-.2||q0.x>1.2||q0.y<-.25||q0.y>1.25){ gl_FragColor=vec4(0.); return; }
      vec2 dm=px-mouse; float rr=rect.w*.2; float fall=exp(-dot(dm,dm)/(rr*rr));
      vec2 sw=vec2(-dm.y,dm.x)/rr*fall;
      float rip=sin(length(dm)/rr*10.-time*6.)*fall;
      vec2 off=(sw*.045+normalize(dm+.0001)*rip*.012)*stir;
      off+=vec2(sin(q0.y*11.+time*.9),cos(q0.x*9.+time*.7))*.0016;
      vec2 q=q0+off*vec2(rect.w/rect.z,1.);
      vec4 o=vec4(0.);
      if(hasA>.5&&pA>.001) o=layer(tA,sA,pA,kA,q);
      if(pB>.001){ vec4 b=layer(tB,sB,pB,kB,q); o=b+o*(1.-b.a); }
      gl_FragColor=o;
    }`;

  class WorkGL {
    constructor(canvas, frameEl, host) {
      this.ok = false;
      this.canvas = canvas; this.frameEl = frameEl;
      const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return;
      this.gl = gl;
      quad(gl);
      this.prog = makeProgram(gl, WORK_VS, WORK_FS);
      this.tex = [];
      this.A = -1; this.B = -1; this.pA = 0; this.pB = 0; this.kA = 0; this.kB = 0;
      this.mouse = [-1e4, -1e4]; this.stir = 0; this.time = 0;
      this.entered = false; this.visible = false;
      this.measure();
      let lx = 0, ly = 0, has = false;
      host.addEventListener('pointermove', (e) => {
        const r = this.canvas.getBoundingClientRect();
        const x = (e.clientX - r.left) * this.dpr, y = (r.bottom - e.clientY) * this.dpr;
        if (has) this.stir = Math.min(1.2, this.stir + Math.hypot(x - lx, y - ly) / (this.rect[3] * 0.18));
        this.mouse = [x, y]; lx = x; ly = y; has = true;
      });
      host.addEventListener('pointerleave', () => { has = false; });
      this.ok = true;
    }
    measure() {
      const dpr = Math.min(devicePixelRatio || 1, 1.25);
      const cr = this.canvas.getBoundingClientRect();
      this.canvas.width = Math.max(2, Math.round(cr.width * dpr));
      this.canvas.height = Math.max(2, Math.round(cr.height * dpr));
      const fr = this.frameEl.getBoundingClientRect();
      this.rect = [(fr.left - cr.left) * dpr, (cr.bottom - fr.bottom) * dpr, fr.width * dpr, fr.height * dpr];
      this.dpr = dpr;
    }
    setImage(i, src) {
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0);
      this.tex[i] = { t: texFrom(gl, src), w: src.naturalWidth || src.width, h: src.naturalHeight || src.height };
    }
    show(i) {
      if (i === this.B) return;
      if (this.B >= 0 && this.tex[this.B]) { this.A = this.B; this.pA = this.pB; this.kA = this.kB; }
      this.B = i; this.pB = 0; this.kB = Math.random() * 40 + 3;
    }
    frame(dt) {
      this.time += dt;
      const sp = state.motion ? 1 : 12;
      this.pA = Math.max(0, this.pA - dt * 1.15 * sp);
      if (this.entered && this.tex[this.B]) this.pB = Math.min(1, this.pB + dt * 0.62 * sp);
      this.stir *= Math.pow(0.08, dt);
      if (!state.motion) this.stir = 0;
      const gl = this.gl, u = this.prog.u;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(this.prog.p);
      const A = this.tex[this.A], B = this.tex[this.B];
      if (!B) return;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, (A || B).t); gl.uniform1i(u.tA, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.t); gl.uniform1i(u.tB, 1);
      gl.uniform2f(u.sA, (A || B).w, (A || B).h); gl.uniform2f(u.sB, B.w, B.h);
      gl.uniform1f(u.hasA, A ? 1 : 0);
      gl.uniform1f(u.pA, ease3(this.pA)); gl.uniform1f(u.pB, ease3(this.pB));
      gl.uniform1f(u.kA, this.kA); gl.uniform1f(u.kB, this.kB);
      gl.uniform4f(u.rect, ...this.rect);
      gl.uniform2f(u.mouse, this.mouse[0], this.mouse[1]);
      gl.uniform1f(u.stir, this.stir);
      gl.uniform1f(u.time, this.time);
      if (state.dark) gl.uniform3f(u.inkC, 0.56, 0.54, 0.5); else gl.uniform3f(u.inkC, 0.16, 0.16, 0.17);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  /* ------------------------------------------------------------------------
     Drawn covers for projects without a screenshot
     ------------------------------------------------------------------------ */
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) { c.roundRect(x, y, w, h, r); return; }
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function glow(c, x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const F = (w, s) => `${w} ${s}px "Uncut Sans", -apple-system, "Helvetica Neue", Arial, sans-serif`;
  function spaced(c, text, x, y, sp) { if ('letterSpacing' in c) { c.letterSpacing = sp + 'px'; c.fillText(text, x, y); c.letterSpacing = '0px'; } else c.fillText(text, x, y); }

  function coverPricePilot() {
    const W = 1440, H = 960, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    c.fillStyle = '#09090f'; c.fillRect(0, 0, W, H);
    glow(c, 1120, 300, 720, 'rgba(124,92,255,0.26)');
    glow(c, 120, 920, 620, 'rgba(56,189,248,0.12)');
    c.strokeStyle = 'rgba(255,255,255,0.035)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, H); c.stroke(); }
    for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); c.stroke(); }
    // nav
    let g = c.createLinearGradient(100, 36, 140, 76); g.addColorStop(0, '#8b5cf6'); g.addColorStop(1, '#6366f1');
    rr(c, 100, 36, 42, 42, 11); c.fillStyle = g; c.fill();
    c.fillStyle = '#fff'; c.font = F(600, 22); c.textAlign = 'center'; c.fillText('P', 121, 65);
    c.textAlign = 'left'; c.font = F(600, 21); c.fillText('PricePilot', 158, 64);
    c.fillStyle = '#a78bfa'; c.fillText('AI', 158 + c.measureText('PricePilot ').width, 64);
    c.font = F(400, 16); c.fillStyle = 'rgba(255,255,255,0.62)';
    ['Search', 'Compare', 'Offers', 'History'].forEach((t, i) => c.fillText(t, 560 + i * 110, 63));
    rr(c, 1170, 34, 170, 46, 23); c.fillStyle = '#fff'; c.fill();
    c.fillStyle = '#111'; c.font = F(600, 16); c.fillText('Price an item ↗', 1194, 63);
    // hero copy
    c.font = F(600, 13); c.fillStyle = '#a78bfa'; spaced(c, '●  FAIR PRICES FOR SECOND-HAND', 100, 250, 3);
    c.font = F(600, 100); c.fillStyle = '#fff'; spaced(c, 'Pay the', 94, 360, -3);
    g = c.createLinearGradient(94, 380, 700, 460); g.addColorStop(0, '#a78bfa'); g.addColorStop(1, '#7dd3fc');
    c.fillStyle = g; spaced(c, 'fair price.', 94, 466, -3);
    c.font = F(400, 21); c.fillStyle = 'rgba(255,255,255,0.62)';
    c.fillText('It compares live listings, builds a fair range,', 100, 532);
    c.fillText('and writes an opening offer you can send.', 100, 564);
    g = c.createLinearGradient(100, 610, 320, 668); g.addColorStop(0, '#8b5cf6'); g.addColorStop(1, '#6366f1');
    rr(c, 100, 612, 220, 58, 13); c.fillStyle = g; c.fill();
    c.fillStyle = '#fff'; c.font = F(600, 18); c.fillText('Check a price  →', 124, 648);
    rr(c, 336, 612, 170, 58, 13); c.strokeStyle = 'rgba(255,255,255,0.22)'; c.stroke();
    c.font = F(500, 18); c.fillText('How it works', 360, 648);
    // card
    rr(c, 800, 170, 540, 590, 26); c.fillStyle = '#11111a'; c.fill(); c.strokeStyle = 'rgba(255,255,255,0.1)'; c.stroke();
    c.font = F(600, 12); c.fillStyle = '#a78bfa'; spaced(c, 'PRICE CHECK', 842, 222, 3);
    c.font = F(600, 34); c.fillStyle = '#fff'; c.fillText('Used road bike', 840, 272);
    c.font = F(400, 16); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillText('Compared with 18 live listings', 842, 304);
    c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(840, 334, 460, 1);
    c.font = F(600, 12); c.fillStyle = 'rgba(255,255,255,0.5)'; spaced(c, 'FAIR RANGE', 842, 376, 3);
    rr(c, 840, 400, 460, 10, 5); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fill();
    g = c.createLinearGradient(969, 0, 1162, 0); g.addColorStop(0, '#8b5cf6'); g.addColorStop(1, '#7dd3fc');
    rr(c, 969, 400, 193, 10, 5); c.fillStyle = g; c.fill();
    c.beginPath(); c.arc(1056, 405, 12, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#7c5cff'; c.stroke(); c.lineWidth = 1;
    c.font = F(400, 15); c.fillStyle = 'rgba(255,255,255,0.5)';
    c.fillText('Low', 840, 446); c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('Fair', 1056, 446);
    c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillText('High', 1300, 446); c.textAlign = 'left';
    rr(c, 840, 484, 460, 150, 16); c.fillStyle = 'rgba(124,92,255,0.1)'; c.fill(); c.strokeStyle = 'rgba(124,92,255,0.38)'; c.stroke();
    c.font = F(600, 12); c.fillStyle = '#a78bfa'; spaced(c, 'OPENING OFFER', 866, 522, 3);
    c.font = F(500, 20); c.fillStyle = '#fff';
    c.fillText('Start a little under fair and leave', 866, 562);
    c.fillText('room to meet in the middle.', 866, 592);
    rr(c, 840, 664, 460, 58, 14); c.fillStyle = '#fff'; c.fill();
    c.fillStyle = '#111'; c.font = F(600, 18); c.textAlign = 'center'; c.fillText('Copy message ↗', 1070, 700); c.textAlign = 'left';
    return cv;
  }

  function coverPlayground() {
    const W = 1440, H = 960, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    c.fillStyle = '#0a0a0d'; c.fillRect(0, 0, W, H);
    glow(c, 300, 120, 700, 'rgba(124,92,255,0.14)');
    glow(c, 1200, 900, 700, 'rgba(34,211,238,0.1)');
    c.font = F(600, 14); c.fillStyle = 'rgba(255,255,255,0.6)'; spaced(c, 'PLAYGROUND', 100, 92, 4);
    c.textAlign = 'right'; spaced(c, 'HACKATHONS & EXPERIMENTS', 1340, 92, 4); c.textAlign = 'left';
    const cols = 3, gap = 24, x0 = 100, y0 = 136, cw = (1240 - gap * 2) / 3, ch = (H - y0 - 90 - gap) / 2;
    CONTENT.more.slice(0, 6).forEach((p, i) => {
      const x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
      c.save();
      rr(c, x, y, cw, ch, 22); c.fillStyle = '#121218'; c.fill(); c.clip();
      glow(c, x + cw - 30, y + 30, 230, p.hue + '40');
      c.restore();
      rr(c, x, y, cw, ch, 22); c.strokeStyle = 'rgba(255,255,255,0.09)'; c.stroke();
      c.font = F(500, 14); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillText(pad2(i + 1), x + 32, y + 52);
      c.beginPath(); c.arc(x + cw - 40, y + 46, 6, 0, Math.PI * 2); c.fillStyle = p.hue; c.fill();
      c.font = F(600, 40); c.fillStyle = '#fff'; spaced(c, p.name, x + 30, y + ch - 86, -1);
      c.font = F(400, 16); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillText(p.tech, x + 32, y + ch - 50);
    });
    return cv;
  }

  function monogram() {
    const W = 640, H = 800;
    const src = document.createElement('canvas'); src.width = W; src.height = H;
    const c = src.getContext('2d');
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f4f3ef'); g.addColorStop(1, '#8f8d88');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    glow(c, W * 0.3, H * 0.25, 420, 'rgba(255,255,255,0.55)');
    c.fillStyle = '#121214'; c.textAlign = 'center';
    c.font = F(600, 470); c.fillText('R', W * 0.44, H * 0.6);
    c.font = F(600, 330); c.fillText('J', W * 0.7, H * 0.94);
    const d = c.getImageData(0, 0, W, H).data;
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const o = out.getContext('2d');
    o.fillStyle = '#f3f2ee'; o.fillRect(0, 0, W, H);
    o.fillStyle = '#111';
    const step = 9;
    for (let y = 0; y < H; y += step) {
      for (let x = (y / step) % 2 ? step / 2 : 0; x < W; x += step) {
        const i = ((Math.min(H - 1, y + 4) * W) + Math.min(W - 1, x + 4)) * 4;
        const lum = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
        const r = (1 - lum) * step * 0.66;
        if (r > 0.35) { o.beginPath(); o.arc(x + 4.5, y + 4.5, r, 0, Math.PI * 2); o.fill(); }
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     About: the developing tray (ink drops that develop into a picture)
     ------------------------------------------------------------------------ */
  const TRAY_FS = `precision highp float;
    uniform sampler2D tP; uniform vec2 sP; uniform vec2 res; uniform float time; uniform float dev;
    uniform vec2 mouse; uniform float stir; uniform vec3 b[7]; uniform float dark;
    ${NOISE}
    void main(){
      vec2 px=gl_FragCoord.xy;
      float f=0.;
      for(int i=0;i<7;i++){ vec2 d=px-b[i].xy; f+=b[i].z*b[i].z/(dot(d,d)+1.); }
      float n=fbm(px/res.y*3.5+vec2(time*.05,-time*.04));
      f*=.78+.44*n;
      float shape=smoothstep(.5,1.45,f);
      vec2 dm=px-mouse; float local=exp(-dot(dm,dm)/(res.y*res.y*.045))*stir;
      float dv=clamp(dev+local*.75,0.,1.);
      vec2 uv=px/res;
      float ra=res.x/res.y, ia=sP.x/sP.y;
      if(ra>ia) uv.y=(uv.y-.5)*(ia/ra)+.5; else uv.x=(uv.x-.5)*(ra/ia)+.5;
      uv+=(vec2(fbm(px/res.y*6.+time*.2),fbm(px/res.y*6.+9.-time*.2))-.5)*.012*(1.+stir*2.);
      float g=dot(texture2D(tP,uv).rgb,vec3(.299,.587,.114));
      float dev2=smoothstep(0.,1.,dv*1.35-(1.-g)*.45);
      vec3 ink=mix(vec3(.05,.052,.058),vec3(.1,.093,.083),dark);
      vec3 col=ink*(1.-dev2)+vec3(g)*vec3(1.,.985,.95)*dev2;
      float rim=shape*(1.-smoothstep(1.3,2.6,f));
      col+=vec3(.86,.75,.54)*rim*dark*.4;
      gl_FragColor=vec4(col*shape,shape);
    }`;

  class Tray {
    constructor(canvas, host) {
      this.ok = false;
      this.canvas = canvas;
      const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return;
      this.gl = gl;
      quad(gl);
      this.prog = makeProgram(gl, WORK_VS, TRAY_FS);
      this.tex = null;
      this.time = 0; this.grow = 0; this.dev = 0; this.devAuto = 0; this.stir = 0;
      this.entered = false; this.visible = false;
      this.mouse = [-1e4, -1e4]; this.mv = [0, 0];
      const base = [[0, 0, 0.25], [-0.17, 0.15, 0.18], [0.16, 0.13, 0.19], [0.12, -0.19, 0.18], [-0.15, -0.16, 0.16], [0.02, 0.3, 0.13], [-0.02, -0.32, 0.12]];
      this.balls = base.map((b, i) => ({ ox: b[0], oy: b[1], r: b[2], x: 0, y: 0, vx: 0, vy: 0, ph: i * 1.7, init: false }));
      this.measure();
      let last = null;
      host.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const x = (e.clientX - r.left) * this.dpr, y = (r.bottom - e.clientY) * this.dpr;
        if (last) {
          const dx = x - last[0], dy = y - last[1];
          this.mv = [dx, dy];
          this.stir = Math.min(1, this.stir + Math.hypot(dx, dy) / (this.canvas.height * 0.25));
          this.balls.forEach((b) => {
            const d = Math.hypot(b.x - x, b.y - y) / this.canvas.height;
            const k = Math.exp(-d * d / 0.06) * 0.5;
            b.vx += dx * k; b.vy += dy * k;
          });
        }
        this.mouse = [x, y]; last = [x, y];
      });
      host.addEventListener('pointerleave', () => { last = null; });
      this.ok = true;
    }
    measure() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      this.canvas.width = Math.max(2, Math.round(this.canvas.clientWidth * dpr));
      this.canvas.height = Math.max(2, Math.round(this.canvas.clientHeight * dpr));
      this.dpr = dpr;
    }
    setImage(src) {
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0);
      this.tex = { t: texFrom(gl, src), w: src.naturalWidth || src.width, h: src.naturalHeight || src.height };
    }
    frame(dt) {
      const m = state.motion;
      this.time += m ? dt : 0;
      if (this.entered) this.grow = Math.min(1, this.grow + dt * (m ? 0.45 : 10));
      if (this.grow > 0.85) this.devAuto = Math.min(1, this.devAuto + dt * 0.25);
      // develops when stirred, slowly sinks back to ink when left alone
      this.dev = clamp(this.dev + this.stir * dt * 1.4 - dt * 0.03);
      const autoDev = 0.55 * ease3(this.devAuto) * Math.exp(-Math.max(0, this.time - 14) * 0.05);
      const dev = m ? Math.max(this.dev, autoDev) : 0.7;
      this.stir *= Math.pow(0.15, dt);
      const W = this.canvas.width, H = this.canvas.height, s = Math.min(W, H);
      const cx = W * 0.5, cy = H * 0.5;
      const data = new Float32Array(21);
      this.balls.forEach((b, i) => {
        const gi = ease3(clamp(this.grow * 1.6 - i * 0.09));
        const wob = m ? 1 : 0;
        const tx = cx + b.ox * s * (1 + (1 - gi) * 1.6) + Math.sin(this.time * 0.7 + b.ph) * s * 0.025 * wob;
        const ty = cy + b.oy * s * (1 + (1 - gi) * 1.6) + (1 - gi) * s * 0.35 + Math.cos(this.time * 0.6 + b.ph * 1.3) * s * 0.025 * wob;
        if (!b.init) { b.x = tx; b.y = ty; b.init = true; }
        b.vx += (tx - b.x) * 6 * dt; b.vy += (ty - b.y) * 6 * dt;
        b.vx *= Math.pow(0.02, dt); b.vy *= Math.pow(0.02, dt);
        b.x += b.vx * dt * 8; b.y += b.vy * dt * 8;
        data[i * 3] = b.x; data[i * 3 + 1] = b.y; data[i * 3 + 2] = b.r * s * (0.18 + 0.82 * gi);
      });
      const gl = this.gl, u = this.prog.u;
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (!this.tex || this.grow <= 0) return;
      gl.useProgram(this.prog.p);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex.t); gl.uniform1i(u.tP, 0);
      gl.uniform2f(u.sP, this.tex.w, this.tex.h);
      gl.uniform2f(u.res, W, H);
      gl.uniform1f(u.time, this.time);
      gl.uniform1f(u.dev, dev);
      gl.uniform2f(u.mouse, this.mouse[0], this.mouse[1]);
      gl.uniform1f(u.stir, this.stir);
      gl.uniform3fv(u.b, data);
      gl.uniform1f(u.dark, state.dark ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  /* ------------------------------------------------------------------------
     Work section: content, tabs, scroll mapping
     ------------------------------------------------------------------------ */
  const work = CONTENT.work;
  const N = work.length;
  const workSec = $('#work');
  const wStage = $('#wStage');
  const wTitle = $('#wTitle'), wMeta = $('#wMeta'), wLine = $('#wLine'), wCta = $('#wCta');
  const wFrame = $('#wFrame'), wNum = $('#wNum'), wLive = $('#wLive'), wCopy = $('.w-copy');
  const wIndex = $('#wIndex');
  $('#wTot').textContent = pad2(N);
  wIndex.style.setProperty('--n', N);
  wIndex.innerHTML = work.map((w, i) => `<li><button type="button"><small>${pad2(i + 1)}</small><span>${w.name}</span></button></li>`).join('');
  const tabs = $$('button', wIndex);
  tabs.forEach((b, i) => b.addEventListener('click', () => {
    const top = workSec.getBoundingClientRect().top + scrollY;
    scrollToY(top + ((i + 0.08) / N) * (workSec.offsetHeight - state.vh));
  }));

  const metaHTML = (w) => `<span>${w.tech}</span><span class="${w.live ? 'live' : ''}">${w.live ? '<i aria-hidden="true"></i>' : ''}${w.status}</span>`;
  const ctaHTML = (w) => `${w.cta} <i aria-hidden="true">${isExternal(w.href) ? '↗' : '→'}</i>`;
  function setLink(a, href) {
    a.href = href;
    if (isExternal(href)) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); a.removeAttribute('rel'); }
  }
  function titleHTML(name) {
    let k = 0;
    return name.split(' ').map((wd) => `<span class="wd" aria-hidden="true">${[...wd].map((c) => `<span class="ch" style="--i:${k++}">${c}</span>`).join('')}</span>`).join(' ');
  }
  function fitTitle() {
    const it = work[Math.max(0, curWork)];
    const longest = Math.max(...it.name.split(' ').map((s) => s.length));
    const base = clamp(state.vw * 0.056, 42, 96);
    wTitle.style.fontSize = Math.min(base, wCopy.clientWidth / (longest * 0.64)) + 'px';
  }

  let curWork = -1, swapTimer = 0;
  function setWork(i, instant) {
    if (i === curWork) return;
    curWork = i;
    const it = work[i];
    wNum.textContent = pad2(i + 1);
    wLive.textContent = `${it.name}, project ${i + 1} of ${N}`;
    wTitle.classList.remove('in');
    wTitle.setAttribute('aria-label', it.name);
    wTitle.innerHTML = titleHTML(it.name);
    fitTitle();
    requestAnimationFrame(() => requestAnimationFrame(() => wTitle.classList.add('in')));
    const fill = () => {
      wMeta.innerHTML = metaHTML(it);
      wLine.innerHTML = it.line;
      wCta.innerHTML = ctaHTML(it);
      setLink(wCta, it.href);
      setLink(wFrame, it.href);
      wFrame.setAttribute('aria-label', `Open ${it.name}`);
      wCopy.classList.remove('swap');
    };
    clearTimeout(swapTimer);
    if (instant || !state.motion) fill();
    else { wCopy.classList.add('swap'); swapTimer = setTimeout(fill, 280); }
    tabs.forEach((b, k) => { b.classList.toggle('on', k === i); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (workGL && workGL.ok) workGL.show(i);
  }

  function sizeWork() {
    if (desktopMQ.matches && !workSec.classList.contains('no-gl')) workSec.style.height = (state.vh * (1 + N * 1.25)) + 'px';
    else workSec.style.height = '';
  }

  function updateWork() {
    if (!desktopMQ.matches || workSec.classList.contains('no-gl')) { if (workGL) workGL.visible = false; return; }
    const r = workSec.getBoundingClientRect();
    const vis = r.top < state.vh && r.bottom > 0;
    if (workGL) {
      workGL.visible = vis;
      if (r.top < state.vh * 0.45) workGL.entered = true;
    }
    if (!vis) return;
    const p = clamp(-r.top / (r.height - state.vh));
    const raw = p * N;
    const i = Math.min(N - 1, Math.floor(raw));
    const local = i === N - 1 ? clamp((raw - i) * 1.25) : clamp(raw - i);
    setWork(i);
    tabs.forEach((b, k) => b.style.setProperty('--f', k < i ? 1 : k === i ? local.toFixed(3) : 0));
  }

  // Phone / no-WebGL list
  $('#wCards').innerHTML = work.map((w, i) => `
    <article class="card rv">
      <a class="card-img" href="${w.href}"${linkAttrs(w.href)} tabindex="-1" aria-hidden="true"><img data-i="${i}" alt="" loading="lazy" ${w.image.startsWith('gen:') ? '' : `src="${w.image}"`}></a>
      <p class="card-n">${pad2(i + 1)} / ${pad2(N)}</p>
      <h3>${w.name}</h3>
      <p class="w-meta">${metaHTML(w)}</p>
      <p class="w-line">${w.line}</p>
      <a class="w-cta" href="${w.href}"${linkAttrs(w.href)}>${ctaHTML(w)}</a>
    </article>`).join('');

  /* ------------------------------------------------------------------------
     Playground rows, marquee
     ------------------------------------------------------------------------ */
  $('#playRows').innerHTML = CONTENT.more.map((p, i) => {
    const inner = `<span class="row-n">${pad2(i + 1)}</span><span class="row-name">${p.name}</span><span class="row-sum">${p.sum}</span><span class="row-tech">${p.tech}</span><span class="row-go" aria-hidden="true">${p.href ? '↗' : '·'}</span>`;
    return `<li class="rv">${p.href ? `<a class="row" href="${p.href}"${linkAttrs(p.href)}>${inner}<span class="sr-only"> (opens in a new tab)</span></a>` : `<div class="row">${inner}</div>`}</li>`;
  }).join('');

  const mqTrack = $('#mqTrack');
  let mqX = 0, mqW = 0, mqDir = 1;
  function buildMarquee() {
    const group = CONTENT.skills.map((s) => `<span>${s}</span>`).join('');
    mqTrack.innerHTML = `<div class="mq-g" style="display:inline-flex">${group}</div>`;
    const g = mqTrack.firstElementChild;
    let guard = 0;
    while (g.offsetWidth < state.vw * 1.1 && guard++ < 6) g.insertAdjacentHTML('beforeend', group);
    mqW = g.offsetWidth;
    mqTrack.insertAdjacentHTML('beforeend', g.outerHTML);
  }
  function updateMarquee(dt) {
    if (!mqW) return;
    const v = state.scrollVel;
    if (Math.abs(v) > 0.4) mqDir = v > 0 ? 1 : -1;
    const speed = state.motion ? (60 + Math.min(900, Math.abs(v) * 40)) : 0;
    mqX -= speed * dt * mqDir;
    if (mqX <= -mqW) mqX += mqW;
    if (mqX > 0) mqX -= mqW;
    mqTrack.style.transform = `translate3d(${mqX.toFixed(2)}px,0,0)`;
  }

  /* ------------------------------------------------------------------------
     Header, menu, toggles, copy
     ------------------------------------------------------------------------ */
  const head = $('#head'), pill = $('#menuBtn'), menu = $('#menu');
  let menuOpen = false, menuTimer = 0;
  function openMenu() {
    if (menuOpen) return;
    menuOpen = true; clearTimeout(menuTimer);
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('open'));
    root.classList.add('menu-open');
    pill.setAttribute('aria-expanded', 'true');
    $('.pill-label', pill).textContent = 'Close';
    if (lenis) lenis.stop();
    setTimeout(() => $('.menu-links a', menu).focus({ preventScroll: true }), 50);
  }
  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    menu.classList.remove('open');
    root.classList.remove('menu-open');
    pill.setAttribute('aria-expanded', 'false');
    $('.pill-label', pill).textContent = 'Menu';
    if (lenis) lenis.start();
    menuTimer = setTimeout(() => { menu.hidden = true; }, 800);
  }
  pill.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) { closeMenu(); pill.focus(); } });

  const motionBtns = $$('#motionBtn, #motionBtn2');
  function applyMotion() {
    root.classList.toggle('still', !state.motion);
    motionBtns.forEach((b) => b.setAttribute('aria-pressed', String(state.motion)));
    if (state.motion) startLenis(); else stopLenis();
  }
  motionBtns.forEach((b) => b.addEventListener('click', () => {
    state.motion = !state.motion;
    store.set('rj-motion', state.motion ? 'on' : 'off');
    applyMotion();
  }));

  const themeBtns = $$('[data-theme-toggle]');
  const themeMeta = $('meta[name="theme-color"]');
  function applyTheme() {
    if (state.dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    themeBtns.forEach((b) => b.setAttribute('aria-label', state.dark ? 'Switch back to paper (light) theme' : 'Switch to champagne (dark) theme'));
    themeMeta.setAttribute('content', state.dark ? '#0a0a0a' : '#e9e9e6');
  }
  themeBtns.forEach((b) => b.addEventListener('click', () => {
    state.dark = !state.dark;
    store.set('rj-theme', state.dark ? 'dark' : 'light');
    applyTheme();
  }));
  $$('.paper-back').forEach((el) => el.addEventListener('click', () => { if (state.dark) themeBtns[0].click(); }));

  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e2) { /* ignore */ }
      t.remove();
    }
    b.textContent = 'Copied';
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  }));

  // Fade-up reveals
  $$('.about-cols > *, .play-head, .contact-rows').forEach((el) => el.classList.add('rv'));
  const rvObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('seen'); rvObs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  $$('.rv').forEach((el) => rvObs.observe(el));

  /* ------------------------------------------------------------------------
     Start the WebGL pieces
     ------------------------------------------------------------------------ */
  let hero = null, foot = null, workGL = null, tray = null;
  try {
    hero = new Fluid($('#inkTop'), $('#top'), {
      ambient: true,
      init: (f) => {
        f.paintBands(Math.random() * 10);
        for (let i = 0; i < 4; i++) f.splat(Math.random(), 0.3 + Math.random() * 0.4, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 20, 0, 2);
      },
    });
    foot = new Fluid($('#inkFoot'), $('#contact'), { ambient: true, dyeDiss: 0.08, curl: 5 });
  } catch (e) { hero = foot = null; }
  if (!hero || !hero.ok || !foot || !foot.ok) { root.classList.add('no-fluid'); hero = foot = null; }

  try { workGL = new WorkGL($('#workGl'), wFrame, wStage); } catch (e) { workGL = null; }
  if (!workGL || !workGL.ok) { workGL = null; workSec.classList.add('no-gl'); }

  try { tray = new Tray($('#tray'), $('#hello')); } catch (e) { tray = null; }
  if (tray && !tray.ok) tray = null;

  // Images
  const genCovers = { pricepilot: coverPricePilot, playground: coverPlayground };
  document.fonts.ready.then(() => {
    work.forEach((w, i) => {
      const img = $(`#wCards img[data-i="${i}"]`);
      if (w.image.startsWith('gen:')) {
        const cv = genCovers[w.image.slice(4)]();
        if (workGL) workGL.setImage(i, cv);
        if (img) img.src = cv.toDataURL('image/jpeg', 0.86);
      } else if (workGL) {
        const im = new Image();
        im.onload = () => workGL.setImage(i, im);
        im.src = w.image;
      }
    });
    if (tray) {
      if (CONTENT.portrait) {
        const im = new Image();
        im.onload = () => tray.setImage(im);
        im.onerror = () => tray.setImage(monogram());
        im.src = CONTENT.portrait;
      } else tray.setImage(monogram());
    }
    fitTitle();
  });

  // Visibility of the canvases
  const visObs = new IntersectionObserver((es) => es.forEach((e) => {
    const t = e.target;
    if (hero && t === hero.host) hero.visible = e.isIntersecting;
    if (foot && t === foot.host) {
      foot.visible = e.isIntersecting;
      if (e.isIntersecting && !foot.started && state.motion) {
        foot.started = true;
        foot.play((t2) => [0.04 + t2 * 0.92, 0.62 + Math.sin(t2 * Math.PI * 1.6) * 0.2 - t2 * 0.15], 2.2);
      }
    }
    if (tray && t.id === 'hello') { tray.visible = e.isIntersecting; if (e.intersectionRatio > 0.25) tray.entered = true; }
  }), { threshold: [0, 0.25, 0.5] });
  if (hero) visObs.observe(hero.host);
  if (foot) visObs.observe(foot.host);
  if (tray) visObs.observe($('#hello'));

  /* ------------------------------------------------------------------------
     Resize + main loop
     ------------------------------------------------------------------------ */
  function onResize() {
    const vwChanged = innerWidth !== state.vw;
    state.vw = innerWidth;
    if (vwChanged || !isTouch) state.vh = innerHeight;
    if (hero) hero.resize(false);
    if (foot) foot.resize(false);
    sizeWork();
    if (workGL) workGL.measure();
    if (tray) tray.measure();
    if (vwChanged) buildMarquee();
    if (curWork >= 0) fitTitle();
  }
  let rT = 0;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(onResize, 120); });

  buildMarquee();
  sizeWork();
  if (workGL) workGL.measure();
  setWork(0, true);
  applyTheme();
  applyMotion();

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (lenis) lenis.raf(now);
    const y = scrollY;
    const vel = (y - state.lastY) / Math.max(dt * 60, 0.5);
    state.scrollVel += (vel - state.scrollVel) * 0.2;
    state.lastY = y;

    const pastHero = y > state.vh * 0.55;
    head.classList.toggle('hide', pastHero);
    pill.classList.toggle('show', pastHero);

    updateIntro();
    updateWork();
    updateMarquee(dt);

    if (hero && hero.visible) hero.frame(now, dt);
    if (foot && foot.visible) foot.frame(now, dt);
    if (workGL && workGL.visible) workGL.frame(dt);
    if (tray && tray.visible) tray.frame(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
