<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabItem } from '@uilo/kit-tabs';

const active = ref('overview');
const tabs: TabItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'billing', label: 'Billing' },
];
</script>

<template>
  <div class="tabs-features">
    <UTabs
      v-model="active"
      :tabs="tabs"
      size="sm"
      sticky
      :sticky-offset="8"
      tab-auto-width
      :scrollspy="true"
      :duration="200"
    >
      <template #default="{ tab }">
        <p class="tabs-features__panel">{{ tab.label }} panel content</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.tabs-features {
  min-height: var(--uilo-size-160);
}

.tabs-features__panel {
  margin: 0;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-secondary);
}
</style>
