import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { MenuInstance } from 'element-plus';
import type { ShallowRef } from 'vue';

interface UseMenuSelectOptions {
  menuRef: Readonly<ShallowRef<MenuInstance | null>>;
  onPathChange?: (path: string) => void;
}

export function useMenuSelect(options: UseMenuSelectOptions) {
  const { menuRef, onPathChange } = options;

  const route = useRoute();
  const router = useRouter();

  const allRoutes = ref(router.getRoutes());
  const active = ref(route.path);

  const handleSelect: MenuInstance['onSelect'] = index => {
    if (active.value === index) return;

    const targetRoute = allRoutes.value.find(item => item.path === index);

    if (!targetRoute) return;

    const { link, openInNewWindow } = targetRoute.meta;

    if (link) {
      menuRef.value?.updateActiveIndex(active.value);
      window.open(link, '_blank');
    } else if (openInNewWindow) {
      menuRef.value?.updateActiveIndex(active.value);
      window.open(index, '_blank');
    } else {
      router.push(index);
    }
  };

  watch(
    () => route.path,
    path => {
      menuRef.value?.updateActiveIndex(path);
      active.value = path;
      onPathChange?.(path);
    },
  );

  return { handleSelect, active };
}
