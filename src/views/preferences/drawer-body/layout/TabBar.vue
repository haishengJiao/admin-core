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
  <SwitchItem v-model="showMore" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.showMore') }}
  </SwitchItem>
  <SwitchItem v-model="showMaximize" :disabled="disabled || !enable">
    {{ $t('preferences.layout.tabbar.showMaximize') }}
  </SwitchItem>
</template>

<script lang="ts" setup>
import SwitchItem from '../SwitchItem.vue';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();

const enable = defineModel<boolean>('enable');
const persist = defineModel<boolean>('persist');
const visitHistory = defineModel<boolean>('visitHistory');
const showMore = defineModel<boolean>('showMore');
const showMaximize = defineModel<boolean>('showMaximize');
</script>
