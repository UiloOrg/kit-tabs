<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = Array.from({ length: 12 }, (_, index) => ({
  key: `tab-${index + 1}`,
  label: `Category ${index + 1}`,
}));

const active = ref('tab-1');
</script>

<template>
  <div class="demo-narrow">
    <UTabs v-model="active" :tabs="tabs" show-all>
      <template #default="{ tab }">
        <p class="demo-panel">{{ tab.label }} panel.</p>
      </template>
    </UTabs>
  </div>
</template>

<style scoped>
.demo-narrow {
  width: min(100%, var(--uilo-size-320));
}

.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
