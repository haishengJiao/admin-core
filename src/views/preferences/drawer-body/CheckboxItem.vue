<template>
  <div
    class="hover:bg-fill my-1 flex items-center justify-between px-2 py-1"
    :class="[disabled && 'pointer-events-none opacity-50']"
  >
    <div class="flex items-center">
      <span class="text-sm">
        <slot></slot>
      </span>
      <el-tooltip v-if="tip" effect="light" :offset="10">
        <template #content>
          <span class="whitespace-pre-line">{{ tip }}</span>
        </template>
        <CoreSvg class="ml-1 size-3! cursor-help" name="preferences-question" />
      </el-tooltip>
    </div>
    <div class="flex h-8 items-center">
      <el-checkbox-group v-model="checkbox" :disabled="disabled">
        <el-checkbox-button
          v-for="item in items"
          :key="item.value"
          class="[&_.el-checkbox-button\_\_inner]:p-2!"
          :disabled="item.disabled"
          :value="item.value"
        >
          <div class="flex items-center gap-1 text-xs">
            <CoreSvg :name="isChecked(item.value) ? 'preferences-circle-check' : 'preferences-circle'" />
            <span>{{ item.label }}</span>
          </div>
        </el-checkbox-button>
      </el-checkbox-group>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { CheckboxItemProps } from '@/views/preferences/types';

const { tip = '', disabled = false, items = [] } = defineProps<CheckboxItemProps>();

const checkbox = defineModel<string[]>({ default: () => [] });

const isChecked = (value: string) => checkbox.value.includes(value);
</script>
