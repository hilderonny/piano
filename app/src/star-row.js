export const StarRow = {
  props: { count: { type: Number, required: true } },
  template: `<div class="stars" role="img" :aria-label="count + ' von 3 Sternen'">{{ '★'.repeat(count) }}<i>{{ '★'.repeat(3 - count) }}</i></div>`,
};
