import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UTabs from '../src/UTabs.vue';

const tabs = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
  { key: 'archived', label: '已归档', disabled: true },
];

describe('UTabs', () => {
  it('默认激活首个可用项并渲染面板', () => {
    const wrapper = mount(UTabs, {
      props: { tabs },
      slots: { default: ({ tab }: { tab: { label: string } }) => `面板:${tab.label}` },
    });
    expect(wrapper.find('[role="tab"][aria-selected="true"]').text()).toBe('概览');
    expect(wrapper.find('[role="tabpanel"]').text()).toBe('面板:概览');
  });

  it('点击切换并发出双向绑定事件', async () => {
    const wrapper = mount(UTabs, { props: { tabs } });
    await wrapper.findAll('[role="tab"]')[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['versions']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['versions']);
    expect(wrapper.find('[role="tab"][aria-selected="true"]').text()).toBe('版本');
  });

  it('禁用项不可点击', async () => {
    const wrapper = mount(UTabs, { props: { tabs } });
    const disabled = wrapper.findAll('[role="tab"]')[2]!;
    expect(disabled.attributes('disabled')).toBeDefined();
    await disabled.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });
});
