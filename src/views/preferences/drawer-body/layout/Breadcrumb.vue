<template>
  <SwitchItem v-model="enable" :disabled="disabled">{{ $t('preferences.layout.breadcrumb.enable') }}</SwitchItem>
  <SwitchItem v-model="hideOnlyOne" :disabled="!enable || disabled">
    {{ $t('preferences.layout.breadcrumb.hideOnlyOne') }}
  </SwitchItem>
  <SwitchItem v-model="showIcon" :disabled="!enable || disabled">
    {{ $t('preferences.layout.breadcrumb.showIcon') }}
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
</script>
