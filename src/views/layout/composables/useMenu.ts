import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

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

export function findFirstNavigablePath(menu: RouteRecordRaw): string | undefined {
  if (typeof menu.redirect === 'string') {
    return menu.redirect;
  }

  if (menu.component || menu.meta?.link) {
    return menu.path;
  }

  for (const child of menu.children ?? []) {
    const childPath = findFirstNavigablePath(child);

    if (childPath) {
      return childPath;
    }
  }

  return undefined;
}

const mixedRootPath = ref<string>();

export function setMixedRootPath(path: string | undefined) {
  mixedRootPath.value = path;
}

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

  return { menus, activePath, activeSubMenus, mixedRootPath };
}
