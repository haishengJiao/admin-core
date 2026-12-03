<template>
  <aside class="relative h-full shrink-0">
    <div
      class="bg-sidebar border-border text-text-body absolute inset-y-0 left-0 z-30 flex flex-col border-r transition-[width,box-shadow] duration-300 ease-in-out"
      :class="{ dark: darkSidebar && isLight }"
      :style="{ width: panelWidth }"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
    >
      <MenuLogo :collapsed="menuCollapsed" />
      <div class="relative flex-1 overflow-hidden py-2">
        <div
          class="from-bg pointer-events-none absolute top-0 z-10 h-12 w-full bg-linear-to-b to-transparent opacity-0 transition-opacity duration-300 ease-in-out will-change-[opacity]"
          :class="{ 'border-border border-t opacity-100': !isAtTop }"
        ></div>
        <el-scrollbar ref="scrollbarRef" height="100%" @scroll="handleScroll">
          <div :class="{ 'px-2': !isPlainStyle }">
            <Menu :collapsed="menuCollapsed" />
          </div>
        </el-scrollbar>
        <div
          class="from-bg pointer-events-none absolute bottom-0 z-10 h-12 w-full bg-linear-to-t to-transparent opacity-0 transition-opacity duration-300 ease-in-out will-change-[opacity]"
          :class="{ 'border-border border-b opacity-100': !isAtTop && !isAtBottom }"
        ></div>
      </div>
      <div class="flex h-10.5 items-center overflow-hidden px-3">
        <SidebarCollapse v-if="showCollapsedButton" v-model="layout.sidebar.collapsed" />
        <SidebarPin
          v-if="showFixedButton && !menuCollapsed"
          class="ml-auto shrink-0"
          :model-value="!layout.sidebar.collapsed"
          @update:model-value="setSidebarPinned"
        />
      </div>

      <SidebarResizer v-if="sidebarDraggable && !collapsed" v-model="layout.sidebar.width" />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, ref, useTemplateRef } from 'vue';

import Menu from './menu/index.vue';
import MenuLogo from './menu-logo/index.vue';

import type { ScrollbarInstance } from 'element-plus';

import { usePreferencesStore } from '@/store';
import { SidebarCollapse, SidebarPin, SidebarResizer } from '@/views/preferences/widgets';

const preferences = usePreferencesStore();
const { setSidebarPinned } = preferences;
const { appearance, isLight, layout, isPlainStyle } = storeToRefs(preferences);

const darkSidebar = computed(() => appearance.value.theme.darkSidebar);
const sidebarDraggable = computed(() => layout.value.sidebar.draggable);
const collapsed = computed(() => layout.value.sidebar.collapsed);
const expandOnHover = computed(() => layout.value.sidebar.expandOnHover);
const showCollapsedButton = computed(() => layout.value.sidebar.collapsedButton);
const showFixedButton = computed(() => layout.value.sidebar.fixedButton);

const hovering = ref(false);
const isHoverExpanded = computed(() => collapsed.value && !expandOnHover.value && hovering.value);
const menuCollapsed = computed(() => collapsed.value && !isHoverExpanded.value);

const collapsedWidth = 'calc(var(--spacing) * 15)';
const panelWidth = computed(() => {
  if (isHoverExpanded.value || !collapsed.value) {
    return `${layout.value.sidebar.width}px`;
  }
  return collapsedWidth;
});

const handleMouseEnter = () => {
  hovering.value = true;
};

const handleMouseLeave = () => {
  hovering.value = false;
};

const scrollbar = useTemplateRef('scrollbarRef');
const isAtTop = ref(true);
const isAtBottom = ref(true);
const handleScroll: ScrollbarInstance['onScroll'] = scroll => {
  isAtTop.value = scroll.scrollTop <= 0;

  const wrapRef = scrollbar.value?.wrapRef;
  if (wrapRef) {
    const { scrollHeight, clientHeight } = wrapRef;
    isAtBottom.value = scroll.scrollTop + clientHeight >= scrollHeight - 1;
  }
};
</script>
