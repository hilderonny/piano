// How to hold the hand; shown at the first start and from the overview.
const TIPS = [[33, 168], [99, 104], [165, 88], [231, 102], [297, 136]].map(([x, y], i) => ({ x, y, number: i + 1 }));
const KNUCKLES = [[92, 300], [122, 262], [166, 256], [210, 262], [250, 280]];
const FINGERS = TIPS.map(({ x, y }, i) => ({ d: `M${x} ${y}L${KNUCKLES[i].join(' ')}`, width: i === 4 ? 36 : 42 }));
// Drawn twice: the wider, darker layer becomes the outline.
const LAYERS = [{ color: '#8C938F', grow: 3 }, { color: '#E3E7E3', grow: 0 }];

export const PostureView = {
  emits: ['done'],
  setup: () => ({ TIPS, FINGERS, LAYERS }),
  template: `
    <div class="posture">
      <div>
        <h1>So liegt deine Hand richtig</h1>
        <ul>
          <li>Sitz aufrecht, die Schultern sind locker.</li>
          <li>Runde die Finger, als würdest du einen Ball halten.</li>
          <li>Jeder Finger bleibt auf seiner Taste. Der Daumen hat die Nummer 1 und liegt auf dem C.</li>
        </ul>
        <button type="button" @click="$emit('done')">Los geht’s</button>
      </div>
      <svg viewBox="0 0 330 300" role="img" aria-label="Rechte Hand auf den Tasten C bis G, die Finger sind von 1 bis 5 nummeriert">
        <rect width="330" height="7" fill="var(--felt)" />
        <rect v-for="i in 5" :key="i" :x="(i - 1) * 66 + 1" y="7" width="64" height="176" fill="var(--white-key)" stroke="var(--line)" />
        <rect v-for="i in [1, 2, 4]" :key="'b' + i" :x="i * 66 - 19" y="7" width="38" height="66" rx="3" fill="var(--black-key)" />
        <g v-for="layer in LAYERS" :key="layer.color" :stroke="layer.color" stroke-linecap="round" stroke-linejoin="round">
          <path v-for="finger in FINGERS" :key="finger.d" :d="finger.d" :stroke-width="finger.width + layer.grow" />
          <path d="M112 266h132l-6 60H108z" :fill="layer.color" :stroke-width="30 + layer.grow" />
        </g>
        <g v-for="tip in TIPS" :key="tip.number">
          <circle :cx="tip.x" :cy="tip.y" r="15" fill="var(--accent)" />
          <text :x="tip.x" :y="tip.y + 6" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">{{ tip.number }}</text>
        </g>
      </svg>
    </div>`,
};
