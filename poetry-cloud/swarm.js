// Faint orbiting particle swarm drawn behind the page.
const COUNT = 5000;
const SHELLS = [0.42, 0.66, 0.92, 1.2];

const VERT = `
attribute vec4 a_orb;
attribute vec2 a_misc;
uniform float u_t;
uniform vec2 u_scale;
uniform float u_dpr;
varying float v_a;
void main() {
  float a = a_orb.w + u_t * a_misc.x;
  vec3 p = vec3(cos(a), 0.0, sin(a)) * a_orb.x;
  float ci = cos(a_orb.y), si = sin(a_orb.y);
  p = vec3(p.x, p.y * ci - p.z * si, p.y * si + p.z * ci);
  float n = a_orb.z + u_t * 0.015;
  float cn = cos(n), sn = sin(n);
  p = vec3(p.x * cn + p.z * sn, p.y, -p.x * sn + p.z * cn);
  float ct = 0.95, st = 0.31;
  p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
  float k = 6.0 / (6.0 + p.z);
  gl_Position = vec4(p.x * k * u_scale.x, p.y * k * u_scale.y, 0.0, 1.0);
  gl_PointSize = max(1.0, a_misc.y * k * u_dpr);
  v_a = clamp(k * k * 0.9, 0.2, 1.4);
}`;

const FRAG = `
precision mediump float;
varying float v_a;
uniform float u_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.15, d) * v_a * u_alpha;
  gl_FragColor = vec4(vec3(0.82) * a, a);
}`;

const compile = (gl, type, src) => {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
};

const startSwarm = (canvas, gl) => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const orb = new Float32Array(COUNT * 4);
  const misc = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    const r = SHELLS[i % SHELLS.length] + (Math.random() + Math.random() - 1) * 0.05;
    orb.set([r, Math.acos(2 * Math.random() - 1), Math.random() * Math.PI * 2, Math.random() * Math.PI * 2], i * 4);
    misc.set([0.09 / r ** 1.5 * (Math.random() < 0.5 ? -1 : 1), 1.2 + Math.random() * 1.6], i * 2);
  }

  const attrib = (name, data, size) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  attrib('a_orb', orb, 4);
  attrib('a_misc', misc, 2);

  const uniform = name => gl.getUniformLocation(prog, name);
  const [uT, uScale, uDpr] = ['u_t', 'u_scale', 'u_dpr'].map(uniform);
  gl.uniform1f(uniform('u_alpha'), 0.3);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const t0 = performance.now();

  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, reduce.matches ? 0 : ((performance.now() - t0) / 1000) % 10000);
    gl.drawArrays(gl.POINTS, 0, COUNT);
  };

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const w = Math.round(innerWidth * dpr);
    const h = Math.round(innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    const scroll = document.querySelector('.scroll');
    const half = Math.min(scroll.clientWidth / 2 - 48, innerHeight / 2 - 24);
    const R = Math.max(40, half / 1.5) * dpr;
    gl.uniform2f(uScale, R / (w / 2), R / (h / 2));
    gl.uniform1f(uDpr, dpr);
    draw();
  };

  const frame = () => {
    draw();
    requestAnimationFrame(frame);
  };

  addEventListener('resize', resize);
  resize();
  if (!reduce.matches) requestAnimationFrame(frame);
};

const canvas = document.getElementById('swarm');
const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
if (gl) startSwarm(canvas, gl);
