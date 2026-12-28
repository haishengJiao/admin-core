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

import SubMenu from './SubMenu.vue';

import type { MenuInstance } from 'element-plus';

import CoreSvg from '@/components/CoreSvg/index.vue';
import { usePreferencesStore } from '@/store';
import { useMenu, useMenuSelect } from '@/views/layout/composables';

defineOptions({ name: 'HorizontalMenu' });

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
