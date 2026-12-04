<template>
  <section class="bg-header border-border flex h-(--tabbar-height) items-center border-b transition-all duration-300">
    <div class="flex flex-1 items-center overflow-hidden"></div>

    <TabbarTools />
  </section>
</template>

<script lang="ts" setup>
import TabbarTools from './tools/index.vue';
</script>
