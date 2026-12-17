<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'usage', label: '用量' },
  { key: 'api', label: '接口' },
  { key: 'archived', label: '归档', disabled: true },
];
const sections = tabs.filter((tab) => !tab.disabled);
const active = ref('overview');
const events = ref('');
const exposed = ref('');
const mounted = ref(true);
const tabsRef = ref<InstanceType<typeof UTabs> | null>(null);

const append = (entry: string): void => {
  events.value = events.value ? `${events.value};${entry}` : entry;
};
const onChange = (key: string): void => append(`change:${key}`);
const onScroll = (key: string): void => append(`scroll:${key}`);
const readExposed = (): void => {
  const instance = tabsRef.value;
  const rootClass = instance?.root?.className ?? 'none';
  const stickyName = instance?.subComponents.sticky ? 'sticky' : 'none';
  exposed.value = `${rootClass}|${stickyName}`;
};
const toggleMounted = (): void => {
  mounted.value = !mounted.value;
};
</script>

<template>
  <div class="coverage-tabs">
    <UTabs
      v-if="mounted"
      ref="tabsRef"
      v-model="active"
      :tabs="tabs"
      sticky
      :sticky-offset="8"
      :scrollspy="true"
      :animated="true"
      :duration="300"
      @change="onChange"
      @scroll="onScroll"
    >
      <template #default="{ tab }">
        <p class="coverage-tabs__content">{{ tab.label }} 内置面板</p>
      </template>
    </UTabs>
    <p class="coverage-tabs__events">{{ events }}</p>
    <p class="coverage-tabs__exposed">{{ exposed }}</p>
    <button id="tabs-read-exposed" type="button" @click="readExposed">读取实例</button>
    <button id="tabs-toggle-mounted" type="button" @click="toggleMounted">卸载切换</button>
    <section
      v-for="tab in sections"
      :key="tab.key"
      class="coverage-tabs__section"
      :data-uilo-tab-panel="tab.key"
    >
      <h3>{{ tab.label }} 外部区块</h3>
    </section>
    <div class="coverage-tabs__spacer" aria-hidden="true" />
  </div>
</template>

<style scoped>
.coverage-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: min(100%, var(--uilo-size-480));
}

.coverage-tabs__content,
.coverage-tabs__events,
.coverage-tabs__exposed {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
}

.coverage-tabs__section {
  display: flex;
  min-height: var(--uilo-size-240);
  align-items: flex-start;
  padding: var(--uilo-space-4);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
}

.coverage-tabs__spacer {
  min-height: 100vh;
}
</style>
