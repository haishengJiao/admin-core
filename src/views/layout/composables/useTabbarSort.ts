import { useSortable } from '@vueuse/integrations/useSortable';
import { computed, ref, watch } from 'vue';

import type { TabItem } from '@/store';
import type { Ref } from 'vue';

import { useIsMobile } from '@/composables';
import { usePreferencesStore, useTabbarStore } from '@/store';

interface UseTabbarSortOptions {
  contentRef: Ref<HTMLElement | null | undefined>;
}

export function useTabbarSort(options: UseTabbarSortOptions) {
  const { contentRef } = options;

  const tabbar = useTabbarStore();
  const preferences = usePreferencesStore();
  const { isMobile } = useIsMobile();

  const isSorting = ref(false);

  const list = computed<TabItem[]>({
    get: () => tabbar.tabs,
    set: next => tabbar.reorderTabs(next),
  });

  const isSortable = () => preferences.layout.tabbar.draggable && !isMobile.value;

  const { option } = useSortable(contentRef, list, {
    animation: 200,
    draggable: '[data-affix="false"]',
    ghostClass: 'is-sorting',
    scroll: true,
    scrollSensitivity: 40,
    scrollSpeed: 10,
    bubbleScroll: true,
    disabled: !isSortable(),
    onStart: () => {
      isSorting.value = true;
    },
    onEnd: evt => {
      if (evt.oldIndex === evt.newIndex) {
        isSorting.value = false;
      }
    },
    onMove: evt => {
      const related = evt.related;

      return evt.dragged.dataset.affix === (related instanceof HTMLElement ? related.dataset.affix : undefined);
    },
  });

  watch(
    () => tabbar.tabs,
    () => {
      isSorting.value = false;
    },
    { flush: 'post' },
  );

  watch(isSortable, enabled => option('disabled', !enabled));

  return { isSorting };
}
