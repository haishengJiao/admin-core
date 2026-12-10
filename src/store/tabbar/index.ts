import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import type { TabItem, TabSource } from './types';
import type { RouteLocationNormalizedLoaded, RouteRecordNormalized, Router } from 'vue-router';

import { usePreferencesStore } from '@/store/preferences';
import { STORAGE_KEYS } from '@/utils';

const HISTORY_LIMIT = 50;

function getTabKey(source: Pick<TabSource, 'fullPath' | 'meta' | 'path'>) {
  if (source.meta.fullPathKey === false) {
    return source.path;
  }

  return source.fullPath ?? source.path;
}

export const useTabbarStore = defineStore(
  'tabbar',
  () => {
    const tabs = ref<TabItem[]>([]);

    const unpinnedKeys = ref<string[]>([]);

    const history = ref<string[]>([]);

    let initialized = false;

    const preferences = usePreferencesStore();

    const isVisitHistory = () => preferences.layout.tabbar.visitHistory;

    const maxCount = () => preferences.layout.tabbar.maxCount;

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

    function popHistory() {
      while (history.value.length) {
        const key = history.value.pop();

        if (key !== undefined && indexOf(key) !== -1) {
          return key;
        }
      }

      return undefined;
    }

    function pushHistory(key: string) {
      if (!isVisitHistory()) {
        return;
      }

      const rest = history.value.filter(item => item !== key);

      history.value = [...rest, key].slice(-HISTORY_LIMIT);
    }

    function removeHistory(keys: string[]) {
      if (!keys.length || !isVisitHistory()) {
        return;
      }

      const keySet = new Set(keys);

      history.value = history.value.filter(item => !keySet.has(item));
    }

    function retainHistory(keys: string[]) {
      if (!isVisitHistory()) {
        return;
      }

      const keySet = new Set(keys);

      history.value = history.value.filter(item => keySet.has(item));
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
      const affixTabs = records
        .filter(record => record.meta.affixTab && !unpinnedKeys.value.includes(record.path))
        .sort((a, b) => {
          return (a.meta.affixTabOrder ?? Infinity) - (b.meta.affixTabOrder ?? Infinity);
        })
        .map(record => createTab(record))
        .filter((tab): tab is TabItem => tab !== null);

      const keys = new Set(affixTabs.map(tab => tab.key));

      const rest = tabs.value.filter(item => {
        if (keys.has(item.key)) {
          return false;
        }

        keys.add(item.key);

        return true;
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

      const existed = tabs.value.find(item => item.key === tab.key);

      if (existed) {
        Object.assign(existed, {
          ...tab,
          affix: existed.affix,
          affixOrder: existed.affixOrder,
          fullPath: existed.affix ? existed.fullPath : tab.fullPath,
        });
      } else {
        const limit = maxCount();

        if (limit > 0 && tabs.value.length >= limit) {
          const index = tabs.value.findIndex(item => !item.affix);

          if (index !== -1) {
            tabs.value.splice(index, 1);
          }
        }

        if (tab.affix) {
          insertAffixTab(tab);
        } else {
          tabs.value.push(tab);
        }
      }

      pushHistory(tab.key);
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
      removeHistory([key]);
    }

    function removeTabs(keys: string[]) {
      if (!keys.length) {
        return;
      }

      const keySet = new Set(keys);

      const removed = tabs.value.filter(item => !item.affix && keySet.has(item.key)).map(item => item.key);

      tabs.value = tabs.value.filter(item => item.affix || !keySet.has(item.key));
      removeHistory(removed);
    }

    function closeOthers(anchorKey: string) {
      tabs.value = tabs.value.filter(item => {
        return item.affix || item.key === anchorKey;
      });

      retainHistory(tabs.value.map(item => item.key));
    }

    function closeAll() {
      const affixTabs = tabs.value.filter(item => item.affix);
      const rest = affixTabs.length ? affixTabs : tabs.value.slice(0, 1);

      tabs.value = rest;
      retainHistory(rest.map(item => item.key));

      return rest[0];
    }

    function setUnpinned(path: string, unpinned: boolean) {
      const keys = unpinnedKeys.value.filter(item => item !== path);

      if (unpinned) {
        keys.push(path);
      }

      unpinnedKeys.value = keys;
    }

    function toggleAffix(key: string) {
      const index = tabs.value.findIndex(item => item.key === key);

      if (index === -1) {
        return;
      }

      const tab = tabs.value[index];

      tabs.value.splice(index, 1);
      tab.affix = !tab.affix;
      setUnpinned(tab.path, !tab.affix);

      if (tab.affix) {
        insertAffixTab(tab);
        return;
      }

      tabs.value.splice(affixCount(), 0, tab);
    }

    function reorderTabs(next: TabItem[]) {
      tabs.value = next;
    }

    function initTabs(router: Router, persist: boolean) {
      if (initialized) {
        return;
      }

      initialized = true;

      const route = router.currentRoute.value;

      tabs.value = tabs.value.filter(tab => !tab.name || router.hasRoute(tab.name));
      retainHistory(tabs.value.map(tab => tab.key));

      tabs.value.forEach(tab => {
        tab.icon ??= router.resolve(tab.fullPath).meta.icon;
      });

      if (!persist) {
        unpinnedKeys.value = [];
      }

      initAffixTabs(router.getRoutes());
      addTab(route);

      if (!persist) {
        closeOthers(resolveKey(route));
      }
    }

    return {
      tabs,
      unpinnedKeys,
      history,
      currentTabs,
      indexOf,
      isVisitHistory,
      popHistory,
      initTabs,
      addTab,
      removeTab,
      removeTabs,
      closeOthers,
      closeAll,
      toggleAffix,
      reorderTabs,
      resolveKey,
      resolveTab,
    };
  },
  {
    persist: {
      key: STORAGE_KEYS.TABBAR,
      pick: ['tabs', 'unpinnedKeys', 'history'],
      storage: sessionStorage,
      serializer: {
        serialize: state => {
          return JSON.stringify(state, (key, value) => {
            if (key !== 'icon' || typeof value === 'string') {
              return value;
            }

            return typeof value === 'object' && value !== null ? undefined : value;
          });
        },
        deserialize: JSON.parse,
      },
    },
  },
);
