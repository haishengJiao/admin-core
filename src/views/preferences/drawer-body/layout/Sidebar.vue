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
import InputNumberItem from '../InputNumberItem.vue';
import SwitchItem from '../SwitchItem.vue';

import { SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH } from '@/constants';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();

const enable = defineModel<boolean>('enable');
const draggable = defineModel<boolean>('draggable');
const collapsed = defineModel<boolean>('collapsed');
const expandOnHover = defineModel<boolean>('expandOnHover');
const collapsedShowTitle = defineModel<boolean>('collapsedShowTitle');
const width = defineModel<number>('width');
</script>
