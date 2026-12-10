<template>
  <div
    class="group border-border hover:bg-fill text-text-heading flex h-full items-center overflow-hidden rounded-md border pr-1.5 pl-3.5 transition-all duration-300"
    :class="active ? 'text-primary! bg-primary/15!' : ''"
    :data-key="tab.key"
    @click="emit('select', tab)"
    @mousedown.middle="onMiddleDown"
  >
    <MenuIcon
      v-if="showIcon && tab.icon"
      class="mr-2 size-4 group-hover:animate-[shrink_0.3s_ease-in-out]"
      :icon="tab.icon"
    />
    <span class="text-sm">{{ translateTitle(tab.title) }}</span>
    <CoreSvg
      v-if="tab.affix"
      class="text-text-body hover:text-primary ml-2 stroke-current text-xs transition-colors"
      name="preferences-pin"
      @click.stop="emit('toggleAffix', tab)"
    />
    <CoreSvg
      v-else-if="closable"
      class="text-text-body hover:text-danger ml-2 text-xs transition-colors"
      name="preferences-cross-mark"
      @click.stop="emit('close', tab)"
    />
  </div>
</template>

<script setup lang="ts">
import type { TabItem } from '@/store';

import { translateTitle } from '@/locales';
import MenuIcon from '@/views/layout/aside/menu/MenuIcon.vue';

interface Props {
  tab: TabItem;
  active: boolean;
  closable: boolean;
  /** 是否显示标签图标 */
  showIcon: boolean;
}

defineOptions({
  name: 'TabItem',
});

const props = defineProps<Props>();

const emit = defineEmits<{
  select: [tab: TabItem];
  close: [tab: TabItem];
  middleClick: [tab: TabItem, event: MouseEvent];
  toggleAffix: [tab: TabItem];
}>();

const onMiddleDown = (event: MouseEvent) => {
  emit('middleClick', props.tab, event);
};
</script>
