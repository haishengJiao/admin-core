<template>
  <div
    class="group hover:bg-fill text-text-heading border-border flex h-full items-center pr-1.5 pl-3.5 transition-all duration-300 select-none"
    :class="[styleClass, activeClass]"
    :data-key="tab.key"
    @click="emit('select', tab)"
    @mousedown.middle="onMiddleDown"
  >
    <template v-if="active && styleType === 'chrome'">
      <span
        class="bg-primary/15 absolute -bottom-0.5 -left-2 h-2 w-2 mask-[radial-gradient(circle_at_top_left,transparent_0,transparent_8px,black_8px)]"
      ></span>
      <span
        class="bg-primary/15 absolute -right-2 -bottom-0.5 h-2 w-2 mask-[radial-gradient(circle_at_top_right,transparent_0,transparent_8px,black_8px)]"
      ></span>
    </template>
    <span
      v-if="styleType === 'chrome' && !first"
      class="tab-separator bg-border pointer-events-none absolute top-1/2 -left-px h-4 w-px -translate-y-1/2 transition-[opacity,background-color] duration-200"
    ></span>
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
import { computed } from 'vue';

import type { TabItem, TabsStyleType } from '@/store';

import { translateTitle } from '@/locales';
import MenuIcon from '@/views/layout/aside/menu/MenuIcon.vue';

interface Props {
  tab: TabItem;
  active: boolean;
  closable: boolean;
  showIcon: boolean;
  styleType: TabsStyleType;
  first?: boolean;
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

const styleClass = computed(() => {
  if (props.styleType === 'plain') {
    return 'overflow-hidden not-first:border-l last:border-r';
  }

  if (props.styleType === 'brisk') {
    return "relative overflow-hidden not-first:border-l last:border-r after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-primary after:opacity-0 after:content-[''] hover:after:opacity-100";
  }

  if (props.styleType === 'chrome') {
    return "relative rounded-md after:absolute after:inset-x-0 after:top-full after:h-0.5 after:bg-primary/15 after:opacity-0 after:transition-opacity after:duration-300 after:content-['']";
  }

  return 'overflow-hidden rounded-md border';
});

const activeClass = computed(() => {
  if (!props.active) {
    return '';
  }

  let style = 'text-primary! bg-primary/15!';

  if (props.styleType === 'brisk') {
    style += ' after:opacity-100!';
  }

  if (props.styleType === 'chrome') {
    style += ' rounded-b-none z-10 after:opacity-100!';
  }

  return `${style} tab-item-active`;
});

const onMiddleDown = (event: MouseEvent) => {
  emit('middleClick', props.tab, event);
};
</script>
