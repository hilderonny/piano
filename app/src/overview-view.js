// All lessons with their stars; the next one to play stands out.
import { computed } from './vendor/vue.esm-browser.prod.js';
import { LESSONS } from './lessons.js';
import { isUnlocked, nextLesson, starsOf } from './progress.js';
import { StarRow } from './star-row.js';

export const OverviewView = {
  components: { StarRow },
  props: { progress: { type: Object, required: true } },
  emits: ['lesson', 'posture', 'test'],
  setup(props) {
    const tiles = computed(() => {
      const next = nextLesson(props.progress);
      return LESSONS.map(({ title }, index) => ({
        index,
        title,
        stars: starsOf(props.progress, index),
        state: index === next ? 'next' : isUnlocked(props.progress, index) ? 'done' : 'locked',
      }));
    });
    return { tiles };
  },
  template: `
    <div class="overview">
      <div class="top">
        <h1>Deine Lektionen</h1>
        <div class="links">
          <button type="button" @click="$emit('posture')">Haltung</button>
          <button type="button" @click="$emit('test')">Mikrofon testen</button>
        </div>
      </div>
      <div class="path">
        <button v-for="tile in tiles" :key="tile.index" type="button" class="tile" :class="tile.state" :disabled="tile.state === 'locked'" @click="$emit('lesson', tile.index)">
          <b>{{ tile.index + 1 }}</b>
          <span>{{ tile.title }}</span>
          <div class="foot">
            <StarRow v-if="tile.state === 'done'" :count="tile.stars" />
            <template v-else>{{ tile.state === 'next' ? 'Starten' : 'Gesperrt' }}</template>
          </div>
        </button>
      </div>
    </div>`,
};
