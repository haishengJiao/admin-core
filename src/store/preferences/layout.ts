import { computed, reactive, watch } from 'vue';

import type { LayoutState } from './types';

export function createLayoutState() {
  const layout = reactive<LayoutState>({
    layout: 'sidebar-nav',
    content: 'wide',
    sidebar: {
      enable: true,
      draggable: true,
      collapsed: false,
      expandOnHover: true,
      collapsedShowTitle: false,
      collapsedButton: true,
      fixedButton: true,
      width: 226,
      mixedWidth: 80,
      extraCollapsedWidth: 60,
      hidden: false,
    },
    header: {
      enable: true,
      mode: 'fixed',
      hidden: false,
    },
    navigation: {
      accordion: true,
      styleType: 'rounded',
    },
    breadcrumb: {
      enable: true,
      hideOnlyOne: false,
      showIcon: true,
      showHome: false,
      styleType: 'normal',
    },
    tabbar: {
      enable: true,
      persist: true,
      visitHistory: true,
      maxCount: 0,
      draggable: true,
      wheelable: true,
      middleClickClose: false,
      showIcon: true,
      showMore: true,
      showMaximize: true,
      styleType: 'chrome',
    },
    widget: {
      themeToggle: true,
      languageToggle: true,
      sidebarToggle: true,
      fullscreenToggle: true,
      showBackTop: true,
      preferencesButtonPosition: 'auto',
    },
    footer: {
      enable: false,
      fixed: false,
    },
    copyright: {
      enable: true,
      companyName: import.meta.env.VITE_APP_TITLE || '',
      companySiteLink: 'https://www.baidu.com',
      date: '2026',
      icp: '',
      icpLink: '',
    },
  });

  watch(
    () => layout.layout,
    newVal => {
      if (newVal === 'full-content') {
        layout.widget.preferencesButtonPosition = 'auto';
      }
    },
    { immediate: true },
  );

  watch(
    () => layout.header.enable,
    newVal => {
      if (!newVal) {
        const { preferencesButtonPosition } = layout.widget;
        if (preferencesButtonPosition === 'header' || preferencesButtonPosition === 'user-dropdown')
          layout.widget.preferencesButtonPosition = 'auto';
      }
    },
    { immediate: true },
  );

  return layout;
}

export function createLayoutComputed(layout: LayoutState) {
  const isFullContent = computed(() => {
    return layout.layout === 'full-content';
  });

  const isSidebarNav = computed(() => {
    return layout.layout === 'sidebar-nav';
  });

  const isSidebarMixedNav = computed(() => {
    return layout.layout === 'sidebar-mixed-nav';
  });

  const isHeaderNav = computed(() => {
    return layout.layout === 'header-nav';
  });

  const isHeaderSidebarNav = computed(() => {
    return layout.layout === 'header-sidebar-nav';
  });

  const isMixedNav = computed(() => {
    return layout.layout === 'mixed-nav';
  });

  const isCompact = computed(() => {
    return layout.content === 'compact';
  });

  const isHeaderFixed = computed(() => {
    return layout.header.mode === 'fixed';
  });

  const isHeaderAuto = computed(() => {
    return layout.header.mode === 'auto';
  });

  const isHeaderScroll = computed(() => {
    return layout.header.mode === 'scroll';
  });

  const isPlainStyle = computed(() => {
    return layout.navigation.styleType === 'plain';
  });

  const isBackgroundStyle = computed(() => {
    return layout.breadcrumb.styleType === 'background';
  });

  return {
    isFullContent,
    isSidebarNav,
    isSidebarMixedNav,
    isHeaderNav,
    isHeaderSidebarNav,
    isMixedNav,
    isCompact,
    isHeaderFixed,
    isHeaderAuto,
    isHeaderScroll,
    isPlainStyle,
    isBackgroundStyle,
  };
}
