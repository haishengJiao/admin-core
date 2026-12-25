<template>
  <aside
    class="text-text-body relative h-full shrink-0 transition-[width] duration-300 ease-in-out"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div
      v-if="isSidebarMixedNav"
      class="bg-bg-inset border-border h-full shrink-0 border-r transition-colors duration-300 ease-in-out"
      :class="{ dark: isDarkSidebar }"
      :style="{ width: `${mixedWidth}px` }"
    >
      <div class="flex h-full flex-col">
        <MenuLogo class="justify-center" variant="logo" />
        <SidebarScrollArea :body-class="{ 'px-2': !isPlainStyle }" class="py-2">
          <MixedNav
            :active-root-path="mixedRootPath"
            :is-plain-style="isPlainStyle"
            :menus="menus"
            @select="handleMixedSelect"
          />
        </SidebarScrollArea>
        <div class="h-10.5"></div>
      </div>
    </div>

    <div
      class="bg-sidebar absolute inset-y-0 z-30 flex flex-col transition-[width,left,box-shadow,background-color,border-color,color] duration-300 ease-in-out"
      :class="panelClass"
      :style="panelStyle"
    >
      <MenuLogo v-if="!isHeaderSidebarNav" :variant="logoVariant" />
      <SidebarScrollArea :body-class="{ 'px-2': !isPlainStyle }" class="py-2">
        <Menu :active-path="activePath" :collapsed="menuCollapsed" :menus="panelMenus" />
      </SidebarScrollArea>
      <SidebarTools
        v-model:collapsed="layout.sidebar.collapsed"
        :menu-collapsed="menuCollapsed"
        :show-collapsed-button="showCollapsedButton"
        :show-fixed-button="showFixedButton"
        @pin="setSidebarPinned"
      />
      <SidebarResizer v-if="sidebarDraggable && !collapsed && !isEmptyPanel" v-model="layout.sidebar.width" />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

import Menu from './menu/index.vue';
import MenuLogo from './menu-logo/index.vue';
import MixedNav from './mixed-nav/index.vue';
import SidebarScrollArea from './SidebarScrollArea.vue';
import SidebarTools from './SidebarTools.vue';

import { usePreferencesStore } from '@/store';
import { setMixedRootPath, useMenu } from '@/views/layout/composables';
import { SidebarResizer } from '@/views/preferences/widgets';

const preferences = usePreferencesStore();
const { setSidebarPinned } = preferences;
const { appearance, isLight, isHeaderSidebarNav, isSidebarMixedNav, layout, isPlainStyle } = storeToRefs(preferences);
const { menus, activePath, activeSubMenus, mixedRootPath } = useMenu();

const darkSidebar = computed(() => appearance.value.theme.darkSidebar);
const darkSidebarSub = computed(() => appearance.value.theme.darkSidebarSub);
const sidebarDraggable = computed(() => layout.value.sidebar.draggable);
const collapsed = computed(() => layout.value.sidebar.collapsed);
const expandOnHover = computed(() => layout.value.sidebar.expandOnHover);
const mixedWidth = computed(() => layout.value.sidebar.mixedWidth);
const isDarkSidebar = computed(() => darkSidebar.value && isLight.value);
const isDarkSidebarSub = computed(() => darkSidebarSub.value && isLight.value);

const hovering = ref(false);
const isHoverExpanded = computed(() => collapsed.value && !expandOnHover.value && hovering.value);

const menuCollapsed = computed(() => {
  if (isSidebarMixedNav.value) return collapsed.value && expandOnHover.value;

  return collapsed.value && !isHoverExpanded.value;
});

const logoVariant = computed(() => {
  if (isSidebarMixedNav.value) return 'text';
  return menuCollapsed.value ? 'logo' : undefined;
});

const showCollapsedButton = computed(() => layout.value.sidebar.collapsedButton);
const showFixedButton = computed(() => layout.value.sidebar.fixedButton);

const panelMenus = computed(() => {
  if (!isSidebarMixedNav.value) return menus.value;

  return activeSubMenus.value;
});

const isEmptyPanel = computed(() => isSidebarMixedNav.value && panelMenus.value.length === 0);

const panelWidth = computed(() => {
  const { width, extraCollapsedWidth } = layout.value.sidebar;

  if (isPanelHidden.value) return '0px';

  if (isSidebarMixedNav.value) {
    if (!collapsed.value || isHoverExpanded.value) return `${width}px`;
    return `${extraCollapsedWidth}px`;
  }

  if (isHoverExpanded.value || !collapsed.value) {
    return `${width}px`;
  }
  return `${extraCollapsedWidth}px`;
});

const isPanelHidden = computed(
  () =>
    isEmptyPanel.value ||
    (isSidebarMixedNav.value && collapsed.value && !isHoverExpanded.value && !expandOnHover.value),
);

const isPanelDark = computed(() => (isSidebarMixedNav.value ? isDarkSidebarSub.value : isDarkSidebar.value));

const panelClass = computed(() => ({
  dark: isPanelDark.value,
  'border-border border-r': !isPanelHidden.value,
  'overflow-hidden': collapsed.value || isEmptyPanel.value,
}));

const panelStyle = computed(() => ({
  left: isSidebarMixedNav.value ? `${mixedWidth.value}px` : '0px',
  width: panelWidth.value,
}));

const handleMixedSelect = (path: string) => {
  setMixedRootPath(path);
};

const handleMouseEnter = () => {
  if (hovering.value) return;

  hovering.value = true;
};

const handleMouseLeave = () => {
  if (!hovering.value) return;

  hovering.value = false;
};
</script>
