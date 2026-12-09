<template>
  <section class="bg-header border-border flex h-(--tabbar-height) items-center border-b transition-all duration-300">
    <Tabs :tabs="tabs" />

    <div class="flex h-full shrink-0 items-center pr-2.5">
      <MoreToggle v-if="showMore && activeTab" :tab="activeTab" />
      <MaximizeToggle v-if="showMaximize" :maximized="maximized" @toggle="toggleMaximized" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Tabs from './tabs/index.vue';
import { MaximizeToggle, MoreToggle } from './tools';

import { usePreferencesStore, useTabbarStore } from '@/store';

const route = useRoute();
const router = useRouter();

const tabbar = useTabbarStore();
const { tabs } = storeToRefs(tabbar);

const preferences = usePreferencesStore();
const { setMaximized } = preferences;
const { layout } = storeToRefs(preferences);

tabbar.initTabs(router, layout.value.tabbar.persist);

const activeTab = computed(() => tabbar.resolveTab(route));

const showMore = computed(() => layout.value.tabbar.showMore);
const showMaximize = computed(() => layout.value.tabbar.showMaximize);
const maximized = computed(() => layout.value.header.hidden);

const toggleMaximized = () => {
  setMaximized(!maximized.value);
};
</script>
