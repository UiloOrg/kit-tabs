<script setup lang="ts">
import { UTabs } from '@uilo/kit-tabs';

const tabs = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
];
</script>

<template>
  <UTabs model-value="overview" :tabs="tabs">
    <template #default="{ tab }">
      <p class="gallery-panel">{{ tab.label }}内容</p>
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
