<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'detail', label: 'Details' },
  { key: 'params', label: 'Params' },
  { key: 'review', label: 'Reviews' },
];

const active = ref('detail');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card-border">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel: header and content share one bordered frame.</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
