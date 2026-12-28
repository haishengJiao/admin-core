<template>
  <el-menu
    ref="menuRef"
    class="custom-vertical-menu"
    :class="menuRootClass"
    :collapse="collapsed"
    :collapse-transition="false"
    :default-active="route.path"
    :popper-class="popperClass"
    :unique-opened="accordion"
    @close="handleSubMenuClose"
    @select="handleSelect"
  >
    <template v-for="item in menus" :key="item.path">
      <SubMenu :active-path="activePath" :menu="item" />
    </template>
  </el-menu>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, useTemplateRef } from 'vue';
import { useRoute } from 'vue-router';

import SubMenu from './SubMenu.vue';

import type { MenuInstance } from 'element-plus';
import type { RouteRecordRaw } from 'vue-router';

import { usePreferencesStore } from '@/store';
import { useMenu } from '@/views/layout/composables';

interface Props {
  collapsed: boolean;
  menus: RouteRecordRaw[];
}

const props = defineProps<Props>();

const route = useRoute();
const { layout, isPlainStyle } = storeToRefs(usePreferencesStore());

const accordion = computed(() => layout.value.navigation.accordion);
const collapsed = computed(() => props.collapsed);
const showCollapsedTitle = computed(() => collapsed.value && layout.value.sidebar.collapsedShowTitle);
const isPopperHidden = computed(() => layout.value.sidebar.collapsed && !layout.value.sidebar.expandOnHover);

const menuRootClass = computed(() => {
  return {
    'menu-collapse-show-title': showCollapsedTitle.value,
    'menu-plain': isPlainStyle.value,
  };
});

const popperClass = computed(() => {
  const classes = ['custom-vertical-menu-popper'];

  if (isPopperHidden.value) {
    classes.push('hidden');
  }

  if (isPlainStyle.value) {
    classes.push('menu-plain');
  }

  return classes.join(' ');
});

const menuRef = useTemplateRef<MenuInstance>('menuRef');

const subMenuIndexes = computed(() => {
  const indexes = new Set<string>();

  const walk = (list: RouteRecordRaw[]) => {
    list.forEach(item => {
      if (!item.children?.length) return;

      indexes.add(item.path);
      walk(item.children);
    });
  };

  walk(props.menus);

  return indexes;
});

const expandActiveAncestors = () => {
  if (collapsed.value) return;

  activePath.value.slice(0, -1).forEach(path => {
    if (subMenuIndexes.value.has(path)) {
      menuRef.value?.open(path);
    }
  });
};

const handleSubMenuClose = (index: string) => {
  if (!accordion.value) return;

  const prefix = index.endsWith('/') ? index : `${index}/`;

  subMenuIndexes.value.forEach(path => {
    if (path.startsWith(prefix)) {
      menuRef.value?.close(path);
    }
  });
};

onMounted(() => {
  nextTick(expandActiveAncestors);
});

const { activePath, handleSelect } = useMenu({
  menuRef,
  onPathChange: () => nextTick(expandActiveAncestors),
});
</script>

<style>
@reference "tailwindcss";
@reference "@/style/tailwind/theme/index.css";

.custom-vertical-menu,
.custom-vertical-menu-popper .el-menu {
  --el-menu-text-color: var(--text-heading);
  --el-menu-icon-width: calc(var(--spacing) * 4.5);
  --el-menu-item-height: calc(var(--spacing) * 10.5);
  --el-menu-sub-item-height: calc(var(--spacing) * 10.5);
  --el-menu-base-level-padding: calc(var(--spacing) * 3);
  --el-menu-bg-color: var(--bg);

  @apply border-r-0! transition-colors! duration-300!;

  .el-menu-item,
  .el-sub-menu__title {
    @apply rounded-lg transition-colors! duration-300! hover:bg-(--el-color-primary-light-9);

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
        @apply text-primary;
      }
    }
  }

  .el-sub-menu,
  .el-menu-item,
  .el-sub-menu__title {
    @apply mb-0.5;

    &:last-child {
      @apply mb-0;
    }
  }

  &.el-menu--collapse {
    .el-sub-menu.is-active .el-sub-menu__title {
      @apply bg-(--el-color-primary-light-8);
    }

    .el-menu-item,
    .el-sub-menu__title {
      @apply justify-center;
    }

    .el-menu-item,
    .el-sub-menu {
      .menu-icon {
        @apply mr-0;
      }
    }
  }
}

.custom-vertical-menu .el-sub-menu .el-menu {
  @apply border-r-0! transition-all! duration-300!;
}

.custom-vertical-menu-popper,
.custom-vertical-menu-popper .el-menu {
  @apply rounded-md;
}

.custom-vertical-menu-popper .el-menu {
  --el-menu-item-height: calc(var(--spacing) * 10);
  --el-menu-sub-item-height: calc(var(--spacing) * 10);

  @apply px-2 py-2.5;
}

.custom-vertical-menu.menu-plain.el-menu--collapse {
  @apply w-full;
}

.custom-vertical-menu.el-menu--collapse.menu-collapse-show-title {
  --el-menu-item-height: calc(var(--spacing) * 14);
  --el-menu-sub-item-height: calc(var(--spacing) * 14);

  @apply w-full;

  > .el-menu-item,
  > .el-sub-menu > .el-sub-menu__title {
    @apply flex-col items-center justify-center gap-0.5 px-0!;

    > span {
      @apply visible mt-1 block h-auto w-auto max-w-full overflow-hidden text-center text-xs leading-none text-ellipsis whitespace-nowrap;
    }
  }
}

.custom-vertical-menu.menu-plain .el-menu-item,
.custom-vertical-menu.menu-plain .el-sub-menu__title,
.custom-vertical-menu-popper.menu-plain .el-menu-item,
.custom-vertical-menu-popper.menu-plain .el-sub-menu__title {
  @apply rounded-none!;
}

.custom-vertical-menu-popper.menu-plain .el-menu {
  @apply px-0!;
}
</style>
