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
    >
      <div ref="contentRef" class="flex h-full w-max flex-nowrap items-center gap-2 px-2 py-0.75">
        <TransitionGroup name="slide-left">
          <TabItem
            v-for="tab in tabs"
            :key="tab.key"
            :active="tab.key === activeKey"
            :closable="canClose(tab)"
            :tab="tab"
            @close="handleClose"
            @select="handleSelect"
            @toggle-affix="handleToggleAffix"
          />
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
import { computed, useTemplateRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import TabItem from './TabItem.vue';

import type { TabItem as TabItemType } from '@/store';

import { useTabbarStore } from '@/store';
import { useTabbarScroll } from '@/views/layout/composables';

const route = useRoute();
const router = useRouter();

const tabbar = useTabbarStore();
const { tabs } = storeToRefs(tabbar);

const scrollbarRef = useTemplateRef('scrollbarRef');
const contentRef = useTemplateRef('contentRef');

tabbar.initAffixTabs(router.getRoutes());

const activeKey = computed(() => tabbar.resolveKey(route));

const { canScroll, atStart, atEnd, maskClass, scrollPage, handleScroll } = useTabbarScroll({
  scrollbarRef,
  contentRef,
  activeKey,
});

const handleToggleAffix = (tab: TabItemType) => {
  tabbar.toggleAffix(tab.key);
};

const handleSelect = (tab: TabItemType) => {
  if (tab.key === activeKey.value) {
    return;
  }
  router.push(tab.fullPath);
};

const canClose = (tab: TabItemType) => {
  return !tab.affix && tabs.value.length > 1;
};

const handleClose = (tab: TabItemType) => {
  if (!canClose(tab)) {
    return;
  }

  const index = tabs.value.findIndex(item => item.key === tab.key);
  const isActive = tab.key === activeKey.value;

  tabbar.removeTab(tab.key);

  if (!isActive) {
    return;
  }

  const next = tabs.value[index] ?? tabs.value[index - 1];

  if (next) {
    router.push(next.fullPath);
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
</style>
