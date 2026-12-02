import type { Props as UTabsProps, Emits as UTabsEmits, Slots as UTabsSlots } from './UTabs.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTabs?: UiloComponentDefault<UTabsProps, UTabsEmits, UTabsSlots>;
  }
}
