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
    <div class="flex h-8">
      <el-radio-group v-model="radio" class="gap-2" :disabled="disabled" size="small">
        <el-radio-button
          v-for="item in items"
          :key="item.value"
          :disabled="item.disabled"
          :label="item.label"
          :value="item.value"
        />
      </el-radio-group>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ToggleItemProps } from '@/views/preferences/types';

const { tip = '', disabled = false, items = [] } = defineProps<ToggleItemProps>();

const radio = defineModel<string>();
</script>
