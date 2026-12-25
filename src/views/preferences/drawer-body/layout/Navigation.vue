<template>
  <ToggleItem v-model="styleType" :disabled="disabled" :items="styleTypeItems">
    {{ $t('preferences.layout.navigationMenu.styleType.title') }}
  </ToggleItem>
  <SwitchItem v-model="accordion" :disabled="disabled || accordionDisabled">
    {{ $t('preferences.layout.navigationMenu.accordion') }}
  </SwitchItem>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import SwitchItem from '../SwitchItem.vue';
import ToggleItem from '../ToggleItem.vue';

import type { NavigationStyleType } from '@/store';
import type { SelectOptions } from '@/views/preferences/types';

interface Props {
  disabled?: boolean;
  accordionDisabled?: boolean;
}

defineProps<Props>();

const styleType = defineModel<NavigationStyleType>('styleType');
const accordion = defineModel<boolean>('accordion');

const { t } = useI18n();

const styleTypeItems = computed<SelectOptions[]>(() => {
  return [
    { label: t('preferences.layout.navigationMenu.styleType.rounded'), value: 'rounded' },
    { label: t('preferences.layout.navigationMenu.styleType.plain'), value: 'plain' },
  ];
});
</script>
