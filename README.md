# UTabs 标签页

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

在同级内容之间切换，支持受控、非受控、禁用项与面板插槽。

- 分类：布局
- 起始版本：0.1.0
- 文档：[tabs](../../../docs/components/tabs.md)

## 安装

```bash
pnpm add @uilo/kit-tabs
```

按需引入样式：

```ts
import '@uilo/kit-tabs/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTabs, type TabsItem } from '@uilo/kit-tabs';

const tabs: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
  { key: 'settings', label: '设置' },
  { key: 'archived', label: '已归档', disabled: true },
];

const active = ref('overview');
</script>

<template>
  <UTabs v-model="active" :tabs="tabs">
    <template #default="{ tab }">
      <p class="demo-panel">{{ tab.label }}面板：当前激活项为 {{ tab.key }}。</p>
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

### 属性

| 属性          | 类型        | 默认值 | 说明               |
| ------------- | ----------- | ------ | ------------------ |
| `tabs`        | `TabItem[]` | `—`    | 标签项。           |
| `modelValue?` | `string`    | `—`    | 当前激活项的 key。 |
| `size?`       | `'sm'       | 'md'`  | `'md'`             | 尺寸。 |

### 事件

| 事件                | 参数            | 说明         |
| ------------------- | --------------- | ------------ |
| `update:modelValue` | `[key: string]` | 激活项变化。 |
| `change`            | `[key: string]` | 激活项变化。 |

### 插槽

| 插槽      | 说明                             |
| --------- | -------------------------------- |
| `default` | 面板内容，scope 提供当前标签项。 |

## 示例

- `BasicDemo.vue`：基础用法
