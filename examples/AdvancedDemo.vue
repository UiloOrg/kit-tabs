<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'usage', label: '用法' },
  { key: 'api', label: 'API' },
  { key: 'changelog', label: '更新日志' },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card" fill-screen animated>
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：支持键盘左右方向键切换。</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
