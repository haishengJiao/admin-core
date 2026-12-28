<template>
  <el-menu
    ref="menuRef"
    class="custom-horizontal-menu"
    :class="{ 'menu-plain': isPlainStyle }"
    :default-active="route.path"
    :ellipsis-icon="ellipsisIcon"
    mode="horizontal"
    :popper-class="popperClass"
    @select="handleSelect"
  >
    <template v-for="item in menus" :key="item.path">
      <SubMenu :active-path="activePath" :menu="item" />
    </template>
  </el-menu>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed, h, useTemplateRef } from 'vue';
import { useRoute } from 'vue-router';

import type { MenuInstance } from 'element-plus';

import CoreSvg from '@/components/CoreSvg/index.vue';
import { usePreferencesStore } from '@/store';
import SubMenu from '@/views/layout/aside/menu/SubMenu.vue';
import { useMenu, useMenuSelect } from '@/views/layout/composables';

defineOptions({ name: 'HeaderMenu' });

const route = useRoute();
const { isPlainStyle } = storeToRefs(usePreferencesStore());

const { menus, activePath } = useMenu();

const menuRef = useTemplateRef<MenuInstance>('menuRef');

const { handleSelect } = useMenuSelect({ menuRef });

const ellipsisIcon = () => h(CoreSvg, { name: 'header-ellipsis' });

const popperClass = computed(() => {
  const classes = ['custom-horizontal-menu-popper'];

  if (isPlainStyle.value) {
    classes.push('menu-plain');
  }

  return classes.join(' ');
});
</script>

<style>
@reference "tailwindcss";
@reference "@/style/tailwind/theme/index.css";

.custom-horizontal-menu,
.custom-horizontal-menu-popper .el-menu {
  --el-menu-horizontal-height: calc(var(--spacing) * 10);
  --el-menu-text-color: var(--text-heading);
  --el-menu-icon-width: calc(var(--spacing) * 5.5);
  --el-menu-base-level-padding: calc(var(--spacing) * 2.5);
  --el-menu-bg-color: var(--bg);
  --el-menu-horizontal-sub-item-height: calc(var(--spacing) * 10);

  @apply border-b-0! transition-colors! duration-300!;

  .el-menu-item,
  .el-sub-menu__title {
    @apply rounded-lg border-b-0! transition-colors! duration-300! hover:bg-(--el-color-primary-light-9);

    .menu-icon {
      @apply mr-2 flex h-4 w-4 shrink-0 items-center text-base transition-transform duration-250;
    }

    &:hover {
      @apply text-primary;

      .menu-icon {
        @apply scale-120;
      }
    }
  }

  .el-menu-item {
    &.is-active {
      @apply bg-(--el-color-primary-light-8);
    }
  }

  .el-sub-menu {
    &.is-active {
      & > .el-sub-menu__title {
        @apply bg-(--el-color-primary-light-8);
      }
    }
  }
}

.custom-horizontal-menu {
  .el-menu-item,
  .el-sub-menu {
    @apply mr-0.5 shrink-0;
  }

  .el-sub-menu__icon-more {
    @apply w-4! text-base;
  }

  .el-sub-menu__hide-arrow > .el-sub-menu__title {
    @apply px-3!;
  }
}

.custom-horizontal-menu-popper {
  @apply rounded-md;

  .el-menu {
    @apply rounded-md px-2 py-2.5;

    & > li + li {
      @apply mt-0.5;
    }
  }
}

.custom-horizontal-menu.menu-plain,
.custom-horizontal-menu-popper.menu-plain {
  .el-menu-item,
  .el-sub-menu__title {
    @apply rounded-none!;
  }
}

.custom-horizontal-menu-popper.menu-plain .el-menu {
  @apply px-0!;
}
</style>
