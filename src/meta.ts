/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UTabs',
  category: 'layout',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '标签页',
      description: '在同级内容之间切换，支持受控、非受控、禁用项与面板插槽。',
    },
    'en-US': {
      title: 'Tabs',
      description:
        'Switch between peer panels with controlled and uncontrolled modes, disabled items and a panel slot.',
    },
  },
} as const;
