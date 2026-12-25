<template>
  <div
    class="bg-fill text-text-body/60 hover:text-text-body hover:bg-fill-dark cursor-pointer rounded-sm p-1 transition-colors duration-300 ease-in-out"
    @click="handleToggle"
  >
    <CoreSvg class="stroke-current" :name="modelValue ? 'preferences-pin' : 'preferences-unpin'" />
  </div>
</template>

<script lang="ts" setup>
const modelValue = defineModel<boolean>({ default: false });

const handleToggle = () => {
  modelValue.value = !modelValue.value;
};
</script>
