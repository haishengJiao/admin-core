import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { ScrollbarInstance } from 'element-plus';
import type { Ref } from 'vue';

const SCROLL_GAP = 8;
const SCROLL_OVERLAP = 150;
const SCROLL_DEBOUNCE = 100;
const EDGE_TOLERANCE = 1;
const WHEEL_LINE_HEIGHT = 16;

interface UseTabbarScrollOptions {
  scrollbarRef: Ref<null | ScrollbarInstance | undefined>;
  contentRef: Ref<HTMLElement | null | undefined>;
  activeKey: Ref<string>;
}

export function useTabbarScroll(options: UseTabbarScrollOptions) {
  const { scrollbarRef, contentRef, activeKey } = options;

  const canScroll = ref(false);
  const atStart = ref(true);
  const atEnd = ref(true);

  const getWrap = () => scrollbarRef.value?.wrapRef;

  const updateScrollState = () => {
    const wrap = getWrap();

    if (!wrap) {
      return;
    }

    const max = wrap.scrollWidth - wrap.clientWidth;

    canScroll.value = max > EDGE_TOLERANCE;
    atStart.value = wrap.scrollLeft <= EDGE_TOLERANCE;
    atEnd.value = wrap.scrollLeft >= max - EDGE_TOLERANCE;
  };

  let scrollTimer: ReturnType<typeof setTimeout> | undefined;

  const handleScroll = () => {
    if (scrollTimer) {
      clearTimeout(scrollTimer);
    }
    scrollTimer = setTimeout(updateScrollState, SCROLL_DEBOUNCE);
  };

  const maskClass = computed(() => {
    if (!canScroll.value) {
      return '';
    }
    if (atStart.value) {
      return 'is-mask-right';
    }
    if (atEnd.value) {
      return 'is-mask-left';
    }
    return 'is-mask-both';
  });

  const toPixelDelta = (event: WheelEvent, wrap: HTMLElement) => {
    if (event.deltaMode === 1) {
      return event.deltaY * WHEEL_LINE_HEIGHT;
    }
    if (event.deltaMode === 2) {
      return event.deltaY * wrap.clientWidth;
    }
    return event.deltaY;
  };

  const handleWheel = (event: WheelEvent) => {
    const wrap = getWrap();
    if (!wrap) {
      return;
    }
    const max = wrap.scrollWidth - wrap.clientWidth;

    if (max <= EDGE_TOLERANCE) {
      return;
    }

    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      return;
    }

    const delta = toPixelDelta(event, wrap);

    if (!delta) {
      return;
    }

    if ((delta < 0 && wrap.scrollLeft <= EDGE_TOLERANCE) || (delta > 0 && wrap.scrollLeft >= max - EDGE_TOLERANCE)) {
      return;
    }

    wrap.scrollLeft += delta;
  };

  const scrollPage = (direction: 1 | -1) => {
    const wrap = getWrap();

    if (!wrap) {
      return;
    }

    const distance = Math.max(wrap.clientWidth - SCROLL_OVERLAP, 0);

    wrap.scrollTo({ left: wrap.scrollLeft + direction * distance, behavior: 'smooth' });
  };

  const scrollActiveIntoView = async () => {
    await nextTick();

    const wrap = getWrap();
    const selector = `[data-key="${CSS.escape(activeKey.value)}"]`;
    const el = contentRef.value?.querySelector<HTMLElement>(selector);

    if (!wrap || !el) {
      updateScrollState();
      return;
    }

    const wrapRect = wrap.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const visible = elRect.left >= wrapRect.left - EDGE_TOLERANCE && elRect.right <= wrapRect.right + EDGE_TOLERANCE;

    if (!visible) {
      const next = wrap.scrollLeft + (elRect.left - wrapRect.left) - SCROLL_GAP;
      wrap.scrollTo({ left: Math.max(next, 0), behavior: 'smooth' });
    }

    updateScrollState();
  };

  const refreshLayout = async () => {
    const atRight = atEnd.value;

    await nextTick();

    const wrap = getWrap();

    if (!wrap) {
      return;
    }

    if (atRight) {
      wrap.scrollLeft = wrap.scrollWidth;
      updateScrollState();
      return;
    }

    await scrollActiveIntoView();
  };

  watch(activeKey, () => scrollActiveIntoView(), { immediate: true });

  let contentObserver: MutationObserver | undefined;
  let resizeObserver: ResizeObserver | undefined;
  let tabCount = 0;

  onMounted(() => {
    const wrap = getWrap();

    if (wrap) {
      resizeObserver = new ResizeObserver(() => {
        updateScrollState();
        scrollActiveIntoView();
      });
      resizeObserver.observe(wrap);
    }

    if (contentRef.value) {
      tabCount = contentRef.value.childElementCount;

      contentObserver = new MutationObserver(() => {
        const count = contentRef.value?.childElementCount ?? 0;
        const increased = count > tabCount;

        tabCount = count;
        updateScrollState();

        if (increased) {
          scrollActiveIntoView();
        }
      });
      contentObserver.observe(contentRef.value, { childList: true });
    }

    updateScrollState();
  });

  onBeforeUnmount(() => {
    if (scrollTimer) {
      clearTimeout(scrollTimer);
    }
    contentObserver?.disconnect();
    resizeObserver?.disconnect();
  });

  return {
    canScroll,
    atStart,
    atEnd,
    maskClass,
    scrollPage,
    handleScroll,
    handleWheel,
    scrollActiveIntoView,
    refreshLayout,
  };
}
