import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import AdvancedDemo from '../../examples/AdvancedDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import OverflowDemo from '../../examples/OverflowDemo.vue';

import TabsCoverageDemo from './TabsCoverageDemo.vue';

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

if (new URLSearchParams(window.location.search).has('coverage')) {
  const container = document.createElement('div');
  container.id = 'tabs-coverage';
  document.body.appendChild(container);
  createApp(TabsCoverageDemo).mount(container);
}
