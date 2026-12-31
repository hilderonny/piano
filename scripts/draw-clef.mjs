// Computes the outline of the treble clef (own drawing, variable stroke width) and prints the SVG path for app/src/note-staff.js.
// Units: 1 = distance of two staff lines; origin = G line; y grows upwards. Each row: x, y, half stroke width.
const POINTS = [
  [0.12, -0.5, 0.03], [-0.3, -0.25, 0.1], [-0.36, 0.25, 0.14], [0.12, 0.62, 0.17], [0.72, 0.3, 0.19], [0.85, -0.3, 0.15],
  [0.5, -0.85, 0.08], [-0.1, -0.98, 0.07], [-0.8, -0.62, 0.13], [-1.12, 0.12, 0.2], [-0.92, 0.95, 0.2], [-0.35, 1.7, 0.16],
  [0.3, 2.4, 0.14], [0.6, 3.1, 0.14], [0.56, 3.8, 0.12], [0.32, 4.2, 0.05], [0.02, 3.8, 0.06], [-0.1, 3.1, 0.07],
  [0.02, 2.2, 0.07], [0.22, 1, 0.07], [0.42, -0.3, 0.07], [0.56, -1.3, 0.07], [0.5, -2.05, 0.09], [0.1, -2.5, 0.08], [-0.35, -2.4, 0.06],
];
const SCALE = 14;
const DOT = [-0.28, -2.08, 0.34];

const spline = (p0, p1, p2, p3, t) =>
  p1.map((_, i) => 0.5 * (2 * p1[i] + (p2[i] - p0[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t * t + (3 * p1[i] - p0[i] - 3 * p2[i] + p3[i]) * t ** 3));
const line = [];
for (let i = 0; i < POINTS.length - 1; i++) {
  for (let t = 0; t < 1; t += 0.2) line.push(spline(POINTS[Math.max(0, i - 1)], POINTS[i], POINTS[i + 1], POINTS[Math.min(POINTS.length - 1, i + 2)], t));
}
line.push(POINTS.at(-1));
const sides = [[], []];
line.forEach(([x, y, w], i) => {
  const [ax, ay] = line[Math.max(0, i - 1)];
  const [bx, by] = line[Math.min(line.length - 1, i + 1)];
  const length = Math.hypot(bx - ax, by - ay);
  const [nx, ny] = [(-(by - ay) / length) * w, ((bx - ax) / length) * w];
  sides[0].push([x + nx, y + ny]);
  sides[1].unshift([x - nx, y - ny]);
});
const f = (v) => +(v * SCALE).toFixed(1);
const [dx, dy, r] = DOT.map((v) => v * SCALE);
console.log(
  `M${sides.flat().map(([x, y]) => `${f(x)} ${f(-y)}`).join('L')}Z` +
    `M${(dx - r).toFixed(1)} ${(-dy).toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(-2 * r).toFixed(1)} 0Z`,
);
