import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { TabItem } from '@/store';

import { usePreferencesStore, useTabbarStore } from '@/store';

export function useTabbarActions() {
  const route = useRoute();
  const router = useRouter();

  const tabbar = useTabbarStore();
  const { tabs } = storeToRefs(tabbar);

  const preferences = usePreferencesStore();
  const { layout } = storeToRefs(preferences);
  const { setMaximized } = preferences;

  const maximized = computed(() => layout.value.header.hidden);

  const activeKey = computed(() => tabbar.resolveKey(route));

  const isActive = (tab: TabItem) => tab.key === activeKey.value;

  const can = {
    close: (tab: TabItem) => !tab.affix && tabs.value.length > 1,
    closeLeft: (tab: TabItem) => {
      const index = tabbar.indexOf(tab.key);
      return isActive(tab) && index > 0 && tabs.value.slice(0, index).some(item => !item.affix);
    },
    closeRight: (tab: TabItem) => {
      const index = tabbar.indexOf(tab.key);
      return isActive(tab) && index !== -1 && index < tabs.value.length - 1;
    },
    closeOthers: (tab: TabItem) => tabs.value.length > 1 && isActive(tab) && tabbar.currentTabs.length > 1,
    closeAll: () => tabs.value.length > 1,
  };

  const select = (tab: TabItem) => {
    if (isActive(tab)) {
      return;
    }

    router.push(tab.fullPath);
  };

  const close = (tab: TabItem) => {
    if (!can.close(tab)) {
      return;
    }

    const index = tabbar.indexOf(tab.key);
    const wasActive = isActive(tab);

    tabbar.removeTab(tab.key);

    if (!wasActive) {
      return;
    }

    const historyKey = tabbar.isVisitHistory() ? tabbar.popHistory() : undefined;
    const historyIndex = historyKey ? tabbar.indexOf(historyKey) : -1;
    const historyTab = historyIndex === -1 ? undefined : tabs.value[historyIndex];

    const next = historyTab ?? tabs.value[index] ?? tabs.value[index - 1] ?? tabs.value[0];

    if (next) {
      router.push(next.fullPath);
    }
  };

  const closeByMiddleClick = (tab: TabItem, event: MouseEvent) => {
    if (!layout.value.tabbar.middleClickClose || !can.close(tab)) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    close(tab);
  };

  const toggleAffix = (tab: TabItem) => {
    tabbar.toggleAffix(tab.key);
  };

  const openInNewWindow = (tab: TabItem) => {
    const href = router.resolve(tab.fullPath || tab.path).href;
    window.open(new URL(href, location.href).href, '_blank', 'noopener,noreferrer');
  };

  const maximize = (tab: TabItem) => {
    if (maximized.value) {
      setMaximized(false);
      return;
    }

    if (tab.fullPath !== route.fullPath) {
      router.push(tab.fullPath);
    }

    setMaximized(true);
  };

  const closeSide = (tab: TabItem, side: 'left' | 'right') => {
    const index = tabbar.indexOf(tab.key);

    if (index === -1) {
      return;
    }

    const range = side === 'left' ? tabs.value.slice(0, index) : tabs.value.slice(index + 1);

    tabbar.removeTabs(range.filter(item => !item.affix).map(item => item.key));
  };

  const closeLeft = (tab: TabItem) => {
    if (!can.closeLeft(tab)) {
      return;
    }

    closeSide(tab, 'left');
  };

  const closeRight = (tab: TabItem) => {
    if (!can.closeRight(tab)) {
      return;
    }

    closeSide(tab, 'right');
  };

  const closeOthers = (tab: TabItem) => {
    if (!can.closeOthers(tab)) {
      return;
    }

    tabbar.closeOthers(tab.key);
  };

  const closeAll = () => {
    if (!can.closeAll()) {
      return;
    }

    const first = tabbar.closeAll();

    if (first && first.fullPath !== route.fullPath) {
      router.push(first.fullPath);
    }
  };

  return {
    maximized,
    activeKey,
    can,
    select,
    close,
    closeByMiddleClick,
    toggleAffix,
    openInNewWindow,
    maximize,
    closeLeft,
    closeRight,
    closeOthers,
    closeAll,
  };
}
