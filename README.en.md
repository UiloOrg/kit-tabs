# UTabs Tabs

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation.

- Category：Layout
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-tabs
```

Import styles：

```ts
import '@uilo/kit-tabs/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'api', label: 'API' },
  { key: 'changelog', label: 'Changelog' },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs" type="card" fill-screen animated>
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel: arrow keys switch tabs.</p>
    </template>
  </UTabs>
</template>

<style scoped>
.demo-panel {
  margin: 0;
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## API

### Props

| Prop            | Type        | Default  | Description                                                           |
| --------------- | ----------- | -------- | --------------------------------------------------------------------- |
| `tabs`          | `TabItem[]` | `—`      | Tab items.                                                            |
| `modelValue?`   | `string`    | `—`      | Key of the active tab.                                                |
| `size?`         | `'sm'       | 'md'`    | `'md'`                                                                | Control size.                                     |
| `type?`         | `TabsType`  | `'line'` | Visual type: underline, card or icon.                                 |
| `sticky?`       | `boolean`   | `false`  | Whether the tab list sticks to the top.                               |
| `stickyOffset?` | `number     | string`  | `0`                                                                   | Offset from the top when sticky (numbers are px). |
| `showAll?`      | `boolean`   | `false`  | Show a show-all toggle when tabs overflow one line.                   |
| `animated?`     | `boolean`   | `false`  | Whether panel changes animate; disabled by reduced-motion preference. |
| `fillScreen?`   | `boolean`   | `false`  | Whether tabs share the container width equally.                       |
| `tabAutoWidth?` | `boolean`   | `false`  | Whether tabs size to content and wrap instead of scrolling.           |
| `scrollspy?`    | `boolean`   | `false`  | Sync the active tab with panel positions while the page scrolls.      |
| `duration?`     | `number`    | `250`    | Panel transition duration in milliseconds.                            |

### Events

| Event               | Payload               | Description                                    |
| ------------------- | --------------------- | ---------------------------------------------- |
| `update:modelValue` | `[key: string]`       | Emitted when the active tab changes.           |
| `change`            | `[key: string]`       | Emitted when the active tab changes.           |
| `scroll`            | `[key: string]`       | Emitted when scrollspy changes the active tab. |
| `show-all-change`   | `[expanded: boolean]` | Emitted when the show-all state changes.       |

### Slots

| Slot       | Description                                 |
| ---------- | ------------------------------------------- |
| `default`  | Panel content with the active tab in scope. |
| `line`     | Custom underline.                           |
| `icon`     | Icon in the icon type.                      |
| `show-all` | Show-all toggle content.                    |

## Examples

- `AdvancedDemo.en-US.vue`: Card, filled and animated
- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Sticky and scrollspy
- `OverflowDemo.en-US.vue`: Overflow with show-all
