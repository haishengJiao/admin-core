<template>
  <div class="flex h-10.5 items-center overflow-hidden px-3">
    <SidebarCollapse v-if="showCollapsedButton" v-model="collapsed" />
    <SidebarPin
      v-if="showFixedButton && !menuCollapsed"
      class="ml-auto shrink-0"
      :model-value="!collapsed"
      @update:model-value="emit('pin', $event)"
    />
  </div>
</template>

<script lang="ts" setup>
import { SidebarCollapse, SidebarPin } from '@/views/preferences/widgets';

defineOptions({ name: 'SidebarTools' });

defineProps<Props>();

const emit = defineEmits<{
  pin: [pinned: boolean];
}>();

interface Props {
  menuCollapsed: boolean;
  showCollapsedButton: boolean;
  showFixedButton: boolean;
}

const collapsed = defineModel<boolean>('collapsed', { required: true });
</script>
