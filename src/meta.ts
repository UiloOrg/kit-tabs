/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UTabs',
  category: 'layout',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '标签页',
      description:
        '在同级内容之间切换，支持受控/非受控、禁用项、line/card/icon 形态、吸顶、全部展开、滚动联动与键盘导航。',
    },
    'en-US': {
      title: 'Tabs',
      description:
        'Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation.',
    },
  },
} as const;
