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
</template>

<script lang="ts" setup>
import SwitchItem from '../SwitchItem.vue';

interface Props {
  disabled?: boolean;
}

defineProps<Props>();

const enable = defineModel<boolean>('enable');
const hideOnlyOne = defineModel<boolean>('hideOnlyOne');
const showIcon = defineModel<boolean>('showIcon');
const showHome = defineModel<boolean>('showHome');
</script>
