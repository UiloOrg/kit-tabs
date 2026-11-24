<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'detail', label: '详情' },
  { key: 'params', label: '参数' },
  { key: 'review', label: '评价' },
];

const active = ref('detail');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card-border">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：整体带边框的头尾一体形态。</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
