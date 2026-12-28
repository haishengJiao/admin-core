import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { MenuInstance } from 'element-plus';
import type { RouteRecordRaw } from 'vue-router';

import { translateTitle } from '@/locales';

function findActivePath(path: string, menuList: RouteRecordRaw[] = []): string[] {
  for (const item of menuList) {
    if (item.path === path) {
      return [item.path];
    }

    if (item.children?.length) {
      const childPath = findActivePath(path, item.children);

      if (childPath.length) {
        return [item.path, ...childPath];
      }
    }
  }

  return [];
}

function translateRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
  return routes.map(route => {
    const newRoute = { ...route };
    const { meta, children } = newRoute;

    if (meta?.title) {
      newRoute.meta = { ...meta, title: translateTitle(meta.title) };
    }

    if (children?.length) {
      newRoute.children = translateRoutes(children);
    }

    return newRoute;
  });
}

const mixedRootPath = ref<string>();

export function useMenu() {
  const route = useRoute();
  const router = useRouter();

  const menus = computed(() => {
    const routes = router.getRoutes().find(item => item.path === '/')?.children ?? [];

    return translateRoutes(routes);
  });

  const activePath = ref<string[]>(findActivePath(route.path, menus.value));

  const activeSubMenus = computed(() => {
    const root = menus.value.find(item => item.path === mixedRootPath.value);

    return root?.children ?? [];
  });

  watch(
    () => route.path,
    path => {
      activePath.value = findActivePath(path, menus.value);
      mixedRootPath.value = activePath.value[0];
    },
  );

  if (!mixedRootPath.value) {
    mixedRootPath.value = activePath.value[0];
  }

  const isRootActive = (menu: RouteRecordRaw) => menu.path === mixedRootPath.value;

  const getRootMenuIcon = (menu: RouteRecordRaw) => {
    const { meta } = menu;

    return isRootActive(menu) ? (meta?.activeIcon ?? meta?.icon) : meta?.icon;
  };

  const setMixedRootPath = (path: string | undefined) => {
    mixedRootPath.value = path;
  };

  const handleRootSelect = (index: string, menuInstance?: MenuInstance | null) => {
    const menu = menus.value.find(item => item.path === index);

    if (!menu) return;

    if (menu.children?.length) {
      setMixedRootPath(menu.path);
      return;
    }

    const targetRoute = router.getRoutes().find(item => item.path === index);

    if (!targetRoute) return;

    const { link, openInNewWindow } = targetRoute.meta;

    if (link) {
      menuInstance?.updateActiveIndex(mixedRootPath.value ?? '');
      window.open(link, '_blank');
      return;
    }

    if (openInNewWindow) {
      menuInstance?.updateActiveIndex(mixedRootPath.value ?? '');
      window.open(index, '_blank');
      return;
    }

    router.push(index);
  };

  return {
    menus,
    activePath,
    activeSubMenus,
    mixedRootPath,
    isRootActive,
    getRootMenuIcon,
    setMixedRootPath,
    handleRootSelect,
  };
}
