<template>
  <div
    class="border-border text-text-regular hover:text-text-body hover:bg-fill flex h-full cursor-pointer items-center border-l px-2 text-lg font-semibold"
    @click="emit('toggle')"
  >
    <CoreSvg :name="maximized ? 'tabbar-minimize' : 'tabbar-fullscreen'" />
  </div>
</template>

<script lang="ts" setup>
interface Props {
  maximized: boolean;
}

defineProps<Props>();

const emit = defineEmits<{
  toggle: [];
}>();
</script>
