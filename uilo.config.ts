import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UTabs',
      slug: 'tabs',
      siteId: 'kit',
      sitePath: 'components/tabs',
      category: { 'zh-CN': '布局', 'en-US': 'Layout' },
      since: '0.1.0',
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
