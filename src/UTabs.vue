<script setup lang="ts">
import { useControllableState } from '@uilo/kit-use-controllable-state';
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Emits, Props, Slots, TabItem } from './tabs.types';

const props = withDefaults(defineProps<Props>(), {});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md']);
defineSlots<Slots>();

const fallback = props.tabs.find((tab) => !tab.disabled)?.key ?? '';
const { state: activeKey, setState } = useControllableState<string>({
  value: computed(() => props.modelValue),
  defaultValue: fallback,
  onChange: (key) => {
    emit('update:modelValue', key);
    emit('change', key);
  },
});

const activeTab = computed(() => props.tabs.find((tab) => tab.key === activeKey.value));

const select = (tab: TabItem): void => {
  if (tab.disabled || tab.key === activeKey.value) return;
  setState(tab.key);
};
</script>

<template>
  <div class="u-tabs" :class="`u-tabs--${size}`">
    <div class="u-tabs__list" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="u-tabs__tab"
        :class="{ 'is-active': tab.key === activeKey }"
        :aria-selected="tab.key === activeKey"
        :disabled="tab.disabled"
        @click="select(tab)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div v-if="activeTab" class="u-tabs__panel" role="tabpanel">
      <slot :tab="activeTab" />
    </div>
  </div>
</template>

<style scoped>
.u-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  color: var(--uilo-color-text-primary);
}

.u-tabs__list {
  display: flex;
  gap: var(--uilo-space-1);
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.u-tabs__tab {
  position: relative;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-muted);
  font: inherit;
  cursor: pointer;
  white-space: nowrap;
}

.u-tabs__tab:hover:not(:disabled) {
  color: var(--uilo-color-text-primary);
}

.u-tabs__tab.is-active {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-tabs__tab.is-active::after {
  position: absolute;
  right: var(--uilo-space-2);
  bottom: -1px;
  left: var(--uilo-space-2);
  height: 2px;
  background: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  content: '';
}

.u-tabs__tab:disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
  opacity: 0.5;
}

.u-tabs--sm .u-tabs__tab {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.u-tabs__panel {
  min-width: 0;
}
</style>
