<template>
  <header
    class="bg-header border-border text-text-body flex h-(--header-height) items-center border-b px-2 transition-all duration-300"
    :class="{ dark: darkHeader && isLight }"
  >
    <MenuLogo v-if="showLogo" class="-ml-2 shrink-0" :style="{ width: logoWidth }" />
    <Quick />
    <div class="min-w-0 flex-1 overflow-hidden">
      <HorizontalMenu v-if="isHeaderNav" />
      <HeaderRootMenu v-if="isMixedNav" />
    </div>
    <div class="flex items-center gap-1">
      <Tools
        :show-fullscreen-toggle="fullscreenToggle"
        :show-language-toggle="languageToggle"
        :show-theme-toggle="themeToggle"
      />
      <User class="mr-2 ml-1" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import Quick from './Quick.vue';
import Tools from './Tools.vue';
import User from './User.vue';

import { usePreferencesStore } from '@/store';
import { HeaderRootMenu, HorizontalMenu, MenuLogo } from '@/views/layout/menu';

const { appearance, isLight, layout, isHeaderNav, isHeaderSidebarNav, isMixedNav } = storeToRefs(usePreferencesStore());

const darkHeader = computed(() => appearance.value.theme.darkHeader);
const showLogo = computed(() => isHeaderSidebarNav.value || isHeaderNav.value || isMixedNav.value);
const logoWidth = computed(() => `${layout.value.sidebar.width}px`);
const themeToggle = computed(() => layout.value.widget.themeToggle);
const languageToggle = computed(() => layout.value.widget.languageToggle);
const fullscreenToggle = computed(() => layout.value.widget.fullscreenToggle);
</script>
