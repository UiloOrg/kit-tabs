# UTabs Tabs

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Switch between peer panels with controlled and uncontrolled modes, disabled items and a panel slot.

- Category：Layout
- Since：0.1.0
- Docs：[tabs](../../../docs/en/components/tabs.md)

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

## API

### Props

| Prop          | Type        | Default | Description            |
| ------------- | ----------- | ------- | ---------------------- |
| `tabs`        | `TabItem[]` | `—`     | Tab items.             |
| `modelValue?` | `string`    | `—`     | Key of the active tab. |
| `size?`       | `'sm'       | 'md'`   | `'md'`                 | Control size. |

### Events

| Event               | Payload         | Description                          |
| ------------------- | --------------- | ------------------------------------ |
| `update:modelValue` | `[key: string]` | Emitted when the active tab changes. |
| `change`            | `[key: string]` | Emitted when the active tab changes. |

### Slots

| Slot      | Description                                 |
| --------- | ------------------------------------------- |
| `default` | Panel content with the active tab in scope. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
