<template>
  <div class="ml-2 flex items-center">
    <el-breadcrumb
      v-if="visible"
      class="layout-breadcrumb"
      :class="{ 'breadcrumb-background': isBackgroundStyle }"
      :separator-icon="separatorIcon"
    >
      <TransitionGroup name="breadcrumb-transition">
        <el-breadcrumb-item
          v-if="showHomeItem"
          key="home"
          class="crumb-first [&_.el-breadcrumb\_\_separator]:hidden!"
          :class="{ 'crumb-last': breadcrumbs.length === 0 }"
          :to="{ path: '/' }"
        >
          <CoreSvg class="text-xl" :class="{ 'mr-2.5': !isBackgroundStyle }" name="layout-home" />
        </el-breadcrumb-item>
        <el-breadcrumb-item
          v-for="(item, index) in breadcrumbs"
          :key="`${showHomeItem}-${item.path}`"
          :class="{
            'crumb-first': !showHomeItem && index === 0,
            'crumb-last': index === breadcrumbs.length - 1,
          }"
          :to="isClickable(item, index) ? item.path : undefined"
        >
          <div class="flex items-center text-sm">
            <MenuIcon
              v-if="showIcon && item.meta.icon"
              class="mr-1 size-4 h-[1em] w-[1em] text-base"
              :icon="item.meta.icon"
            />
            <span class="leading-(--text-sm--line-height)">
              {{ translateTitle(item.meta.title) }}
            </span>
          </div>
        </el-breadcrumb-item>
      </TransitionGroup>
    </el-breadcrumb>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { computed, h, markRaw } from 'vue';
import { useRoute } from 'vue-router';

import type { RouteRecordNormalized } from 'vue-router';

import CoreSvg from '@/components/CoreSvg/index.vue';
import { translateTitle } from '@/locales';
import { usePreferencesStore } from '@/store';
import MenuIcon from '@/views/layout/aside/menu/MenuIcon.vue';

const route = useRoute();

const { layout, isBackgroundStyle } = storeToRefs(usePreferencesStore());

const separatorIcon = markRaw(() => h(CoreSvg, { name: 'layout-right-arrow' }));

const hideOnlyOne = computed(() => layout.value.breadcrumb.hideOnlyOne);
const showIcon = computed(() => layout.value.breadcrumb.showIcon);
const showHome = computed(() => layout.value.breadcrumb.showHome);
const showHomeItem = computed(() => showHome.value && showIcon.value);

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

    &.crumb-last .el-breadcrumb__separator {
      @apply hidden;
    }
  }
}

.layout-breadcrumb.breadcrumb-background {
  --crumb-height: calc(var(--spacing) * 7);
  --crumb-arrow: calc(var(--crumb-height) / 2);
  --crumb-padding: calc(var(--spacing) * 2.75);
  --crumb-padding-notch: calc(var(--crumb-padding) + var(--crumb-arrow));

  @apply flex items-center;

  .el-breadcrumb__separator {
    @apply hidden;
  }

  .el-breadcrumb__item {
    @apply relative mr-2.5 h-(--crumb-height) flex-none;

    &.crumb-last {
      @apply mr-0;
    }
  }

  .el-breadcrumb__inner {
    @apply bg-fill text-text-body relative flex h-full items-center pr-3.75 pl-(--crumb-padding);
  }

  .el-breadcrumb__item:not(.crumb-first) .el-breadcrumb__inner {
    @apply pl-(--crumb-padding-notch);
  }

  .el-breadcrumb__item:not(.crumb-last) .el-breadcrumb__inner {
    @apply pr-2;
  }

  .el-breadcrumb__inner.is-link {
    @apply text-text-regular;

    &:hover {
      @apply bg-fill-dark text-text-regular;

      &::after {
        @apply border-x-fill-dark;
      }
    }
  }

  .el-breadcrumb__inner::before {
    @apply border-l-bg absolute top-0 left-0 border-y-(length:--crumb-arrow) border-l-(length:--crumb-arrow) border-solid border-y-transparent content-[''];
  }

  .el-breadcrumb__inner::after {
    @apply border-fill absolute top-0 -right-(--crumb-arrow) z-10 border-y-(length:--crumb-arrow) border-l-(length:--crumb-arrow) border-solid border-y-transparent content-[''];
  }

  .el-breadcrumb__item.crumb-first .el-breadcrumb__inner {
    @apply rounded-l-sm;

    &::before {
      @apply content-none;
    }
  }

  .el-breadcrumb__item.crumb-last .el-breadcrumb__inner {
    @apply rounded-r-sm;

    &::after {
      @apply content-none;
    }
  }

  .el-breadcrumb__item.crumb-first.crumb-last .el-breadcrumb__inner {
    @apply rounded-sm;
  }
}
</style>
