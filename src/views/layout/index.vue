<template>
  <div class="flex h-full w-full" :class="{ 'pt-(--header-height)': isGlobalHeader }">
    <Transition name="sidebar-fade">
      <LayoutAside v-if="showSidebar" v-show="!isFullContent" :style="{ width: asideWidth }" />
    </Transition>
    <div class="relative flex flex-1 flex-col" @mousemove="handleMainMouseMove">
      <el-scrollbar
        ref="mainScrollbar"
        class="flex-1 [&_.el-scrollbar\_\_bar]:z-10!"
        height="100%"
        view-class="flex flex-col h-full"
        wrap-class="main-scrollbar-wrap"
        @end-reached="handleEndReached"
        @scroll="handleScroll"
      >
        <div class="flex h-full flex-col">
          <div
            ref="headerWrapRef"
            class="z-2 w-full transition-[top] duration-300"
            :class="{
              'shadow-[0_16px_24px_var(--bg)]': headerShadowTarget === 'wrap',
            }"
            :style="headerStyle"
          >
            <Transition name="header-fade">
              <LayoutHeader v-if="showHeader" :class="headerClass" />
            </Transition>
            <Transition name="tabbar-fade">
              <LayoutTabBar v-if="showTabBar" />
            </Transition>
          </div>

          <div
            class="bg-bg-page flex-1 transition-[margin-top] duration-300"
            :class="{ 'overflow-hidden': isFixedHeight }"
            :style="mainStyle"
          >
            <LayoutMain class="h-full" :class="{ 'mx-auto my-0 max-w-300': isCompact }" />
          </div>

          <Transition name="footer-fade">
            <LayoutFooter v-if="showFooter" v-show="!isFullContent" :class="{ 'sticky bottom-0': fixedFooter }" />
          </Transition>
        </div>
      </el-scrollbar>

      <Spinner v-if="enableLoading" :spinning="spinning" :style="spinnerStyle" />
    </div>

    <FixedPreferencesButton v-if="fixed" />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, useTemplateRef, nextTick, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import LayoutAside from './aside/index.vue';
import { useLayoutScroll, useMenu, useHeaderLayout, useSidebarWidth } from './composables';
import LayoutFooter from './footer/index.vue';
import LayoutHeader from './header/index.vue';
import LayoutMain from './main/index.vue';
import LayoutTabBar from './tabbar/index.vue';

import { useMainSpinner } from '@/composables';
import { usePreferencesStore } from '@/store';
import { usePreferencesPosition } from '@/views/preferences/composables';
import { FixedPreferencesButton } from '@/views/preferences/widgets';

const route = useRoute();
const router = useRouter();
const { layout, isFullContent, isCompact, general } = storeToRefs(usePreferencesStore());
const { fixed } = usePreferencesPosition();
const { spinning } = useMainSpinner();
const { activeSubMenus } = useMenu();
const { asideWidth } = useSidebarWidth({ activeSubMenus });
const mainScrollbar = useTemplateRef('mainScrollbar');
const headerWrapRef = useTemplateRef('headerWrapRef');
const { y: scrollY, handleEndReached, handleScroll, lockScroll, unlockScroll } = useLayoutScroll(mainScrollbar);

const {
  showHeader,
  showTabBar,
  isGlobalHeader,
  headerClass,
  headerStyle,
  headerShadowTarget,
  mainStyle,
  spinnerStyle,
  handleMainMouseMove,
} = useHeaderLayout({ scrollY, headerWrapRef, mainScrollbar });

const showSidebar = computed(() => layout.value.sidebar.enable && !layout.value.sidebar.hidden);
const showFooter = computed(() => layout.value.footer.enable);
const fixedFooter = computed(() => layout.value.footer.fixed);
const enableLoading = computed(() => general.value.animation.loading);
const transitionEnable = computed(() => general.value.animation.enable);

const isFixedHeight = computed(() => {
  const { iframeSrc, selfScroll } = route.meta;
  return !!iframeSrc || !!selfScroll;
});

const removeBeforeEach = router.beforeEach(() => {
  lockScroll();
});
const removeAfterEach = router.afterEach(() => {
  nextTick(() => {
    unlockScroll();

    if (!transitionEnable.value) {
      mainScrollbar.value?.scrollTo(0, 0);
      mainScrollbar.value?.update();
    }
  });
});

onUnmounted(() => {
  removeBeforeEach();
  removeAfterEach();
});
</script>

<style scoped>
.sidebar-fade-enter-from,
.sidebar-fade-leave-to {
  width: 0 !important;
}

.sidebar-fade-enter-active,
.sidebar-fade-leave-active {
  overflow: hidden;
  transition: width 0.3s ease !important;
}

.sidebar-fade-enter-to,
.sidebar-fade-leave-from {
  width: v-bind('asideWidth') !important;
}

.header-fade-enter-from,
.header-fade-leave-to,
.tabbar-fade-enter-from,
.tabbar-fade-leave-to,
.footer-fade-enter-from,
.footer-fade-leave-to {
  height: 0;
}

.header-fade-enter-active,
.header-fade-leave-active,
.tabbar-fade-enter-active,
.tabbar-fade-leave-active,
.footer-fade-enter-active,
.footer-fade-leave-active {
  overflow: hidden;
  transition: height 0.3s ease;
}

.header-fade-enter-to,
.header-fade-leave-from {
  height: var(--header-height);
}

.tabbar-fade-enter-to,
.tabbar-fade-leave-from {
  height: var(--tabbar-height);
}

.footer-fade-enter-to,
.footer-fade-leave-from {
  height: var(--footer-height);
}
</style>
