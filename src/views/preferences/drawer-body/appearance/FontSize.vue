<template>
  <div class="flex flex-col gap-2">
    <el-input-number
      class="w-[80%]!"
      :max="FONT_SIZE_MAX"
      :min="FONT_SIZE_MIN"
      :model-value="modelValue"
      @change="handleChange"
    >
      <template #suffix>
        <span class="text-text-regular text-xs">px</span>
      </template>
    </el-input-number>
    <div class="text-text-regular flex items-center text-xs">
      <span>{{ $t('preferences.appearance.fontSizeTip') }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { FONT_SIZE_MAX, FONT_SIZE_MIN } from '../../constants';

const emits = defineEmits(['update:modelValue']);
const modelValue = defineModel<number>({
  default: 16,
});

const handleChange = (currentValue: number | undefined, oldValue: number | undefined) => {
  if (!currentValue) {
    modelValue.value = oldValue || 16;
  }
  emits('update:modelValue', currentValue || oldValue || 16);
};
</script>
