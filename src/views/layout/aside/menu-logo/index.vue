<template>
  <div class="flex h-12.25 px-3 text-lg">
    <div class="flex cursor-pointer items-center gap-2 overflow-hidden" @click="handleGoHome">
      <div v-if="showLogo" class="shrink-0">
        <img class="w-8" src="@/assets/images/layout/logo.png" />
      </div>
      <h1 v-if="showTitle" class="text-text-body truncate font-semibold" :title="appName">{{ appName }}</h1>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

import { usePreferencesStore } from '@/store';

interface Props {
  variant?: 'logo' | 'text';
}

defineOptions({ name: 'MenuLogo' });

const props = defineProps<Props>();

const router = useRouter();
const preferences = usePreferencesStore();

const appName = computed(() => preferences.app.name);

const showLogo = computed(() => props.variant !== 'text');
const showTitle = computed(() => props.variant !== 'logo');

const handleGoHome = () => {
  router.push('/');
};
</script>
