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
      @click="handleRootSelect(item.path)"
    >
      <MenuIcon
        class="size-5 shrink-0 text-xl! transition-transform duration-250 group-hover:scale-120"
        :icon="getRootMenuIcon(item)"
      />
      <span class="mt-2 w-full max-w-full truncate text-center text-xs font-normal">{{ item.meta?.title }}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';

import MenuIcon from './MenuIcon.vue';

import { usePreferencesStore } from '@/store';
import { useMenu } from '@/views/layout/composables';

const { isPlainStyle } = storeToRefs(usePreferencesStore());
const { menus, isRootActive, getRootMenuIcon, handleRootSelect } = useMenu();
</script>
