<template>
  <div class="flex items-center">
    <SidebarToggle v-if="sidebarToggle" v-model="layout.sidebar.enable" class="mr-1" />
    <Breadcrumb v-if="breadcrumbEnable" />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import Breadcrumb from './Breadcrumb.vue';

import { usePreferencesStore } from '@/store';
import { SidebarToggle } from '@/views/preferences/widgets';

const { layout, isSidebarNav, isHeaderNav, isMixedNav } = storeToRefs(usePreferencesStore());

const sidebarToggle = computed(() => layout.value.widget.sidebarToggle && isSidebarNav.value);
const breadcrumbEnable = computed(() => layout.value.breadcrumb.enable && !isHeaderNav.value && !isMixedNav.value);
</script>
