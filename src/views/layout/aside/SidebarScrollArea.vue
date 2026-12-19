<template>
  <div class="relative flex-1 overflow-hidden">
    <div
      class="from-bg pointer-events-none absolute top-0 z-10 h-12 w-full bg-linear-to-b to-transparent opacity-0 transition-opacity duration-300 ease-in-out will-change-[opacity]"
      :class="{ 'border-border border-t opacity-100': !isAtTop }"
    ></div>
    <el-scrollbar ref="scrollbarRef" height="100%" @scroll="handleScroll">
      <div :class="bodyClass">
        <slot></slot>
      </div>
    </el-scrollbar>
    <div
      class="from-bg pointer-events-none absolute bottom-0 z-10 h-12 w-full bg-linear-to-t to-transparent opacity-0 transition-opacity duration-300 ease-in-out will-change-[opacity]"
      :class="{ 'border-border border-b opacity-100': !isAtTop && !isAtBottom }"
    ></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue';

import type { ScrollbarInstance } from 'element-plus';

defineOptions({ name: 'SidebarScrollArea' });

withDefaults(defineProps<Props>(), {
  bodyClass: '',
});

interface Props {
  bodyClass?: Record<string, boolean> | string;
}

const scrollbarRef = useTemplateRef('scrollbarRef');
const isAtTop = ref(true);
const isAtBottom = ref(true);

const handleScroll: ScrollbarInstance['onScroll'] = scroll => {
  isAtTop.value = scroll.scrollTop <= 0;

  const wrapRef = scrollbarRef.value?.wrapRef;
  if (wrapRef) {
    const { scrollHeight, clientHeight } = wrapRef;
    isAtBottom.value = scroll.scrollTop + clientHeight >= scrollHeight - 1;
  }
};
</script>
