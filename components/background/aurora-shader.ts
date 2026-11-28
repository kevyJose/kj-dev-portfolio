// GLSL for the hero aurora. WebGL 1 for the widest device support.
// One oversized triangle covers the screen; all the work is in the fragment shader.

export const vertexShader = /* glsl */ `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const fragmentShader = /* glsl */ `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_colorA;
uniform vec3 u_colorB;
uniform vec3 u_colorC;
uniform float u_intensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Smooth value noise.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Weight of one ribbon of light at this pixel.
// base: resting height, tilt: diagonal slope, amp: wave height, freq: wave length,
// speed and phase: motion, width: thickness.
float ribbon(vec2 uv, float t, float base, float tilt, float amp, float freq, float speed, float phase, float width) {
  float x = uv.x;
  float centre = base
    + tilt * (x - 0.8)
    + amp * sin(x * freq + t * speed + phase)
    + amp * 0.45 * sin(x * freq * 2.1 - t * speed * 1.4 + phase * 1.7)
    + (noise(vec2(x * 1.3 + phase, t * 0.15)) - 0.5) * 0.12;
  float d = abs(uv.y - centre);
  float core = exp(-pow(d / width, 2.0));
  float halo = exp(-d / (width * 3.0)) * 0.22;
  // Faint vertical curtains, the classic aurora texture.
  float curtain = 0.75 + 0.25 * noise(vec2(x * 9.0 + phase * 3.0, t * 0.35));
  // Upper edge of each ribbon fades more softly than the lower edge.
  float tail = uv.y > centre ? exp(-(uv.y - centre) / (width * 2.2)) : 1.0;
  return (core + halo) * curtain * mix(0.6, 1.0, tail);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  float w1 = ribbon(p, t, 0.74, 0.10, 0.07, 1.6, 0.22, 0.0, 0.035);
  float w2 = ribbon(p, t, 0.50, 0.16, 0.10, 1.1, 0.16, 2.4, 0.05);
  float w3 = ribbon(p, t, 0.27, 0.12, 0.06, 2.0, 0.28, 4.1, 0.028);

  vec3 colour = u_colorA * w1 + u_colorB * w2 + u_colorC * w3;
  float weight = w1 + w2 + w3;
  colour /= max(weight, 0.0001);

  // Soft-clip so overlapping ribbons glow rather than blow out.
  float alpha = 1.0 - exp(-weight * u_intensity);

  // Fade out towards the bottom of the hero and slightly at the very top.
  alpha *= smoothstep(0.02, 0.38, uv.y) * smoothstep(1.08, 0.75, uv.y);

  // Tiny dither to hide gradient banding.
  alpha += (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0;
  alpha = clamp(alpha, 0.0, 1.0);

  // Premultiplied alpha: the page background shows through the canvas.
  gl_FragColor = vec4(colour * alpha, alpha);
}
`;

export type AuroraPalette = {
  colorA: [number, number, number];
  colorB: [number, number, number];
  colorC: [number, number, number];
  intensity: number;
};

export const auroraPalettes: Record<"dark" | "light", AuroraPalette> = {
  dark: {
    colorA: [0.4, 0.3, 1.0], // indigo
    colorB: [0.14, 0.42, 1.0], // electric blue
    colorC: [0.25, 0.78, 1.0], // cyan highlight
    intensity: 0.9,
  },
  light: {
    colorA: [0.42, 0.4, 0.98],
    colorB: [0.3, 0.55, 1.0],
    colorC: [0.4, 0.78, 1.0],
    intensity: 0.55,
  },
};
