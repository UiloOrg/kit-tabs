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
}

/** 标签页面板插槽。
 * @en Tabs panel slot. */
export interface Slots {
  /** 面板内容，scope 提供当前标签项。
   * @en Panel content with the active tab in scope. */
  default: (scope: { tab: TabItem }) => unknown;
}
