<template>
  <el-breadcrumb v-if="visible" class="layout-breadcrumb ml-2" :separator-icon="separatorIcon">
    <el-breadcrumb-item
      v-for="(item, index) in breadcrumbs"
      :key="item.path"
      :to="isClickable(item, index) ? item.path : undefined"
    >
      <div class="flex items-center text-sm">
        <MenuIcon
          v-if="showIcon && item.meta.icon"
          class="mr-1 size-4 h-[1em] w-[1em] text-base"
          :icon="item.meta.icon"
        />
        <span>
          {{ $t(item.meta.title!) }}
        </span>
      </div>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed, h, markRaw } from 'vue';
import { useRoute } from 'vue-router';

import type { RouteRecordNormalized } from 'vue-router';

import CoreSvg from '@/components/CoreSvg/index.vue';
import { $t } from '@/locales';
import { usePreferencesStore } from '@/store';
import MenuIcon from '@/views/layout/aside/menu/MenuIcon.vue';

const route = useRoute();

const { layout } = storeToRefs(usePreferencesStore());

const separatorIcon = markRaw(() => h(CoreSvg, { name: 'layout-right-arrow' }));

const hideOnlyOne = computed(() => layout.value.breadcrumb.hideOnlyOne);
const showIcon = computed(() => layout.value.breadcrumb.showIcon);

const breadcrumbs = computed(() => {
  return route.matched.filter(record => record.meta.title && !record.meta.hideInBreadcrumb);
});

const visible = computed(() => !hideOnlyOne.value || breadcrumbs.value.length > 1);

const isClickable = (record: RouteRecordNormalized, index: number) => {
  const isLast = index === breadcrumbs.value.length - 1;
  return !isLast && Boolean(record.components || record.redirect);
};
</script>

<style>
@reference "tailwindcss";
@reference "@/style/tailwind/theme/index.css";

.layout-breadcrumb {
  --el-text-color-regular: var(--text-body);

  .el-breadcrumb__item {
    .el-breadcrumb__inner.is-link {
      @apply text-primary font-normal;

      &:hover {
        @apply text-(--el-color-primary-light-3);
      }
    }

    .el-breadcrumb__separator {
      @apply text-text-regular;
    }
  }
}
</style>
