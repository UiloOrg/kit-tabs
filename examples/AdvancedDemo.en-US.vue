<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'api', label: 'API' },
  { key: 'changelog', label: 'Changelog' },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card" animated centered :tab-gap="20">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel: arrow keys switch tabs.</p>
    </template>
    <template #actions>
      <span class="demo-actions">Help</span>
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
