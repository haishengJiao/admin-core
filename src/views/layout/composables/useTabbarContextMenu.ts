import { computed } from 'vue';

import { useTabbarActions } from './useTabbarActions';

import type { TabItem } from '@/store';
import type { Ref } from 'vue';

import { $t } from '@/locales';

export type ContextMenuKey =
  'affix' | 'close' | 'close-all' | 'close-left' | 'close-others' | 'close-right' | 'maximize' | 'open-in-new-window';

export interface ContextMenuItem {
  key: ContextMenuKey;
  label: string;
  icon: string;
  divided?: boolean;
  disabled?: boolean;
  run: () => void;
}

export function useTabbarContextMenu(tabRef: Ref<TabItem>) {
  const actions = useTabbarActions();
  const { can, maximized } = actions;

  const menuItems = computed<ContextMenuItem[]>(() => {
    const tab = tabRef.value;
    const isMaximized = maximized.value;

    return [
      {
        key: 'close',
        label: $t('common.tabbar.contextMenu.close'),
        icon: 'preferences-cross-mark',
        disabled: !can.close(tab),
        run: () => actions.close(tab),
      },
      {
        key: 'affix',
        label: tab.affix ? $t('common.tabbar.contextMenu.unfix') : $t('common.tabbar.contextMenu.affix'),
        icon: tab.affix ? 'preferences-unpin' : 'preferences-pin',
        run: () => actions.toggleAffix(tab),
      },
      {
        key: 'maximize',
        label: isMaximized ? $t('common.tabbar.contextMenu.restore') : $t('common.tabbar.contextMenu.maximize'),
        icon: isMaximized ? 'tabbar-minimize' : 'tabbar-fullscreen',
        run: () => actions.maximize(tab),
      },
      {
        key: 'open-in-new-window',
        label: $t('common.tabbar.contextMenu.openInNewWindow'),
        icon: 'tabbar-external-link',
        run: () => actions.openInNewWindow(tab),
      },
      {
        key: 'close-left',
        label: $t('common.tabbar.contextMenu.closeLeft'),
        icon: 'tabbar-arrow-left-to-line',
        divided: true,
        disabled: !can.closeLeft(tab),
        run: () => actions.closeLeft(tab),
      },
      {
        key: 'close-right',
        label: $t('common.tabbar.contextMenu.closeRight'),
        icon: 'tabbar-arrow-right-to-line',
        disabled: !can.closeRight(tab),
        run: () => actions.closeRight(tab),
      },
      {
        key: 'close-others',
        label: $t('common.tabbar.contextMenu.closeOthers'),
        icon: 'tabbar-fold-horizontal',
        divided: true,
        disabled: !can.closeOthers(tab),
        run: () => actions.closeOthers(tab),
      },
      {
        key: 'close-all',
        label: $t('common.tabbar.contextMenu.closeAll'),
        icon: 'tabbar-arrow-right-left',
        disabled: !can.closeAll(),
        run: () => actions.closeAll(),
      },
    ];
  });

  return { menuItems };
}
