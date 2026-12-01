<template>
  <SwitchItem v-model="enable" :disabled="disabled">{{ $t('preferences.layout.breadcrumb.enable') }}</SwitchItem>
  <SwitchItem v-model="hideOnlyOne" :disabled="disabled">
    {{ $t('preferences.layout.breadcrumb.hideOnlyOne') }}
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
</script>
