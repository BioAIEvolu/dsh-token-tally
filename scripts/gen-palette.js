// Generate OKLCH→Hex palette for chroma 0.22-0.26
const oklch = [
  [65, 0.24, 285], // c1 purple
  [65, 0.24, 300], // c2 purple-magenta
  [65, 0.25, 250], // c3 blue
  [65, 0.25, 220], // c4 sky blue
  [65, 0.25, 200], // c5 cyan-blue
  [65, 0.24, 180], // c6 cyan
  [65, 0.24, 145], // c7 cyan-green
  [65, 0.25, 125], // c8 green
  [65, 0.26, 100], // c9 yellow-green
  [65, 0.26, 75],  // c10 yellow-orange
  [65, 0.24, 40],  // c11 orange
  [65, 0.23, 20]   // c12 red-orange
];

function oklchToHex(l, c, h) {
  // Step 1: OKLCH→OKLab (polar → cartesian)
  const L = l / 100;
  const a = c * Math.cos(h * Math.PI / 180);
  const b = c * Math.sin(h * Math.PI / 180);
  
  // Step 2: OKLab→linear RGB (via OKLab inverse transform)
  // OKLab uses a cone-response LMS intermediate; reverse it:
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  
  // Cube the LMS values to get linear LMS
  const l_lin = l_ * l_ * l_;
  const m_lin = m_ * m_ * m_;
  const s_lin = s_ * s_ * s_;
  
  // LMS→linear RGB (D65 white point, sRGB primaries)
  const r_lin = +4.0767416621 * l_lin - 3.3077115913 * m_lin + 0.2309699292 * s_lin;
  const g_lin = -1.2684380046 * l_lin + 2.6097574011 * m_lin - 0.3413193965 * s_lin;
  const b_lin = -0.0041960863 * l_lin - 0.7034186147 * m_lin + 1.7076147010 * s_lin;
  
  // Step 3: linear RGB→sRGB (gamma correction)
  const toSRGB = v => {
    if (v <= 0.0031308) return v * 12.92;
    return 1.055 * Math.pow(v, 1/2.4) - 0.055;
  };
  
  // Clamp to [0,1] before gamma, then scale to [0,255]
  const r = Math.round(toSRGB(Math.max(0, Math.min(1, r_lin))) * 255);
  const g = Math.round(toSRGB(Math.max(0, Math.min(1, g_lin))) * 255);
  const b_rgb = Math.round(toSRGB(Math.max(0, Math.min(1, b_lin))) * 255);
  
  return '#' + [r, g, b_rgb].map(x => x.toString(16).padStart(2, '0').toUpperCase()).join('');
}

const palette = oklch.map(([l, c, h], i) => `--mca-c${i+1}:${oklchToHex(l, c, h)}`).join(';');
console.log(palette);
