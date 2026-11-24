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
}
