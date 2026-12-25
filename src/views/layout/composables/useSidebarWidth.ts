import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

import type { Ref } from 'vue';
import type { RouteRecordRaw } from 'vue-router';

import { usePreferencesStore } from '@/store';

interface UseSidebarWidthOptions {
  activeSubMenus: Ref<RouteRecordRaw[]>;
  hovering?: Ref<boolean>;
}

export function useSidebarWidth(options: UseSidebarWidthOptions) {
  const { activeSubMenus, hovering = ref(false) } = options;

  const { layout, isSidebarMixedNav } = storeToRefs(usePreferencesStore());

  const collapsed = computed(() => layout.value.sidebar.collapsed);
  const mixedWidth = computed(() => layout.value.sidebar.mixedWidth);
  const isHoverExpanded = computed(() => collapsed.value && !layout.value.sidebar.expandOnHover && hovering.value);
  const basePanelWidth = computed(() => {
    if (collapsed.value) return layout.value.sidebar.extraCollapsedWidth;

    return layout.value.sidebar.width;
  });
  const isEmptyPanel = computed(() => isSidebarMixedNav.value && !activeSubMenus.value.length);
  const isPanelHidden = computed(() => {
    if (isEmptyPanel.value) return true;

    return isSidebarMixedNav.value && collapsed.value && !isHoverExpanded.value && !layout.value.sidebar.expandOnHover;
  });
  const panelWidth = computed(() => {
    if (isPanelHidden.value) return '0px';

    return `${isHoverExpanded.value ? layout.value.sidebar.width : basePanelWidth.value}px`;
  });

  const panelLeft = computed(() => (isSidebarMixedNav.value ? `${mixedWidth.value}px` : '0px'));

  const asideWidth = computed(() => {
    const { width, extraCollapsedWidth, expandOnHover } = layout.value.sidebar;
    const outer = isSidebarMixedNav.value ? mixedWidth.value : 0;

    if (isSidebarMixedNav.value && isEmptyPanel.value) return `${outer}px`;

    const inner = collapsed.value ? (isSidebarMixedNav.value && !expandOnHover ? 0 : extraCollapsedWidth) : width;

    return `${outer + inner}px`;
  });

  return {
    mixedWidth,
    asideWidth,
    panelWidth,
    panelLeft,
    isHoverExpanded,
    isPanelHidden,
    isEmptyPanel,
  };
}
