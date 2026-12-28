<template>
  <el-menu
    ref="menuRef"
    class="custom-horizontal-menu"
    :class="{ 'menu-plain': isPlainStyle }"
    :default-active="mixedRootPath"
    :ellipsis-icon="ellipsisIcon"
    mode="horizontal"
    :popper-class="popperClass"
    @select="index => handleRootSelect(index, menuRef)"
  >
    <MenuItem v-for="item in menus" :key="item.path" :icon="getRootMenuIcon(item)" :menu="item" />
  </el-menu>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed, h, useTemplateRef } from 'vue';

import MenuItem from './MenuItem.vue';

import type { MenuInstance } from 'element-plus';

import CoreSvg from '@/components/CoreSvg/index.vue';
import { usePreferencesStore } from '@/store';
import { useMenu } from '@/views/layout/composables';

defineOptions({ name: 'HeaderRootMenu' });

const { isPlainStyle } = storeToRefs(usePreferencesStore());
const { menus, mixedRootPath, getRootMenuIcon, handleRootSelect } = useMenu();
const menuRef = useTemplateRef<MenuInstance>('menuRef');

const ellipsisIcon = () => h(CoreSvg, { name: 'header-ellipsis' });

const popperClass = computed(() => {
  const classes = ['custom-horizontal-menu-popper'];

  if (isPlainStyle.value) {
    classes.push('menu-plain');
  }

  return classes.join(' ');
});
</script>
