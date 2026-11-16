<script setup lang="ts">
import { UTabs } from '@uilo/kit-tabs';

const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'versions', label: 'Versions' },
];
</script>

<template>
  <UTabs model-value="overview" :tabs="tabs">
    <template #default="{ tab }">
      <p class="gallery-panel">{{ tab.label }} content</p>
    </template>
  </UTabs>
</template>

<style scoped>
.gallery-panel {
  margin: 0;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  font-size: var(--uilo-font-size-12);
}
</style>
