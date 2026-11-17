<script setup lang="ts">
import { useComponentSize, useUiloConfig } from '@uilo/kit-config';
import { useControllableState } from '@uilo/kit-use-controllable-state';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

import type { Emits, Props, Slots, TabItem } from './tabs.types';

const props = withDefaults(defineProps<Props>(), {
  type: 'line',
  sticky: false,
  stickyOffset: 0,
  showAll: false,
  animated: false,
  fillScreen: false,
  tabAutoWidth: false,
  scrollspy: false,
  duration: 250,
});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md']);
const config = useUiloConfig();
defineSlots<Slots>();

const uid = useId();
const listRef = ref<HTMLElement | null>(null);
const tabRefs = ref<HTMLElement[]>([]);
const overflowing = ref(false);
const expanded = ref(false);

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
const labels = computed(() => config.value.locale.tabs);
const stickyOffsetPx = computed(() =>
  typeof props.stickyOffset === 'number' ? `${props.stickyOffset}px` : props.stickyOffset,
);
const prefersReducedMotion = ref(false);
const transitionDuration = computed(() =>
  props.animated && !prefersReducedMotion.value ? props.duration : 0,
);

const panelId = (key: string): string => `uilo-tab-panel-${uid}-${key}`;
const tabId = (key: string): string => `uilo-tab-${uid}-${key}`;

const findPanel = (key: string): HTMLElement | null =>
  document.getElementById(panelId(key)) ??
  document.querySelector<HTMLElement>(`[data-uilo-tab-panel="${key}"]`);

const syncOverflow = (): void => {
  if (!listRef.value) return;
  overflowing.value = listRef.value.scrollWidth > listRef.value.clientWidth + 1;
};

const toggleShowAll = (): void => {
  expanded.value = !expanded.value;
  emit('show-all-change', expanded.value);
  void nextTick(syncOverflow);
};

const select = (tab: TabItem): void => {
  if (tab.disabled || tab.key === activeKey.value) return;
  setState(tab.key);
  if (!props.scrollspy || typeof document === 'undefined') return;
  const panel = findPanel(tab.key);
  if (panel) {
    panel.scrollIntoView({
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
      block: 'start',
    });
    if (stickyOffsetPx.value !== '0px') {
      window.scrollBy({ top: -Number.parseInt(stickyOffsetPx.value, 10) || 0 });
    }
  }
  emit('scroll', tab.key);
};

const enabledTabs = computed(() =>
  props.tabs.map((tab, index) => ({ tab, index })).filter(({ tab }) => !tab.disabled),
);

const onKeydown = (event: KeyboardEvent, index: number): void => {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  if (enabledTabs.value.length === 0) return;
  const current = enabledTabs.value.findIndex((item) => item.index === index);
  let next = current;
  if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = enabledTabs.value.length - 1;
  else if (event.key === 'ArrowLeft') {
    next = (current - 1 + enabledTabs.value.length) % enabledTabs.value.length;
  } else next = (current + 1) % enabledTabs.value.length;
  const target = enabledTabs.value[next];
  if (!target) return;
  select(target.tab);
  tabRefs.value[target.index]?.focus();
};

const setTabRef = (element: Element | null, index: number): void => {
  if (element instanceof HTMLElement) tabRefs.value[index] = element;
};

let scrollFrame = 0;
const onScroll = (): void => {
  if (!props.scrollspy || scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    const offset = Number.parseInt(stickyOffsetPx.value, 10) || 0;
    let current: string | null = null;
    for (const tab of props.tabs) {
      const panel = findPanel(tab.key);
      if (!panel) continue;
      if (panel.getBoundingClientRect().top - offset <= 1) current = tab.key;
    }
    if (current && current !== activeKey.value) {
      setState(current);
      emit('scroll', current);
    }
  });
};

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  if (typeof window !== 'undefined') {
    prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  syncOverflow();
  if (typeof ResizeObserver !== 'undefined' && listRef.value) {
    resizeObserver = new ResizeObserver(syncOverflow);
    resizeObserver.observe(listRef.value);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  window.removeEventListener('scroll', onScroll);
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
});

watch(
  () => props.tabs,
  () => void nextTick(syncOverflow),
  { deep: true },
);
</script>

<template>
  <div
    class="u-tabs"
    :class="[
      `u-tabs--${size}`,
      `u-tabs--${type}`,
      {
        'u-tabs--sticky': sticky,
        'u-tabs--fill': fillScreen,
        'u-tabs--auto-width': tabAutoWidth,
        'u-tabs--expanded': expanded,
      },
    ]"
    :style="{
      ...(sticky ? { '--u-tabs-sticky-offset': stickyOffsetPx } : {}),
      '--u-tabs-duration': `${transitionDuration}ms`,
    }"
  >
    <div class="u-tabs__header">
      <div ref="listRef" class="u-tabs__list" role="tablist">
        <button
          v-for="(tab, index) in tabs"
          :id="tabId(tab.key)"
          :key="tab.key"
          :ref="(element) => setTabRef(element as Element | null, index)"
          type="button"
          role="tab"
          class="u-tabs__tab"
          :class="{ 'is-active': tab.key === activeKey }"
          :aria-selected="tab.key === activeKey"
          :aria-controls="panelId(tab.key)"
          :aria-disabled="tab.disabled || undefined"
          :tabindex="tab.key === activeKey ? 0 : -1"
          :disabled="tab.disabled"
          @click="select(tab)"
          @keydown="onKeydown($event, index)"
        >
          <span v-if="type === 'icon'" class="u-tabs__icon">
            <slot name="icon" :tab="tab">{{ tab.label }}</slot>
          </span>
          <span v-else class="u-tabs__label">{{ tab.label }}</span>
          <span v-if="tab.key === activeKey" class="u-tabs__line">
            <slot name="line" :tab="tab" />
          </span>
        </button>
      </div>
      <button
        v-if="showAll && overflowing && !tabAutoWidth"
        type="button"
        class="u-tabs__show-all"
        :aria-expanded="expanded"
        @click="toggleShowAll"
      >
        <slot name="show-all" :expanded="expanded">{{
          expanded ? labels.showLess : labels.showAll
        }}</slot>
      </button>
    </div>
    <Transition name="u-tabs-panel" :duration="transitionDuration">
      <div
        v-if="activeTab"
        :id="panelId(activeTab.key)"
        :key="activeTab.key"
        class="u-tabs__panel"
        role="tabpanel"
        :data-uilo-tab-panel="activeTab.key"
        :aria-labelledby="tabId(activeTab.key)"
        :tabindex="0"
      >
        <slot :tab="activeTab" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.u-tabs {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: var(--uilo-space-4);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  color: var(--uilo-color-text-primary);
}

.u-tabs__header {
  display: flex;
  gap: var(--uilo-space-2);
  align-items: center;
  min-width: 0;
}

.u-tabs__list {
  display: flex;
  flex: 1;
  gap: var(--uilo-space-1);
  min-width: 0;
  overflow-x: auto;
  border-bottom: 1px solid var(--uilo-color-border-default);
  scrollbar-width: none;
}

.u-tabs__list::-webkit-scrollbar {
  display: none;
}

.u-tabs--fill .u-tabs__tab {
  flex: 1;
  justify-content: center;
}

.u-tabs--auto-width .u-tabs__list {
  flex-wrap: wrap;
  overflow-x: visible;
}

.u-tabs--expanded .u-tabs__list {
  flex-wrap: wrap;
  overflow-x: visible;
}

.u-tabs--sticky .u-tabs__header {
  position: sticky;
  top: var(--u-tabs-sticky-offset, 0);
  z-index: 2;
  background: var(--uilo-color-surface-sunken, var(--uilo-color-surface-primary));
}

.u-tabs__tab {
  position: relative;
  display: inline-flex;
  gap: var(--uilo-space-1);
  align-items: center;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-muted);
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
}

.u-tabs__tab:hover:not(:disabled) {
  color: var(--uilo-color-text-primary);
}

.u-tabs__tab.is-active {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-tabs__line {
  position: absolute;
  right: var(--uilo-space-2);
  bottom: -1px;
  left: var(--uilo-space-2);
  height: 2px;
  background: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  content: '';
}

.u-tabs--card .u-tabs__list {
  gap: var(--uilo-space-2);
  border-bottom: 0;
}

.u-tabs--card .u-tabs__tab {
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.u-tabs--card .u-tabs__tab.is-active {
  background: var(--uilo-color-surface-primary);
  border-color: var(--uilo-color-action-primary);
}

.u-tabs--card .u-tabs__line {
  display: none;
}

.u-tabs--icon .u-tabs__list {
  border-bottom: 0;
}

.u-tabs--icon .u-tabs__tab {
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-2);
}

.u-tabs--icon .u-tabs__line {
  display: none;
}

.u-tabs__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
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

.u-tabs__show-all {
  flex-shrink: 0;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 0;
  background: transparent;
  color: var(--uilo-color-action-primary);
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
}

.u-tabs__panel {
  min-width: 0;
}

.u-tabs__panel:focus-visible {
  outline: 2px solid var(--uilo-color-action-primary);
  outline-offset: 2px;
}

.u-tabs-panel-enter-active,
.u-tabs-panel-leave-active {
  transition:
    opacity var(--u-tabs-duration, 250ms) ease,
    transform var(--u-tabs-duration, 250ms) ease;
}

.u-tabs-panel-enter-from,
.u-tabs-panel-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

@media (prefers-reduced-motion: reduce) {
  .u-tabs-panel-enter-active,
  .u-tabs-panel-leave-active {
    transition: none;
  }
}
</style>
