// A closed tube swept around a trefoil. The second surface coordinate
// follows the circumference so the brushed-metal grooves follow the curve.
const vertex = `#version 300 es
in vec3 position;
in vec3 normal;
in vec2 uv;
uniform vec3 angles;
uniform vec3 framing;
out vec3 N;
out vec3 P;
out vec2 surface;
mat2 turn(float a) {
  float s=sin(a), c=cos(a);
  return mat2(c,s,-s,c);
}
vec3 rotate(vec3 p) {
  p.xy=turn(angles.z)*p.xy;
  p.yz=turn(angles.x)*p.yz;
  p.xz=turn(angles.y)*p.xz;
  return p;
}
void main() {
  P=rotate(position);
  N=rotate(normal);
  surface=uv;
  gl_Position=vec4((P.xy-framing.xy)*framing.z,-P.z*.15,1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 N;
in vec3 P;
in vec2 surface;
out vec4 color;
float band(float x,float width) { return exp(-x*x/(width*width)); }
float grain(float x) {
  return sin(x)*max(0.,1.-abs(fwidth(x))*.20);
}
void main() {
  vec3 n=normalize(N);
  float u=surface.x, v=surface.y;
  float f=v+.045*sin(3.*u)+.021*sin(2.*v+5.*u);
  float stria=grain(74.*f)+.55*grain(121.*f+4.*sin(7.*v))+.34*grain(167.*f);
  float broad=sin(19.*f+sin(4.*u))*.5+.5;
  vec3 eye=normalize(vec3(-P.xy*.045,1.));
  vec3 r=reflect(-eye,n);
  float rim=pow(1.-max(dot(n,eye),0.),2.);
  float a=dot(r,normalize(vec3(.48,.78,.33)))+.12*sin(P.x*1.8+P.z)+.055*stria;
  float b=dot(r,normalize(vec3(-.8,.28,.6)))+.12*cos(P.y*2.)+.035*stria;
  float c=r.y+.17*r.x+.12*sin(2.*P.z)+.024*stria;
  vec3 blue=vec3(.045,.19,1.);
  vec3 violet=vec3(.47,.105,1.);
  vec3 ice=vec3(.82,.91,1.);
  vec3 metal=mix(blue,violet,smoothstep(-.6,.9,sin(u*3.+r.x*1.7+P.y*.6)));
  vec3 light=vec3(.009,.012,.034)+metal*.065;
  light+=metal*(.94*band(a-.25,.29)+.65*band(c+.54,.18));
  light+=blue*(.68*band(b+.28,.22)+.72*band(c-.64,.14));
  light+=violet*.6*band(a+.54,.14);
  light+=ice*(.92*band(b-.52,.085)+.68*band(c-.77,.05)+.18*band(a+.69,.04));
  light+=ice*(.65*band(b-.49,.022)+.22*band(a-.41,.025));
  light*=.38+.46*broad+.56*stria;
  light+=rim*(.21*metal+.3*ice*band(r.x+.1,.45));
  light+=ice*.19*pow(max(0.,stria),3.)*band(b-.5,.18);
  light*=.32+.75*smoothstep(-1.6,1.2,P.z);
  color=vec4(pow(max(light,vec3(0.)),vec3(1.05)),1.);
}`;

const TAU = Math.PI * 2;
const rings = 240,
  sides = 80,
  radius = 0.69;
const { sin, cos, hypot } = Math;

function geometry() {
  const vertices = new Float32Array((rings + 1) * (sides + 1) * 8);
  const indices = new Uint16Array(rings * sides * 6);
  const centers: number[][] = [];
  let v = 0,
    k = 0;
  for (let i = 0; i <= rings; i++) {
    const t = (TAU * i) / rings;
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -1.22 * sin(3 * t);
    centers.push([x, y, z]);
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3.66 * cos(3 * t);
    const h = hypot(dx, dy),
      length = hypot(h, dz);
    for (let j = 0; j <= sides; j++) {
      const a = (TAU * j) / sides;
      const nx = (-dy * cos(a) - ((dx * dz) / length) * sin(a)) / h;
      const ny = (dx * cos(a) - ((dy * dz) / length) * sin(a)) / h;
      const nz = (h / length) * sin(a);
      vertices.set(
        [x + radius * nx, y + radius * ny, z + radius * nz, nx, ny, nz, t, a],
        v,
      );
      v += 8;
      if (i < rings && j < sides) {
        const p = i * (sides + 1) + j,
          q = p + sides + 1;
        indices.set([p, p + 1, q, q, p + 1, q + 1], k);
        k += 6;
      }
    }
  }
  return { vertices, indices, centers };
}

export function createKnot(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  const buffers: WebGLBuffer[] = [];
  const dispose = () => {
    buffers.forEach((b) => gl.deleteBuffer(b));
    gl.deleteProgram(program);
  };
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      dispose();
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }
  gl.useProgram(program);
  const { vertices, indices, centers } = geometry();
  for (const [target, data] of [
    [gl.ARRAY_BUFFER, vertices],
    [gl.ELEMENT_ARRAY_BUFFER, indices],
  ] as const) {
    const buffer = gl.createBuffer();
    if (!buffer) {
      dispose();
      return null;
    }
    buffers.push(buffer);
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
  }
  for (const [name, size, offset] of [
    ["position", 3, 0],
    ["normal", 3, 12],
    ["uv", 2, 24],
  ] as const) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  const angles = gl.getUniformLocation(program, "angles");
  const framing = gl.getUniformLocation(program, "framing");
  return {
    dispose,
    draw(pitch: number, yaw: number) {
      // Fit the projected centerline and tube radius at every viewing angle.
      const roll = 0.74;
      const cr = cos(roll),
        sr = sin(roll),
        cx = cos(pitch),
        sx = sin(pitch),
        cy = cos(yaw),
        sy = sin(yaw);
      let left = Infinity,
        right = -Infinity,
        top = -Infinity,
        bottom = Infinity;
      for (const [x, y, z] of centers) {
        const a = x * cr - y * sr,
          b = x * sr + y * cr;
        const px = a * cy - (b * sx + z * cx) * sy,
          py = b * cx - z * sx;
        left = Math.min(left, px);
        right = Math.max(right, px);
        top = Math.max(top, py);
        bottom = Math.min(bottom, py);
      }
      const span = Math.max(right - left, top - bottom) + 2 * radius;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(angles, pitch, yaw, roll);
      gl.uniform3f(
        framing,
        (left + right) / 2,
        (top + bottom) / 2,
        1.91 / span,
      );
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}
