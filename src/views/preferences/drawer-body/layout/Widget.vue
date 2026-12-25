<template>
  <SwitchItem v-model="themeToggle" :disabled="isFullContent">
    {{ $t('preferences.layout.widget.themeToggle') }}
  </SwitchItem>
  <SwitchItem v-model="languageToggle" :disabled="isFullContent">
    {{ $t('preferences.layout.widget.languageToggle') }}
  </SwitchItem>
  <SwitchItem v-model="sidebarToggle" :disabled="isFullContent || !isSidebarNav">
    {{ $t('preferences.layout.widget.sidebarToggle') }}
  </SwitchItem>
  <SwitchItem v-model="fullscreenToggle" :disabled="isFullContent">
    {{ $t('preferences.layout.widget.fullscreenToggle') }}
  </SwitchItem>
  <SelectItem v-model="preferencesButtonPosition" :items="positionItems">
    {{ $t('preferences.layout.widget.position.title') }}
  </SelectItem>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import SelectItem from '../SelectItem.vue';
import SwitchItem from '../SwitchItem.vue';

import type { PreferencesButtonPositionType } from '@/store';
import type { SelectOptions } from '@/views/preferences/types';

interface Props {
  isFullContent: boolean;
  isSidebarNav: boolean;
  showHeader: boolean;
}

const props = defineProps<Props>();
const { t } = useI18n();

const themeToggle = defineModel<boolean>('themeToggle');
const languageToggle = defineModel<boolean>('languageToggle');
const sidebarToggle = defineModel<boolean>('sidebarToggle');
const fullscreenToggle = defineModel<boolean>('fullscreenToggle');
const preferencesButtonPosition = defineModel<PreferencesButtonPositionType>('preferencesButtonPosition');

const positionItems = computed<SelectOptions[]>(() => {
  const { showHeader, isFullContent } = props;
  const disabled = isFullContent || !showHeader;

  return [
    { label: t('preferences.layout.widget.position.auto'), value: 'auto' },
    { label: t('preferences.layout.widget.position.header'), value: 'header', disabled },
    { label: t('preferences.layout.widget.position.fixed'), value: 'fixed' },
    { label: t('preferences.layout.widget.position.userDropdown'), value: 'user-dropdown', disabled },
  ];
});
</script>
