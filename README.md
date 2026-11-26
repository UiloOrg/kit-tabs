# UTabs Tabs

English | [简体中文](https://github.com/UiloOrg/kit-tabs/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-tabs](https://github.com/UiloOrg/kit-tabs)

## Install

```bash
pnpm add @uilo/kit-tabs
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'versions', label: 'Versions' },
  { key: 'settings', label: 'Settings' },
  { key: 'archived', label: 'Archived', disabled: true },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }} panel. Active tab: {{ tab.key }}.</p>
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `AdvancedDemo.en-US.vue`: Card, filled and animated
- `BorderCardDemo.en-US.vue`: Bordered card
- `FeaturesDemo.en-US.vue`: Sticky and auto width
- `OverflowDemo.en-US.vue`: Overflow with show-all

## API

### Props

| Prop             | Type               | Default  | Description                                                           |
| ---------------- | ------------------ | -------- | --------------------------------------------------------------------- |
| `tabs`           | `TabItem[]`        | `—`      | Tab items.                                                            |
| `modelValue?`    | `string`           | `—`      | Key of the active tab.                                                |
| `size?`          | `'sm' \| 'md'`     | `'md'`   | Control size.                                                         |
| `type?`          | `TabsType`         | `'line'` | Visual type: underline, card or icon.                                 |
| `sticky?`        | `boolean`          | `false`  | Whether the tab list sticks to the top.                               |
| `stickyOffset?`  | `number \| string` | `0`      | Offset from the top when sticky (numbers are px).                     |
| `showAll?`       | `boolean`          | `false`  | Show a show-all toggle when tabs overflow one line.                   |
| `animated?`      | `boolean`          | `false`  | Whether panel changes animate; disabled by reduced-motion preference. |
| `fillScreen?`    | `boolean`          | `false`  | Whether tabs share the container width equally.                       |
| `tabAutoWidth?`  | `boolean`          | `false`  | Whether tabs size to content and wrap instead of scrolling.           |
| `scrollspy?`     | `boolean`          | `false`  | Sync the active tab with panel positions while the page scrolls.      |
| `duration?`      | `number`           | `250`    | Panel transition duration in milliseconds.                            |
| `subComponents?` | `SubComponents`    | `—`      | Internal component configuration.                                     |

### Events

| Event               | Payload               | Description                                    |
| ------------------- | --------------------- | ---------------------------------------------- |
| `update:modelValue` | `[key: string]`       | Emitted when the active tab changes.           |
| `change`            | `[key: string]`       | Emitted when the active tab changes.           |
| `scroll`            | `[key: string]`       | Emitted when scrollspy changes the active tab. |
| `show-all-change`   | `[expanded: boolean]` | Emitted when the show-all state changes.       |

### Exposed API

| Method          | Type                               | Description                   |
| --------------- | ---------------------------------- | ----------------------------- |
| `root`          | `HTMLElement \| null`              | Root element.                 |
| `subComponents` | `{ sticky: StickyExpose \| null }` | Internal component instances. |

### Slots

| Slot       | Payload             | Description                                 |
| ---------- | ------------------- | ------------------------------------------- |
| `default`  | `tab: TabItem`      | Panel content with the active tab in scope. |
| `line`     | `tab: TabItem`      | Custom underline.                           |
| `icon`     | `tab: TabItem`      | Icon in the icon type.                      |
| `show-all` | `expanded: boolean` | Show-all toggle content.                    |

### Type definitions

#### `TabItem`

Tab item.

| Field       | Type      | Default | Description                  |
| ----------- | --------- | ------- | ---------------------------- |
| `key`       | `string`  | `—`     | Unique key.                  |
| `label`     | `string`  | `—`     | Tab label.                   |
| `disabled?` | `boolean` | `false` | Whether the tab is disabled. |

#### `TabsType`

Tabs visual type.

```ts
'line' | 'card' | 'card-border' | 'icon';
```

#### `SubComponents`

内部组件配置。

| Field     | Type             | Default | Description    |
| --------- | ---------------- | ------- | -------------- |
| `sticky?` | `TabsStickyPart` | `—`     | 内部吸顶容器。 |

#### `TabsStickyPart`

内部吸顶配置。

| Field     | Type                         | Default | Description                                        |
| --------- | ---------------------------- | ------- | -------------------------------------------------- |
| `props?`  | `Partial<StickyProps>`       | `—`     | 吸顶 props；`offsetTop`、`disabled` 由标签页接管。 |
| `events?` | `EventHandlers<StickyEmits>` | `—`     | 吸顶事件。                                         |
