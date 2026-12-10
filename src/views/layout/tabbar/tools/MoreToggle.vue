<template>
  <ContextMenu :tab="tab" trigger="click">
    <div
      class="border-border text-text-regular hover:text-text-body hover:bg-fill flex h-full cursor-pointer items-center border-l px-2 text-lg font-semibold"
    >
      <CoreSvg name="tabbar-layout-grid" />
    </div>
  </ContextMenu>
</template>

<script lang="ts" setup>
import ContextMenu from '../tabs/ContextMenu.vue';

import type { TabItem } from '@/store';

interface Props {
  tab: TabItem;
}

defineProps<Props>();
</script>
