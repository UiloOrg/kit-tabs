<script lang="ts">
import type { StickyEmits, StickyExpose, StickyProps } from '@uilo/kit-sticky';
import type { EventHandlers } from '@uilo/kit-sub-components';

/**
 * 内部吸顶配置。
 * @en Internal sticky configuration.
 */
export interface TabsStickyPart {
  /**
   * 吸顶 props；`offsetTop`、`disabled` 由标签页接管。
   * @en Sticky props; `offsetTop` and `disabled` are controlled by tabs.
   */
  props?: Partial<StickyProps>;
  /**
   * 吸顶事件。
   * @en Sticky events.
   */
  events?: EventHandlers<StickyEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部吸顶容器。
   * @en Internal sticky container.
   */
  sticky?: TabsStickyPart;
}

/** 标签项。
 * @en Tab item. */
export interface TabItem {
  /** 唯一标识。
   * @en Unique key. */
  key: string;
  /** 标签文本。
   * @en Tab label. */
  label: string;
  /** 是否禁用。
   * @default false
   * @en Whether the tab is disabled. */
  disabled?: boolean;
}

/** 标签页形态。
 * @en Tabs visual type. */
export type TabsType = 'line' | 'card' | 'card-border' | 'icon';

/** 标签页属性。
 * @en Tabs props. */
export interface Props {
  /** 标签项。
   * @en Tab items. */
  tabs: TabItem[];
  /** 当前激活项的 key。
   * @en Key of the active tab. */
  modelValue?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Control size.
   */
  size?: 'sm' | 'md';
  /**
   * 视觉形态：下划线、卡片、边框卡片或图标。
   * @default 'line'
   * @en Visual type: underline, card, bordered card or icon.
   */
  type?: TabsType;
  /**
   * 是否吸顶。
   * @default false
   * @en Whether the tab list sticks to the top.
   */
  sticky?: boolean;
  /**
   * 吸顶时距顶部的距离（数字按 px 处理）。
   * @default 0
   * @en Offset from the top when sticky (numbers are px).
   */
  stickyOffset?: number | string;
  /**
   * 标签超出一行时显示“全部/收起”切换。
   * @default false
   * @en Show a show-all toggle when tabs overflow one line.
   */
  showAll?: boolean;
  /**
   * 面板切换是否带过渡；减少动画偏好下自动关闭。
   * @default false
   * @en Whether panel changes animate; disabled by reduced-motion preference.
   */
  animated?: boolean;
  /**
   * 标签是否等分容器宽度。
   * @default false
   * @en Whether tabs share the container width equally.
   */
  fillScreen?: boolean;
  /**
   * 标签是否居中排列。
   * @default false
   * @en Whether tabs are centered.
   */
  centered?: boolean;
  /**
   * 标签间距；数字按像素处理。
   * @en Gap between tabs; numbers are treated as pixels.
   */
  tabGap?: number | string;
  /**
   * 标签宽度是否随内容自适应（允许换行，不横向滚动）。
   * @default false
   * @en Whether tabs size to content and wrap instead of scrolling.
   */
  tabAutoWidth?: boolean;
  /**
   * 页面滚动时按面板位置联动激活项。
   * @default false
   * @en Sync the active tab with panel positions while the page scrolls.
   */
  scrollspy?: boolean;
  /**
   * 面板过渡时长（毫秒）。
   * @default 250
   * @en Panel transition duration in milliseconds.
   */
  duration?: number;
  /** 内部组件配置。
   * @en Internal component configuration. */
  subComponents?: SubComponents;
}

/** 标签页事件。
 * @en Tabs events. */
export interface Emits {
  /** 激活项变化。
   * @en Emitted when the active tab changes. */
  'update:modelValue': [key: string];
  /** 激活项变化。
   * @en Emitted when the active tab changes. */
  change: [key: string];
  /** 滚动联动导致激活项变化。
   * @en Emitted when scrollspy changes the active tab. */
  scroll: [key: string];
  /** “全部/收起”状态变化。
   * @en Emitted when the show-all state changes. */
  'show-all-change': [expanded: boolean];
}

/** 标签页实例方法。
 * @en Tabs exposed methods. */
export interface Expose {
  /** 根元素。
   * @en Root element. */
  root: HTMLElement | null;
  /** 内部组件实例。
   * @en Internal component instances. */
  subComponents: { sticky: StickyExpose | null };
}

/** 标签页插槽。
 * @en Tabs slots. */
export interface Slots {
  /** 面板内容，scope 提供当前标签项。
   * @en Panel content with the active tab in scope. */
  default: (scope: { tab: TabItem }) => unknown;
  /** 自定义下划线。
   * @en Custom underline. */
  line?: (scope: { tab: TabItem }) => unknown;
  /** 图标形态下的图标。
   * @en Icon in the icon type. */
  icon?: (scope: { tab: TabItem }) => unknown;
  /** “全部/收起”按钮内容。
   * @en Show-all toggle content. */
  'show-all'?: (scope: { expanded: boolean }) => unknown;
  /** 标签栏右侧操作区。
   * @en Action area on the right of the tab bar. */
  actions?: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloConfig, useComponentProps } from '@uilo/kit-config';
import { USticky } from '@uilo/kit-sticky';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { px } from '@uilo/kit-unit';
import { useControllableState } from '@uilo/kit-use-controllable-state';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  type: 'line',
  sticky: false,
  stickyOffset: 0,
  showAll: false,
  animated: false,
  fillScreen: false,
  centered: false,
  tabAutoWidth: false,
  scrollspy: false,
  duration: 250,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTabs', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md'], 'UTabs');
const config = useUiloConfig();
defineSlots<Slots>();

const uid = useId();
const rootRef = ref<HTMLElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const stickyRef = ref<StickyExpose | null>(null);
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
// 方向感知:向右切换新面板自右滑入,向左切换自左滑入
const direction = ref<'forward' | 'back'>('forward');
watch(activeKey, (key, previous) => {
  const to = props.tabs.findIndex((tab) => tab.key === key);
  const from = props.tabs.findIndex((tab) => tab.key === previous);
  if (to >= 0 && from >= 0) direction.value = to > from ? 'forward' : 'back';
});
const transitionName = computed(() => `u-tabs-${direction.value}`);
const stickyOffsetPx = computed(() =>
  typeof props.stickyOffset === 'number' ? `${props.stickyOffset}px` : props.stickyOffset,
);
const tabGapValue = computed(() => {
  if (props.tabGap === undefined) return undefined;
  return typeof props.tabGap === 'number' ? px(props.tabGap) : props.tabGap;
});
const prefersReducedMotion = ref(false);
const transitionDuration = computed(() =>
  props.animated && !prefersReducedMotion.value ? props.duration : 0,
);

const stickyProps = computed<StickyProps>(() =>
  mergeSubProps(props.subComponents?.sticky?.props ?? {}, {
    offsetTop: props.stickyOffset,
    disabled: !props.sticky,
  }),
);

const stickyEvents = computed(() => mergeSubEvents(props.subComponents?.sticky?.events, {}));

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

defineExpose({
  get root(): HTMLElement | null {
    return rootRef.value;
  },
  get subComponents() {
    return { sticky: stickyRef.value };
  },
});
</script>

<template>
  <div
    ref="rootRef"
    class="u-tabs"
    :class="[
      `u-tabs--${resolvedSize}`,
      `u-tabs--${type}`,
      {
        'u-tabs--sticky': sticky,
        'u-tabs--fill': fillScreen,
        'u-tabs--centered': centered,
        'u-tabs--auto-width': tabAutoWidth,
        'u-tabs--expanded': expanded,
      },
    ]"
    :style="{
      ...(sticky ? { '--u-tabs-sticky-offset': stickyOffsetPx } : {}),
      ...(tabGapValue ? { '--u-tabs-gap': tabGapValue } : {}),
      '--u-tabs-duration': `${transitionDuration}ms`,
    }"
  >
    <USticky ref="stickyRef" v-bind="stickyProps" v-on="stickyEvents">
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
          v-if="showAll && !tabAutoWidth && (expanded || overflowing)"
          type="button"
          class="u-tabs__show-all"
          :aria-expanded="expanded"
          @click="toggleShowAll"
        >
          <slot name="show-all" :expanded="expanded">{{
            expanded ? labels.showLess : labels.showAll
          }}</slot>
        </button>
        <div v-if="$slots.actions" class="u-tabs__actions"><slot name="actions" /></div>
      </div>
    </USticky>
    <div class="u-tabs__region">
      <Transition :name="transitionName" :duration="transitionDuration">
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
  </div>
</template>

<style scoped>
.u-tabs {
  position: relative;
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
  gap: var(--u-tabs-gap, var(--uilo-space-1));
  min-width: 0;
  overflow-x: auto;
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.u-tabs--centered .u-tabs__list {
  justify-content: center;
}

.u-tabs__actions {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--uilo-space-2);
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
  z-index: 2;
  background: var(--uilo-color-bg-subtle, var(--uilo-color-bg-surface));
}

/* 展开态收起按钮与第一行标签对齐,不再垂直居中悬空 */
.u-tabs--expanded .u-tabs__header {
  align-items: flex-start;
}

.u-tabs--expanded .u-tabs__show-all {
  padding-block: var(--uilo-space-2);
}

.u-tabs__tab {
  position: relative;
  display: inline-flex;
  gap: var(--uilo-space-1);
  align-items: center;
  min-height: var(--uilo-control-height-touch-min);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-muted);
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  scroll-snap-align: start;
}

@media (hover: hover) and (pointer: fine) {
  .u-tabs__tab:hover:not(:disabled) {
    color: var(--uilo-color-text-primary);
  }
}

.u-tabs__tab.is-active {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-tabs__line {
  position: absolute;
  right: var(--uilo-space-2);
  bottom: calc(-1 * var(--uilo-pixel-offset));
  left: var(--uilo-space-2);
  height: var(--uilo-size-2);
  background: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  content: '';
}

/* 卡片模式:nav 带上左右外框,分隔线为左缘,激活卡白底边压住 header 底线与内容区连通 */
.u-tabs--card .u-tabs__list,
.u-tabs--card-border .u-tabs__list {
  gap: 0;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-bottom: 0;
  border-radius: var(--uilo-radius-md) var(--uilo-radius-md) 0 0;
}

.u-tabs--card .u-tabs__list {
  overflow: auto hidden;
}

/* 横贯 header 的底线,激活卡白底压线与内容区连通 */
.u-tabs--card .u-tabs__header {
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-tabs--card .u-tabs__tab {
  margin-top: calc(-1 * var(--uilo-pixel-offset));
  border-bottom: var(--uilo-border-width-hairline) solid transparent;
  border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-tabs--card .u-tabs__tab:first-child {
  border-left: 0;
}

/* 卡片模式以下划线为主的激活指示不适用,隐藏指示线 */
.u-tabs--card .u-tabs__line,
.u-tabs--card-border .u-tabs__line {
  display: none;
}

.u-tabs--card .u-tabs__tab.is-active {
  position: relative;
  z-index: 1;
  margin-bottom: calc(-1 * var(--uilo-pixel-offset));
  border-bottom-color: var(--uilo-color-bg-surface);
  color: var(--uilo-color-action-primary-hover);
}

/* 边框卡片:整个组件自带背景与完整外框,header 浅底,激活卡白底且左右描边 */
.u-tabs--card-border {
  gap: 0;
  background: var(--uilo-color-bg-surface);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-tabs--card-border .u-tabs__header {
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-tabs--card-border .u-tabs__list {
  overflow: auto hidden;
  border: 0;
  border-radius: 0;
}

.u-tabs--card-border .u-tabs__tab {
  margin-top: calc(-1 * var(--uilo-pixel-offset));
  border: var(--uilo-border-width-hairline) solid transparent;
  color: var(--uilo-color-text-secondary);
}

.u-tabs--card-border .u-tabs__tab:first-child {
  margin-left: calc(-1 * var(--uilo-pixel-offset));
}

.u-tabs--card-border .u-tabs__tab + .u-tabs__tab {
  margin-left: calc(-1 * var(--uilo-pixel-offset));
}

@media (hover: hover) and (pointer: fine) {
  .u-tabs--card-border .u-tabs__tab:hover:where(:not(:disabled)) {
    color: var(--uilo-color-action-primary-hover);
  }
}

.u-tabs--card-border .u-tabs__tab.is-active {
  position: relative;
  z-index: 1;
  margin-bottom: calc(-1 * var(--uilo-pixel-offset));
  color: var(--uilo-color-action-primary-hover);
  background: var(--uilo-color-bg-surface);
  border-left-color: var(--uilo-color-border-default);
  border-right-color: var(--uilo-color-border-default);
}

.u-tabs--card-border .u-tabs__region {
  padding: var(--uilo-space-4);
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

.u-tabs__region {
  position: relative;
  min-width: 0;
}

.u-tabs__panel {
  position: relative;
  z-index: 1;
  min-width: 0;
}

/* 离场面板浮出文档流且置于新面板之下,避免新旧并存撑高容器 */
.u-tabs-forward-leave-active,
.u-tabs-back-leave-active {
  position: absolute;
  inset-inline: 0;
  z-index: 0;
}

.u-tabs-forward-enter-active,
.u-tabs-forward-leave-active,
.u-tabs-back-enter-active,
.u-tabs-back-leave-active {
  transition:
    opacity var(--u-tabs-duration, 250ms) var(--uilo-ease-out, ease),
    transform var(--u-tabs-duration, 250ms) var(--uilo-ease-out, ease);
}

/* 向右切换:新面板自右滑入,旧面板向左滑出 */
.u-tabs-forward-enter-from,
.u-tabs-back-leave-to {
  opacity: 0;
  transform: translateX(var(--uilo-size-16));
}

.u-tabs-forward-leave-to,
.u-tabs-back-enter-from {
  opacity: 0;
  transform: translateX(calc(-1 * var(--uilo-size-16)));
}

@media (prefers-reduced-motion: reduce) {
  .u-tabs-forward-enter-active,
  .u-tabs-forward-leave-active,
  .u-tabs-back-enter-active,
  .u-tabs-back-leave-active {
    transition: none;
  }
}
</style>
