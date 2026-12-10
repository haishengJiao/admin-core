<template>
  <div
    v-click-outside="close"
    class="flex h-full"
    :data-affix="props.tab.affix ? 'true' : 'false'"
    :data-tab-key="props.tab.key"
  >
    <el-popover
      ref="popoverRef"
      :offset="4"
      popper-class="p-1! rounded-lg! w-auto! min-w-30! border! border-solid! border-border!"
      :show-arrow="false"
      :trigger="trigger"
    >
      <template #reference>
        <slot></slot>
      </template>

      <ul class="flex flex-col">
        <template v-for="item in menuItems" :key="item.key">
          <li v-if="item.divided" class="bg-border -mx-1 my-1 h-px shrink-0"></li>
          <li
            class="hover:bg-fill text-text-heading flex h-8 items-center gap-2 rounded-sm px-2 pr-6 text-sm whitespace-nowrap outline-hidden select-none"
            :class="item.disabled ? 'pointer-events-none opacity-50' : 'cursor-pointer'"
            @click="handleSelect(item)"
          >
            <CoreSvg class="mr-2 size-4 stroke-current text-base" :name="item.icon" />
            <span>{{ item.label }}</span>
          </li>
        </template>
      </ul>
    </el-popover>
  </div>
</template>

<script lang="ts" setup>
import { ClickOutside as vClickOutside } from 'element-plus';
import { toRef, useTemplateRef } from 'vue';

import type { TabItem } from '@/store';
import type { ContextMenuItem } from '@/views/layout/composables';

import { useTabbarContextMenu } from '@/views/layout/composables';

interface Props {
  tab: TabItem;
  trigger?: 'click' | 'contextmenu';
}

defineOptions({
  name: 'TabContextMenu',
});

const props = withDefaults(defineProps<Props>(), {
  trigger: 'contextmenu',
});

const { menuItems } = useTabbarContextMenu(toRef(props, 'tab'));

const popover = useTemplateRef('popoverRef');

function close() {
  popover.value?.hide();
}

function handleSelect(item: ContextMenuItem) {
  if (item.disabled) {
    return;
  }

  item.run();
  close();
}
</script>
