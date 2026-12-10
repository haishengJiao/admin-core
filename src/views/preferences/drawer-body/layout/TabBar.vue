<template>
  <SwitchItem v-model="enable" :disabled="disabled">{{ $t('preferences.layout.tabbar.enable') }}</SwitchItem>
  <SwitchItem v-model="persist" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.persist') }}
  </SwitchItem>
  <SwitchItem
    v-model="visitHistory"
    :disabled="disabled || !enable"
    :tip="$t('preferences.layout.tabbar.visitHistoryTip')"
  >
    {{ $t('preferences.layout.tabbar.visitHistory') }}
  </SwitchItem>
  <InputNumberItem
    v-model="maxCount"
    :disabled="disabled || !enable"
    :max="TABBAR_MAX_COUNT_MAX"
    :min="TABBAR_MAX_COUNT_MIN"
    :precision="0"
    :step="5"
    step-strictly
    :tip="$t('preferences.layout.tabbar.maxCountTip')"
  >
    {{ $t('preferences.layout.tabbar.maxCount') }}
  </InputNumberItem>
  <SwitchItem v-model="draggable" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.draggable') }}
  </SwitchItem>
  <SwitchItem v-model="wheelable" :disabled="disabled || !enable" :tip="$t('preferences.layout.tabbar.wheelableTip')">
    {{ $t('preferences.layout.tabbar.wheelable') }}
  </SwitchItem>
  <SwitchItem v-model="middleClickClose" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.middleClickClose') }}
  </SwitchItem>
  <SwitchItem v-model="showIcon" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.showIcon') }}
  </SwitchItem>
  <SwitchItem v-model="showMore" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.showMore') }}
  </SwitchItem>
  <SwitchItem v-model="showMaximize" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.showMaximize') }}
  </SwitchItem>
  <SelectItem v-model="styleType" :disabled="disabled || !enable" :items="styleTypeItems">
    {{ $t('preferences.layout.tabbar.styleType.title') }}
  </SelectItem>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { TABBAR_MAX_COUNT_MAX, TABBAR_MAX_COUNT_MIN } from '../../constants';
import InputNumberItem from '../InputNumberItem.vue';
import SelectItem from '../SelectItem.vue';
import SwitchItem from '../SwitchItem.vue';

import type { SelectOptions } from '../../types.ts';
import type { TabsStyleType } from '@/store';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();
const { t } = useI18n();

const enable = defineModel<boolean>('enable');
const persist = defineModel<boolean>('persist');
const visitHistory = defineModel<boolean>('visitHistory');
const maxCount = defineModel<number>('maxCount');
const draggable = defineModel<boolean>('draggable');
const wheelable = defineModel<boolean>('wheelable');
const middleClickClose = defineModel<boolean>('middleClickClose');
const showIcon = defineModel<boolean>('showIcon');
const showMore = defineModel<boolean>('showMore');
const showMaximize = defineModel<boolean>('showMaximize');
const styleType = defineModel<TabsStyleType>('styleType');

const styleTypeItems = computed<SelectOptions[]>(() => {
  return [
    { label: t('preferences.layout.tabbar.styleType.chrome'), value: 'chrome' },
    { label: t('preferences.layout.tabbar.styleType.plain'), value: 'plain' },
    { label: t('preferences.layout.tabbar.styleType.card'), value: 'card' },
    { label: t('preferences.layout.tabbar.styleType.brisk'), value: 'brisk' },
  ];
});
</script>
