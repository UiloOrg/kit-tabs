<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
  { key: 'settings', label: '设置' },
  { key: 'archived', label: '已归档', disabled: true },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：当前激活项为 {{ tab.key }}。</p>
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
