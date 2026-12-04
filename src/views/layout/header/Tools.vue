<template>
  <Preferences v-if="header" />
  <ThemeToggle v-if="showThemeToggle" v-model="appearance.theme.mode" :is-dark="isDark" />
  <LanguagePopover v-if="showLanguageToggle" v-model="general.general.locale" />
  <FullScreen v-if="showFullscreenToggle" />
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';

import { usePreferencesStore } from '@/store';
import { usePreferencesPosition } from '@/views/preferences/composables';
import Preferences from '@/views/preferences/index.vue';
import { ThemeToggle, LanguagePopover, FullScreen } from '@/views/preferences/widgets';

interface Props {
  showThemeToggle?: boolean;
  showLanguageToggle?: boolean;
  showFullscreenToggle?: boolean;
}

const { showThemeToggle = false, showLanguageToggle = false, showFullscreenToggle = false } = defineProps<Props>();

const { appearance, isDark, general } = storeToRefs(usePreferencesStore());
const { header } = usePreferencesPosition();
</script>
