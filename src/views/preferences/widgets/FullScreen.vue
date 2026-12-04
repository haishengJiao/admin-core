<template>
  <el-tooltip
    :content="isFullscreen ? $t('common.headerTooltip.exitFullscreen') : $t('common.headerTooltip.fullscreen')"
    effect="light"
    :offset="10"
  >
    <div
      class="text-text-body/80 hover:bg-fill hover:text-text-heading flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all duration-150 ease-in-out hover:animate-[shrink_0.3s_ease-in-out]"
      @click="toggle()"
    >
      <CoreSvg v-if="!isFullscreen" name="preferences-fullscreen" />
      <CoreSvg v-else name="preferences-fullscreen-exit" />
    </div>
  </el-tooltip>
</template>

<script setup lang="ts">
import { useFullscreen } from '@vueuse/core';

const { isFullscreen, toggle } = useFullscreen();
</script>
