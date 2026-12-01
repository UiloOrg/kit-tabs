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
  <UTabs v-model="active" :tabs="tabs" type="card" animated centered :tab-gap="20">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：支持键盘左右方向键切换。</p>
    </template>
    <template #actions>
      <span class="demo-actions">帮助</span>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4) 0;
}

.demo-actions {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}
</style>
