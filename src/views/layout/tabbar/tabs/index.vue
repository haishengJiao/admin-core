<template>
  <div class="flex h-full flex-1 items-center overflow-hidden">
    <div
      v-if="canScroll"
      class="border-border text-text-regular flex h-full items-center border-r px-2.5 text-sm font-semibold transition-opacity duration-200"
      :class="atStart ? 'pointer-events-none opacity-30' : 'hover:text-text-body hover:bg-fill cursor-pointer'"
      @click="scrollPage(-1)"
    >
      <CoreSvg name="preferences-sidebar-fold" />
    </div>

    <el-scrollbar
      ref="scrollbarRef"
      class="h-full min-w-0 flex-1 [&_.el-scrollbar\_\_bar.is-horizontal]:hidden!"
      :class="maskClass"
      view-class="h-full"
      @scroll="handleScroll"
      @wheel="onWheel"
    >
      <div ref="contentRef" class="flex h-full w-max flex-nowrap items-center" :class="contentClass">
        <TransitionGroup :name="isSorting ? 'no-transition' : 'slide-left'">
          <ContextMenu v-for="(tab, index) in tabs" :key="tab.key" :tab="tab">
            <TabItem
              :active="tab.key === activeKey"
              :closable="can.close(tab)"
              :first="index === 0"
              :show-icon="showIcon"
              :style-type="styleType"
              :tab="tab"
              @close="close"
              @middle-click="closeByMiddleClick"
              @select="select"
              @toggle-affix="toggleAffix"
            />
          </ContextMenu>
        </TransitionGroup>
      </div>
    </el-scrollbar>

    <div
      v-if="canScroll"
      class="border-border text-text-regular flex h-full items-center border-l px-2.5 text-sm font-semibold transition-opacity duration-200"
      :class="atEnd ? 'pointer-events-none opacity-30' : 'hover:text-text-body hover:bg-fill cursor-pointer'"
      @click="scrollPage(1)"
    >
      <CoreSvg name="preferences-sidebar-unfold" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, useTemplateRef, watch } from 'vue';

import ContextMenu from './ContextMenu.vue';
import TabItem from './TabItem.vue';

import type { TabItem as TabItemType } from '@/store';

import { usePreferencesStore } from '@/store';
import { useTabbarActions, useTabbarScroll, useTabbarSort } from '@/views/layout/composables';

interface Props {
  tabs: TabItemType[];
}

defineProps<Props>();

const scrollbarRef = useTemplateRef('scrollbarRef');
const contentRef = useTemplateRef('contentRef');

const { activeKey, can, select, close, closeByMiddleClick, toggleAffix } = useTabbarActions();

const { layout } = storeToRefs(usePreferencesStore());

const showIcon = computed(() => layout.value.tabbar.showIcon);
const styleType = computed(() => layout.value.tabbar.styleType);

const contentClass = computed(() => {
  const cursor = isSorting.value ? 'cursor-grabbing' : 'cursor-pointer';

  if (styleType.value === 'plain' || styleType.value === 'brisk') {
    return cursor;
  }

  if (styleType.value === 'chrome') {
    return `${cursor} gap-0.5 pt-0.75 pb-0.5 px-2`;
  }

  return `${cursor} gap-2 px-2 py-0.75`;
});

const wheelable = computed(() => layout.value.tabbar.wheelable);

const { canScroll, atStart, atEnd, maskClass, scrollPage, handleScroll, handleWheel, refreshLayout } = useTabbarScroll({
  scrollbarRef,
  contentRef,
  activeKey,
});

const { isSorting } = useTabbarSort({ contentRef });

watch([styleType, showIcon], () => refreshLayout());

const onWheel = (event: WheelEvent) => {
  if (wheelable.value) {
    handleWheel(event);
    event.stopPropagation();
    event.preventDefault();
  }
};
</script>

<style scoped>
.is-mask-left {
  mask-image: linear-gradient(90deg, transparent, #000 16px);
}

.is-mask-right {
  mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 16px), transparent);
}

.is-mask-both {
  mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent 100%);
}

:deep(.tab-item-active .tab-separator),
:deep([data-tab-key]:has(.tab-item-active) + [data-tab-key] .tab-separator) {
  opacity: 0;
}

:deep(.group:hover .tab-separator),
:deep([data-tab-key]:hover + [data-tab-key] .tab-separator) {
  opacity: 0;
}
</style>
