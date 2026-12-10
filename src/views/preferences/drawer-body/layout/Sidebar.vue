<template>
  <SwitchItem v-model="enable" :disabled="disabled">{{ $t('preferences.layout.sidebar.enable') }}</SwitchItem>
  <SwitchItem v-model="draggable" :disabled="!enable || disabled">
    {{ $t('preferences.layout.sidebar.draggable') }}
  </SwitchItem>
  <SwitchItem v-model="collapsed" :disabled="!enable || disabled">
    {{ $t('preferences.layout.sidebar.collapsed') }}
  </SwitchItem>
  <SwitchItem
    v-model="expandOnHover"
    :disabled="!enable || disabled || !collapsed"
    :tip="$t('preferences.layout.sidebar.expandOnHoverTip')"
  >
    {{ $t('preferences.layout.sidebar.expandOnHover') }}
  </SwitchItem>
  <SwitchItem v-model="collapsedShowTitle" :disabled="!enable || disabled || !collapsed">
    {{ $t('preferences.layout.sidebar.collapsedShowTitle') }}
  </SwitchItem>
  <CheckboxItem
    :disabled="!enable || disabled"
    :items="showButtonItems"
    :model-value="showButtons"
    @update:model-value="handleShowButtonsChange"
  >
    {{ $t('preferences.layout.sidebar.showButton') }}
  </CheckboxItem>
  <InputNumberItem
    v-model="width"
    :disabled="!enable || disabled"
    :max="SIDEBAR_MAX_WIDTH"
    :min="SIDEBAR_MIN_WIDTH"
    :precision="0"
  >
    {{ $t('preferences.layout.sidebar.width') }}
  </InputNumberItem>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH } from '../../constants';
import CheckboxItem from '../CheckboxItem.vue';
import InputNumberItem from '../InputNumberItem.vue';
import SwitchItem from '../SwitchItem.vue';

import type { SelectOptions } from '@/views/preferences/types';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();

const enable = defineModel<boolean>('enable');
const draggable = defineModel<boolean>('draggable');
const collapsed = defineModel<boolean>('collapsed');
const expandOnHover = defineModel<boolean>('expandOnHover');
const collapsedShowTitle = defineModel<boolean>('collapsedShowTitle');
const collapsedButton = defineModel<boolean>('collapsedButton');
const fixedButton = defineModel<boolean>('fixedButton');
const width = defineModel<number>('width');

const { t } = useI18n();

const showButtonItems = computed<SelectOptions[]>(() => {
  return [
    { label: t('preferences.layout.sidebar.collapsedButton'), value: 'collapsed' },
    { label: t('preferences.layout.sidebar.fixedButton'), value: 'fixed' },
  ];
});

const showButtons = computed(() => {
  const values: string[] = [];

  if (collapsedButton.value) {
    values.push('collapsed');
  }
  if (fixedButton.value) {
    values.push('fixed');
  }

  return values;
});

const handleShowButtonsChange = (value: string[]) => {
  collapsedButton.value = value.includes('collapsed');
  fixedButton.value = value.includes('fixed');
};
</script>
