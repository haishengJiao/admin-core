<template>
  <ul>
    <li
      v-for="item in menus"
      :key="item.path"
      class="group text-text-body/90 flex cursor-pointer flex-col items-center py-2.75 transition-colors duration-300 not-last:mb-1 hover:bg-(--el-color-primary-light-9)"
      :class="{
        'rounded-lg': !isPlainStyle,
        'bg-primary! text-text-inverse!': isRootActive(item),
      }"
      :title="item.meta?.title"
      @click="handleSelect(item)"
    >
      <MenuIcon
        class="size-5 shrink-0 text-xl! transition-transform duration-250 group-hover:scale-120"
        :icon="iconOf(item)"
      />
      <span class="mt-2 w-full max-w-full truncate text-center text-xs font-normal">{{ item.meta?.title }}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

import { findFirstNavigablePath } from '../../composables/useMenu.ts';
import MenuIcon from '../menu/MenuIcon.vue';

import type { RouteRecordRaw } from 'vue-router';

interface Props {
  menus: RouteRecordRaw[];
  isPlainStyle: boolean;
  activeRootPath?: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  select: [path: string];
}>();

const router = useRouter();

const isRootActive = (item: RouteRecordRaw) => item.path === props.activeRootPath;

const iconOf = (item: RouteRecordRaw) => {
  const { meta } = item;

  return isRootActive(item) ? (meta?.activeIcon ?? meta?.icon) : meta?.icon;
};

const handleSelect = (menu: RouteRecordRaw) => {
  emit('select', menu.path);

  if (menu.children?.length) return;

  const path = findFirstNavigablePath(menu) ?? menu.path;
  const targetRoute = router.getRoutes().find(item => item.path === path);

  if (!targetRoute) return;

  const { link, openInNewWindow } = targetRoute.meta;

  if (link) {
    window.open(link, '_blank');
    return;
  }

  if (openInNewWindow) {
    window.open(path, '_blank');
    return;
  }

  router.push(path);
};
</script>
