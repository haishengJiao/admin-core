import { storeToRefs } from 'pinia';
import { computed, onUnmounted, ref, watch } from 'vue';

import type { ScrollbarProvide } from '@/types';
import type { CSSProperties, Ref } from 'vue';

import { usePreferencesStore } from '@/store';

const SCROLL_SHADOW_THRESHOLD = 20;
const SCROLL_START_HIDE_THRESHOLD = 20;
const SCROLL_DIRECTION_THRESHOLD = 1;
const END_DEAD_ZONE = 2;

interface UseHeaderLayoutOptions {
  scrollY: Ref<number>;
  headerWrapRef: Ref<HTMLElement | null>;
  mainScrollbar: ScrollbarProvide['scrollbarRef'];
}

export function useHeaderLayout(options: UseHeaderLayoutOptions) {
  const { scrollY, headerWrapRef, mainScrollbar } = options;

  const { layout, isFullContent, isHeaderSidebarNav, isMixedNav, isHeaderFixed, isHeaderAuto, isHeaderScroll } =
    storeToRefs(usePreferencesStore());

  const showHeader = computed(() => layout.value.header.enable && !layout.value.header.hidden);
  const showTabBar = computed(() => layout.value.tabbar.enable);
  const isGlobalHeader = computed(() => (isHeaderSidebarNav.value || isMixedNav.value) && showHeader.value);
  const isHeaderOverlay = computed(() => layout.value.header.mode !== 'static');

  const headerScrollVisible = ref(true);
  const isHeaderHidden = computed(() => (isHeaderAuto.value || isHeaderScroll.value) && !headerScrollVisible.value);

  const isHeaderSwitching = ref(false);
  let headerSwitchRaf = 0;

  const headerHeight = computed(() => {
    const parts: string[] = [];
    if (showHeader.value && !isHeaderSidebarNav.value && !isMixedNav.value) parts.push('var(--header-height)');

    if (showTabBar.value) parts.push('var(--tabbar-height)');

    if (!parts.length) return '0px';

    return parts.length === 1 ? parts[0] : `calc(${parts.join(' + ')})`;
  });

  const headerShadowTarget = computed<'header' | 'none' | 'wrap'>(() => {
    if (isFullContent.value || scrollY.value <= SCROLL_SHADOW_THRESHOLD) return 'none';

    const hasShadow = isGlobalHeader.value && !isHeaderOverlay.value ? true : isHeaderOverlay.value;
    if (!hasShadow) return 'none';

    return isGlobalHeader.value && (!showTabBar.value || !isHeaderOverlay.value) ? 'header' : 'wrap';
  });

  const headerClass = computed(() => ({
    'fixed inset-x-0 top-0 z-40': isGlobalHeader.value,
    'shadow-[0_16px_24px_var(--bg)]': headerShadowTarget.value === 'header',
  }));

  const headerStyle = computed((): CSSProperties => {
    return {
      position: isHeaderOverlay.value || isFullContent.value ? 'absolute' : 'static',
      top: isHeaderHidden.value || isFullContent.value ? `calc(-1 * (${headerHeight.value}))` : '0px',
      transitionDuration: isHeaderSwitching.value ? '0ms' : '',
    };
  });

  const mainStyle = computed((): CSSProperties => {
    const needMarginTop =
      (isHeaderFixed.value ||
        ((isHeaderScroll.value || isHeaderAuto.value) && scrollY.value <= SCROLL_START_HIDE_THRESHOLD)) &&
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

    const viewportOffset = isGlobalHeader.value ? ' - var(--header-height)' : '';
    const viewportHeight = `calc(100vh${viewportOffset})`;
    const h = headerHeight.value;
    const isHeaderPinned =
      isHeaderFixed.value || ((isHeaderAuto.value || isHeaderScroll.value) && !isHeaderHidden.value);

    if (isHeaderPinned) {
      return {
        height: `calc(100vh${viewportOffset} - ${h})`,
        top: h,
      };
    }

    if (isHeaderAuto.value || isHeaderScroll.value) {
      return {
        height: viewportHeight,
        top: '0px',
      };
    }

    const topOffset = `max(0px, calc(${h} - ${scrollY.value}px))`;
    const contentHeight = `min(${viewportHeight}, calc(100vh${viewportOffset} - ${h} + ${scrollY.value}px))`;

    return {
      top: topOffset,
      height: contentHeight,
    };
  });

  const handleMainMouseMove = (e: MouseEvent) => {
    if (!isHeaderAuto.value || scrollY.value <= SCROLL_START_HIDE_THRESHOLD) return;
    const wrapBottom = headerWrapRef.value?.getBoundingClientRect().bottom ?? 0;
    if (!isHeaderHidden.value) {
      headerScrollVisible.value = e.clientY <= wrapBottom;
    } else if (isGlobalHeader.value) {
      headerScrollVisible.value = e.clientY <= wrapBottom;
    } else {
      headerScrollVisible.value = e.clientY <= SCROLL_SHADOW_THRESHOLD;
    }
  };

  let lastScrollY = 0;
  let accumulated = 0;

  const getMaxScrollY = () => {
    const wrap = mainScrollbar.value?.wrapRef;
    return wrap ? Math.max(0, wrap.scrollHeight - wrap.clientHeight) : 0;
  };

  watch(
    () => scrollY.value,
    currentY => {
      const prevY = lastScrollY;

      if (currentY <= SCROLL_START_HIDE_THRESHOLD) {
        if (isHeaderScroll.value || isHeaderAuto.value) {
          headerScrollVisible.value = true;
        }
        lastScrollY = currentY;
        accumulated = 0;
        return;
      }

      if (!isHeaderScroll.value) {
        if (isHeaderAuto.value && prevY <= SCROLL_START_HIDE_THRESHOLD) {
          headerScrollVisible.value = false;
        }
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

  watch(showHeader, () => {
    headerScrollVisible.value = true;
  });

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

  onUnmounted(() => {
    cancelAnimationFrame(headerSwitchRaf);
  });

  return {
    showHeader,
    showTabBar,
    isGlobalHeader,
    isHeaderHidden,
    headerClass,
    headerStyle,
    headerShadowTarget,
    mainStyle,
    spinnerStyle,
    handleMainMouseMove,
  };
}
