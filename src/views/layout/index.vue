<template>
  <div class="flex h-full w-full" :class="{ 'pt-(--header-height)': isGlobalHeader }">
    <Transition name="sidebar-fade">
      <LayoutAside v-if="showSidebar" v-show="!isFullContent" :style="{ width: sidebarWidth }" />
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
import { computed, useTemplateRef, nextTick, onUnmounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import LayoutAside from './aside/index.vue';
import { useLayoutScroll } from './composables/useLayoutScroll.ts';
import { useMenu } from './composables/useMenu.ts';
import LayoutFooter from './footer/index.vue';
import LayoutHeader from './header/index.vue';
import LayoutMain from './main/index.vue';
import LayoutTabBar from './tabbar/index.vue';

import type { CSSProperties } from 'vue';

import { useMainSpinner } from '@/composables';
import { usePreferencesStore } from '@/store';
import { usePreferencesPosition } from '@/views/preferences/composables';
import { FixedPreferencesButton } from '@/views/preferences/widgets';

const SCROLL_SHADOW_THRESHOLD = 20;
const SCROLL_START_HIDE_THRESHOLD = 20;

const route = useRoute();
const router = useRouter();
const {
  layout,
  isFullContent,
  isCompact,
  isHeaderSidebarNav,
  isSidebarMixedNav,
  isHeaderFixed,
  isHeaderAuto,
  isHeaderScroll,
  general,
} = storeToRefs(usePreferencesStore());
const { fixed } = usePreferencesPosition();
const { spinning } = useMainSpinner();
const { activeSubMenus } = useMenu();
const mainScrollbar = useTemplateRef('mainScrollbar');
const { y: scrollY, handleEndReached, handleScroll, lockScroll, unlockScroll } = useLayoutScroll(mainScrollbar);

const showSidebar = computed(() => layout.value.sidebar.enable && !layout.value.sidebar.hidden);
const showTabBar = computed(() => layout.value.tabbar.enable);
const showFooter = computed(() => layout.value.footer.enable);
const fixedFooter = computed(() => layout.value.footer.fixed);
const enableLoading = computed(() => general.value.animation.loading);
const transitionEnable = computed(() => general.value.animation.enable);
const showHeader = computed(() => layout.value.header.enable && !layout.value.header.hidden);
const isGlobalHeader = computed(() => isHeaderSidebarNav.value && showHeader.value);

const isHeaderOverlay = computed(() => layout.value.header.mode !== 'static');

const headerClass = computed(() => ({
  'fixed inset-x-0 top-0 z-40': isGlobalHeader.value,
  'shadow-[0_16px_24px_var(--bg)]': headerShadowTarget.value === 'header',
}));

const headerWrapRef = useTemplateRef('headerWrapRef');
const headerScrollVisible = ref(true);
const isHeaderHidden = computed(() => (isHeaderAuto.value || isHeaderScroll.value) && !headerScrollVisible.value);

const headerHeight = computed(() => {
  const parts: string[] = [];
  if (showHeader.value && !isHeaderSidebarNav.value) parts.push('var(--header-height)');

  if (showTabBar.value) parts.push('var(--tabbar-height)');

  if (!parts.length) return '0px';

  return parts.length === 1 ? parts[0] : `calc(${parts.join(' + ')})`;
});
const headerStyle = computed((): CSSProperties => {
  return {
    position: isHeaderOverlay.value || isFullContent.value ? 'absolute' : 'static',
    top: isHeaderHidden.value || isFullContent.value ? `calc(-1 * (${headerHeight.value}))` : '0px',
    transitionDuration: isHeaderSwitching.value ? '0ms' : '',
  };
});

const headerShadowTarget = computed<'header' | 'none' | 'wrap'>(() => {
  if (isFullContent.value || scrollY.value <= SCROLL_SHADOW_THRESHOLD) return 'none';

  const hasShadow = isGlobalHeader.value && !isHeaderOverlay.value ? true : isHeaderOverlay.value;
  if (!hasShadow) return 'none';

  return isGlobalHeader.value && (!showTabBar.value || !isHeaderOverlay.value) ? 'header' : 'wrap';
});

const mainStyle = computed((): CSSProperties => {
  const needMarginTop =
    (isHeaderFixed.value || (isHeaderScroll.value && scrollY.value <= SCROLL_START_HIDE_THRESHOLD)) &&
    !isFullContent.value;
  return {
    marginTop: needMarginTop ? headerHeight.value : '0px',
    transitionDuration: isHeaderSwitching.value ? '0ms' : '',
  };
});

const spinnerStyle = computed((): CSSProperties => {
  if (isFullContent.value) {
    return {
      height: '100vh',
      top: '0px',
    };
  }

  const h = headerHeight.value;
  const isHeaderPinned = isHeaderFixed.value || ((isHeaderAuto.value || isHeaderScroll.value) && !isHeaderHidden.value);

  if (isHeaderPinned) {
    return {
      height: `calc(100vh - ${h})`,
      top: h,
    };
  }

  if (isHeaderAuto.value || isHeaderScroll.value) {
    return {
      height: '100vh',
      top: '0px',
    };
  }

  const topOffset = `max(0px, calc(${h} - ${scrollY.value}px))`;
  const contentHeight = `min(100vh, calc(100vh - ${h} + ${scrollY.value}px))`;

  return {
    top: topOffset,
    height: contentHeight,
  };
});

const isFixedHeight = computed(() => {
  const { iframeSrc, selfScroll } = route.meta;
  return !!iframeSrc || !!selfScroll;
});

const sidebarWidth = computed(() => {
  const { width, collapsed, mixedWidth, extraCollapsedWidth, expandOnHover } = layout.value.sidebar;

  if (isSidebarMixedNav.value) {
    if (!activeSubMenus.value.length) return `${mixedWidth}px`;

    const mixedNavWidth = collapsed ? (expandOnHover ? extraCollapsedWidth : 0) : width;
    return `${mixedWidth + mixedNavWidth}px`;
  }

  if (collapsed) {
    return `${extraCollapsedWidth}px`;
  }
  return `${width}px`;
});

const removeBeforeEach = router.beforeEach(() => {
  lockScroll();
});
const removeAfterEach = router.afterEach(() => {
  nextTick(() => {
    unlockScroll();

    headerScrollVisible.value = true;

    if (!transitionEnable.value) {
      mainScrollbar.value?.scrollTo(0, 0);
      mainScrollbar.value?.update();
    }
  });
});

const isHeaderSwitching = ref(false);
let headerSwitchRaf = 0;

const handleMainMouseMove = (e: MouseEvent) => {
  if (!isHeaderAuto.value) return;
  const wrapBottom = headerWrapRef.value?.getBoundingClientRect().bottom ?? 0;
  if (!isHeaderHidden.value) {
    headerScrollVisible.value = e.clientY <= wrapBottom;
  } else if (isGlobalHeader.value) {
    headerScrollVisible.value = e.clientY <= wrapBottom;
  } else {
    headerScrollVisible.value = e.clientY <= SCROLL_SHADOW_THRESHOLD;
  }
};

watch(
  () => [layout.value.layout, layout.value.header.mode] as const,
  ([currentLayout], [previousLayout]) => {
    headerScrollVisible.value = true;

    if (currentLayout === 'full-content' || previousLayout === 'full-content') return;

    isHeaderSwitching.value = true;
    cancelAnimationFrame(headerSwitchRaf);
    headerSwitchRaf = requestAnimationFrame(() => {
      isHeaderSwitching.value = false;
    });
  },
);

watch(showHeader, () => {
  headerScrollVisible.value = true;
});

const SCROLL_DIRECTION_THRESHOLD = 1;
const END_DEAD_ZONE = 2;
let lastScrollY = 0;
let accumulated = 0;
const getMaxScrollY = () => {
  const wrap = mainScrollbar.value?.wrapRef;
  return wrap ? Math.max(0, wrap.scrollHeight - wrap.clientHeight) : 0;
};
watch(
  () => scrollY.value,
  currentY => {
    if (!isHeaderScroll.value) {
      lastScrollY = currentY;
      accumulated = 0;
      return;
    }

    if (currentY <= SCROLL_START_HIDE_THRESHOLD) {
      headerScrollVisible.value = true;
      lastScrollY = currentY;
      accumulated = 0;
      return;
    }

    const delta = currentY - lastScrollY;
    lastScrollY = currentY;

    const maxY = getMaxScrollY();
    if (maxY > SCROLL_START_HIDE_THRESHOLD && currentY >= maxY - END_DEAD_ZONE) {
      accumulated = 0;
      headerScrollVisible.value = false;
      return;
    }

    if (delta !== 0 && Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
    accumulated += delta;

    if (accumulated > SCROLL_DIRECTION_THRESHOLD) {
      headerScrollVisible.value = false;
    } else if (accumulated < -SCROLL_DIRECTION_THRESHOLD) {
      headerScrollVisible.value = true;
    }
  },
);

onUnmounted(() => {
  removeBeforeEach();
  removeAfterEach();
  cancelAnimationFrame(headerSwitchRaf);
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
  width: v-bind('sidebarWidth') !important;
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
