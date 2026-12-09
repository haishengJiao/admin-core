import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import type { TabItem, TabSource } from './types';
import type { RouteLocationNormalizedLoaded, RouteRecordNormalized } from 'vue-router';

function getTabKey(source: Pick<TabSource, 'fullPath' | 'meta' | 'path'>) {
  if (source.meta.fullPathKey === false) {
    return source.path;
  }

  return source.fullPath ?? source.path;
}

export const useTabbarStore = defineStore('tabbar', () => {
  const tabs = ref<TabItem[]>([]);

  let affixReady = false;

  const currentTabs = computed(() => tabs.value.filter(item => !item.affix));

  const indexOf = (key: string) => tabs.value.findIndex(item => item.key === key);

  const affixCount = () => tabs.value.length - currentTabs.value.length;

  function resolveKey(route: Pick<RouteLocationNormalizedLoaded, 'fullPath' | 'meta' | 'path'>) {
    const key = getTabKey(route);

    if (tabs.value.some(item => item.key === key)) {
      return key;
    }

    return tabs.value.find(item => item.affix && item.path === route.path)?.key ?? key;
  }

  function resolveTab(route: Pick<RouteLocationNormalizedLoaded, 'fullPath' | 'meta' | 'path'>) {
    const index = indexOf(resolveKey(route));

    return index === -1 ? tabs.value[0] : tabs.value[index];
  }

  const createTab = (source: TabSource): null | TabItem => {
    const { meta, name, path } = source;

    if (meta.hideInTab) {
      return null;
    }

    const fullPath = source.fullPath ?? path;

    return {
      key: getTabKey({ fullPath, meta, path }),
      fullPath,
      path,
      name: typeof name === 'string' ? name : undefined,
      title: meta.title ?? '',
      icon: meta.icon,
      affix: meta.affixTab,
      affixOrder: meta.affixTabOrder,
    };
  };

  function initAffixTabs(records: RouteRecordNormalized[]) {
    if (affixReady) {
      return;
    }
    affixReady = true;

    const affixRecords = records.filter(record => record.meta.affixTab);

    affixRecords.sort((a, b) => {
      return (a.meta.affixTabOrder ?? Infinity) - (b.meta.affixTabOrder ?? Infinity);
    });

    const affixTabs: TabItem[] = [];

    for (const record of affixRecords) {
      const tab = createTab(record);
      if (tab) {
        affixTabs.push(tab);
      }
    }

    if (!affixTabs.length) {
      return;
    }

    const rest = tabs.value.filter(item => {
      return !affixTabs.some(tab => tab.key === item.key || tab.path === item.path);
    });
    tabs.value = [...affixTabs, ...rest];
  }

  function insertAffixTab(tab: TabItem) {
    const order = tab.affixOrder ?? Infinity;

    const index = tabs.value.findIndex(item => item.affix && (item.affixOrder ?? Infinity) > order);

    if (index !== -1) {
      tabs.value.splice(index, 0, tab);
      return;
    }

    tabs.value.splice(affixCount(), 0, tab);
  }

  function addTab(route: RouteLocationNormalizedLoaded) {
    const tab = createTab(route);

    if (!tab) {
      return;
    }

    const existed = tabs.value.find(item => {
      return item.key === tab.key || (item.affix && item.path === tab.path);
    });

    if (existed) {
      if (!existed.affix) {
        existed.fullPath = tab.fullPath;
      }
      return;
    }

    if (tab.affix) {
      insertAffixTab(tab);
      return;
    }

    tabs.value.push(tab);
  }

  function removeTab(key: string) {
    if (tabs.value.length <= 1) {
      return;
    }

    const index = tabs.value.findIndex(item => item.key === key);

    if (index === -1 || tabs.value[index].affix) {
      return;
    }

    tabs.value.splice(index, 1);
  }

  function removeTabs(keys: string[]) {
    if (!keys.length) {
      return;
    }

    const keySet = new Set(keys);

    tabs.value = tabs.value.filter(item => {
      return item.affix || !keySet.has(item.key);
    });
  }

  function closeOthers(anchorKey: string) {
    tabs.value = tabs.value.filter(item => {
      return item.affix || item.key === anchorKey;
    });
  }

  function closeAll() {
    const affixTabs = tabs.value.filter(item => item.affix);
    const rest = affixTabs.length ? affixTabs : tabs.value.slice(0, 1);

    tabs.value = rest;

    return rest[0];
  }

  function toggleAffix(key: string) {
    const index = tabs.value.findIndex(item => item.key === key);

    if (index === -1) {
      return;
    }

    const tab = tabs.value[index];

    tabs.value.splice(index, 1);
    tab.affix = !tab.affix;

    if (tab.affix) {
      insertAffixTab(tab);
      return;
    }

    tabs.value.splice(affixCount(), 0, tab);
  }

  return {
    tabs,
    currentTabs,
    indexOf,
    initAffixTabs,
    addTab,
    removeTab,
    removeTabs,
    closeOthers,
    closeAll,
    toggleAffix,
    resolveKey,
    resolveTab,
  };
});
