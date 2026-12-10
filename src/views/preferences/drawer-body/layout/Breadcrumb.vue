<template>
  <SwitchItem v-model="enable" :disabled="disabled">{{ $t('preferences.layout.breadcrumb.enable') }}</SwitchItem>
  <SwitchItem v-model="hideOnlyOne" :disabled="disabled || !enable">
    {{ $t('preferences.layout.breadcrumb.hideOnlyOne') }}
  </SwitchItem>
  <SwitchItem v-model="showIcon" :disabled="disabled || !enable">
    {{ $t('preferences.layout.breadcrumb.showIcon') }}
  </SwitchItem>
  <SwitchItem v-model="showHome" :disabled="disabled || !enable || !showIcon">
    {{ $t('preferences.layout.breadcrumb.showHome') }}
  </SwitchItem>
  <ToggleItem v-model="styleType" :disabled="disabled || !enable" :items="styleTypeItems">
    {{ $t('preferences.layout.breadcrumb.styleType.title') }}
  </ToggleItem>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import SwitchItem from '../SwitchItem.vue';
import ToggleItem from '../ToggleItem.vue';

import type { BreadcrumbStyleType } from '@/store';
import type { SelectOptions } from '@/views/preferences/types';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();
const { t } = useI18n();

const enable = defineModel<boolean>('enable');
const hideOnlyOne = defineModel<boolean>('hideOnlyOne');
const showIcon = defineModel<boolean>('showIcon');
const showHome = defineModel<boolean>('showHome');
const styleType = defineModel<BreadcrumbStyleType>('styleType');

const styleTypeItems = computed<SelectOptions[]>(() => {
  return [
    { label: t('preferences.layout.breadcrumb.styleType.normal'), value: 'normal' },
    { label: t('preferences.layout.breadcrumb.styleType.background'), value: 'background' },
  ];
});
</script>
