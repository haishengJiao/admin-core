<template>
  <section class="bg-header border-border flex h-(--tabbar-height) items-center border-b transition-all duration-300">
    <Tabs />
    <TabbarTools />
  </section>
</template>

<script lang="ts" setup>
import Tabs from './tabs/index.vue';
import TabbarTools from './tools/index.vue';
</script>
