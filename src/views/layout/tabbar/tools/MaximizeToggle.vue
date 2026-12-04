<template>
  <div
    v-if="showMaximize"
    class="border-border text-text-regular hover:text-text-body hover:bg-fill flex h-full cursor-pointer items-center border-l px-2 text-lg font-semibold"
    @click="toggleMaximized"
  >
    <CoreSvg :name="maximized ? 'tabbar-minimize' : 'tabbar-fullscreen'" />
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { usePreferencesStore } from '@/store';

const preferences = usePreferencesStore();
const { setMaximized } = preferences;
const { layout } = storeToRefs(preferences);

const showMaximize = computed(() => layout.value.tabbar.showMaximize);
const maximized = computed(() => layout.value.header.hidden);

const toggleMaximized = () => {
  setMaximized(!maximized.value);
};
</script>
