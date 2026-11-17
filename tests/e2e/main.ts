import { createApp } from 'vue';

import AdvancedDemo from '../../examples/AdvancedDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import OverflowDemo from '../../examples/OverflowDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['advanced', AdvancedDemo],
  ['overflow', OverflowDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
