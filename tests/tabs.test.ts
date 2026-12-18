import { USticky } from '@uilo/kit-sticky';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import { UTabs } from '../src';

const tabs = [
  { key: 'overview', label: '概览' },
  { key: 'versions', label: '版本' },
  { key: 'archived', label: '已归档', disabled: true },
];

const manyTabs = Array.from({ length: 12 }, (_, index) => ({
  key: `tab-${index + 1}`,
  label: `很长的分类名称 ${index + 1}`,
}));

afterEach(() => {
  document.body.innerHTML = '';
});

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

  it('形态、均分与吸顶样式生效', () => {
    const wrapper = mount(UTabs, {
      props: { tabs, type: 'card', fillScreen: true, sticky: true, stickyOffset: 12 },
    });
    const root = wrapper.find('.u-tabs');
    expect(root.classes()).toContain('u-tabs--card');
    expect(root.classes()).toContain('u-tabs--fill');
    expect(root.classes()).toContain('u-tabs--sticky');
    expect(root.attributes('style')).toContain('--u-tabs-sticky-offset: 12px');
  });

  it('支持居中、标签间距与右侧操作区', () => {
    const wrapper = mount(UTabs, {
      props: { tabs, centered: true, tabGap: 24 },
      slots: { actions: () => '操作' },
    });
    const root = wrapper.find('.u-tabs');
    expect(root.classes()).toContain('u-tabs--centered');
    expect(root.attributes('style')).toContain('--u-tabs-gap: calc(24 * var(--uilo-unit))');
    expect(wrapper.find('.u-tabs__actions').text()).toBe('操作');
  });

  it('subComponents 配置内部吸顶并暴露实例', async () => {
    const onChange = vi.fn();
    const wrapper = mount(UTabs, {
      props: {
        tabs,
        sticky: true,
        stickyOffset: 12,
        subComponents: {
          sticky: { props: { offsetTop: 99, mode: 'fixed' }, events: { change: onChange } },
        },
      },
    });
    const sticky = wrapper.findComponent(USticky);
    expect(sticky.props('offsetTop')).toBe(12);
    expect(sticky.props('mode')).toBe('fixed');

    sticky.vm.$emit('change', true);
    await nextTick();
    expect(onChange).toHaveBeenCalledWith(true);

    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { sticky: unknown };
    };
    expect(exposed.root?.classList.contains('u-tabs')).toBe(true);
    expect(exposed.subComponents.sticky).toBeTruthy();
  });

  it('方向键与 Home/End 切换并跳过禁用项', async () => {
    const wrapper = mount(UTabs, { props: { tabs }, attachTo: document.body });
    const first = wrapper.findAll('[role="tab"]')[0]!;
    await first.trigger('keydown', { key: 'ArrowRight' });
    expect(wrapper.emitted('change')?.[0]).toEqual(['versions']);
    await wrapper.findAll('[role="tab"]')[1]!.trigger('keydown', { key: 'ArrowLeft' });
    expect(wrapper.emitted('change')?.[1]).toEqual(['overview']);
    await wrapper.findAll('[role="tab"]')[0]!.trigger('keydown', { key: 'End' });
    expect(wrapper.emitted('change')?.[2]).toEqual(['versions']);
  });

  it('溢出时展示全部切换并发出状态事件', async () => {
    const wrapper = mount(UTabs, {
      props: { tabs: manyTabs, showAll: true },
      attachTo: document.body,
    });
    (wrapper.element as HTMLElement).style.width = '200px';
    await vi.waitFor(() => {
      expect(wrapper.find('.u-tabs__show-all').exists()).toBe(true);
    });
    await wrapper.find('.u-tabs__show-all').trigger('click');
    expect(wrapper.emitted('show-all-change')?.[0]).toEqual([true]);
    expect(wrapper.find('.u-tabs').classes()).toContain('u-tabs--expanded');
  });

  it('展开后收起按钮保持可见并可收回', async () => {
    const wrapper = mount(UTabs, {
      props: { tabs: manyTabs, showAll: true },
      attachTo: document.body,
    });
    (wrapper.element as HTMLElement).style.width = '200px';
    await vi.waitFor(() => {
      expect(wrapper.find('.u-tabs__show-all').exists()).toBe(true);
    });
    await wrapper.find('.u-tabs__show-all').trigger('click');
    await vi.waitFor(() => {
      expect(wrapper.find('.u-tabs').classes()).toContain('u-tabs--expanded');
    });
    // 展开状态下列表换行不再溢出,收起按钮必须保持可见
    expect(wrapper.find('.u-tabs__show-all').exists()).toBe(true);
    await wrapper.find('.u-tabs__show-all').trigger('click');
    expect(wrapper.find('.u-tabs').classes()).not.toContain('u-tabs--expanded');
    // 收回后仍在溢出,按钮恢复"全部"并可再次展开
    await vi.waitFor(() => {
      expect(wrapper.find('.u-tabs__show-all').exists()).toBe(true);
    });
    expect(wrapper.find('.u-tabs__show-all').text()).not.toBe('');
    expect(wrapper.emitted('show-all-change')?.[1]).toEqual([false]);
  });

  it('动画时长写入 CSS 变量', () => {
    const wrapper = mount(UTabs, { props: { tabs, animated: true, duration: 320 } });
    expect(wrapper.find('.u-tabs').attributes('style')).toContain('--u-tabs-duration: 320ms');
  });

  it('scrollspy 按面板位置更新激活项', async () => {
    const wrapper = mount(UTabs, { props: { tabs, scrollspy: true }, attachTo: document.body });
    const panel = document.createElement('div');
    panel.setAttribute('data-uilo-tab-panel', 'versions');
    panel.getBoundingClientRect = () => ({ top: -10 }) as DOMRect;
    document.body.appendChild(panel);
    window.dispatchEvent(new Event('scroll'));
    await vi.waitFor(() => {
      expect(wrapper.emitted('scroll')?.[0]).toEqual(['versions']);
    });
    expect(wrapper.find('[role="tab"][aria-selected="true"]').text()).toBe('版本');
  });

  it('scrollspy 模式下点击切换滚动到面板并扣除吸顶偏移', async () => {
    const matchMedia = vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: false,
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const scrollIntoView = vi.fn();
    const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => undefined);
    const panel = document.createElement('div');
    panel.setAttribute('data-uilo-tab-panel', 'versions');
    Object.defineProperty(panel, 'scrollIntoView', {
      value: scrollIntoView,
      configurable: true,
    });
    document.body.appendChild(panel);
    try {
      const wrapper = mount(UTabs, {
        props: { tabs, scrollspy: true, stickyOffset: 16 },
        attachTo: document.body,
      });
      await wrapper.findAll('[role="tab"]')[1]!.trigger('click');
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
      expect(scrollBy).toHaveBeenCalledWith({ top: -16 });
      expect(wrapper.emitted('scroll')?.[0]).toEqual(['versions']);
      wrapper.unmount();
    } finally {
      scrollBy.mockRestore();
      matchMedia.mockRestore();
      panel.remove();
    }
  });

  it('卸载时断开观察并取消挂起的滚动帧', () => {
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');
    const wrapper = mount(UTabs, {
      props: { tabs, scrollspy: true },
      attachTo: document.body,
    });
    window.dispatchEvent(new Event('scroll'));
    wrapper.unmount();
    expect(cancel).toHaveBeenCalled();
    expect(document.querySelector('.u-tabs')).toBeNull();
    cancel.mockRestore();
  });

  it('图标、下划线与全部插槽可自定义', () => {
    const wrapper = mount(UTabs, {
      props: { tabs, type: 'icon', showAll: false },
      slots: {
        icon: ({ tab }: { tab: { label: string } }) => `icon:${tab.label}`,
        line: () => 'line',
      },
    });
    expect(wrapper.find('.u-tabs__icon').text()).toBe('icon:概览');
    expect(wrapper.find('.u-tabs__line').text()).toBe('line');
  });
});
