<template>
  <div>
    <Block :title="$t('preferences.layout.title')">
      <Layout v-model="layout.layout" />
    </Block>
    <Block :title="$t('preferences.layout.content.title')">
      <Content v-model="layout.content" />
    </Block>
    <Block :title="$t('preferences.layout.sidebar.title')">
      <Sidebar
        v-model:collapsed="layout.sidebar.collapsed"
        v-model:collapsed-button="layout.sidebar.collapsedButton"
        v-model:collapsed-show-title="layout.sidebar.collapsedShowTitle"
        v-model:draggable="layout.sidebar.draggable"
        v-model:enable="layout.sidebar.enable"
        v-model:expand-on-hover="layout.sidebar.expandOnHover"
        v-model:fixed-button="layout.sidebar.fixedButton"
        v-model:width="layout.sidebar.width"
        :disabled="isFullContent || isHeaderNav"
      />
    </Block>
    <Block :title="$t('preferences.layout.header.title')">
      <Header v-model:enable="layout.header.enable" v-model:mode="layout.header.mode" :disabled="isFullContent" />
    </Block>
    <Block :title="$t('preferences.layout.navigationMenu.title')">
      <Navigation
        v-model:accordion="layout.navigation.accordion"
        v-model:style-type="layout.navigation.styleType"
        :accordion-disabled="isHeaderNav"
        :disabled="isFullContent"
      />
    </Block>
    <Block :title="$t('preferences.layout.breadcrumb.title')">
      <Breadcrumb
        v-model:enable="layout.breadcrumb.enable"
        v-model:hide-only-one="layout.breadcrumb.hideOnlyOne"
        v-model:show-home="layout.breadcrumb.showHome"
        v-model:show-icon="layout.breadcrumb.showIcon"
        v-model:style-type="layout.breadcrumb.styleType"
        :disabled="isFullContent || isHeaderNav || isMixedNav"
      />
    </Block>
    <Block :title="$t('preferences.layout.tabbar.title')">
      <TabBar
        v-model:draggable="layout.tabbar.draggable"
        v-model:enable="layout.tabbar.enable"
        v-model:max-count="layout.tabbar.maxCount"
        v-model:middle-click-close="layout.tabbar.middleClickClose"
        v-model:persist="layout.tabbar.persist"
        v-model:show-icon="layout.tabbar.showIcon"
        v-model:show-maximize="layout.tabbar.showMaximize"
        v-model:show-more="layout.tabbar.showMore"
        v-model:style-type="layout.tabbar.styleType"
        v-model:visit-history="layout.tabbar.visitHistory"
        v-model:wheelable="layout.tabbar.wheelable"
        :disabled="isFullContent"
      />
    </Block>
    <Block :title="$t('preferences.layout.widget.title')">
      <Widget
        v-model:fullscreen-toggle="layout.widget.fullscreenToggle"
        v-model:language-toggle="layout.widget.languageToggle"
        v-model:preferences-button-position="layout.widget.preferencesButtonPosition"
        v-model:sidebar-toggle="layout.widget.sidebarToggle"
        v-model:theme-toggle="layout.widget.themeToggle"
        :is-full-content="isFullContent"
        :is-sidebar-nav="isSidebarNav"
        :show-header="layout.header.enable"
      />
    </Block>
    <Block :title="$t('preferences.layout.footer.title')">
      <Footer v-model:enable="layout.footer.enable" v-model:fixed="layout.footer.fixed" />
    </Block>
    <Block :title="$t('preferences.layout.copyright.title')">
      <Copyright
        v-model:company-name="layout.copyright.companyName"
        v-model:company-site-link="layout.copyright.companySiteLink"
        v-model:date="layout.copyright.date"
        v-model:enable="layout.copyright.enable"
        v-model:icp="layout.copyright.icp"
        v-model:icp-link="layout.copyright.icpLink"
        :disabled="!layout.footer.enable"
      />
    </Block>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';

import Block from '../Block.vue';
import Breadcrumb from './Breadcrumb.vue';
import Content from './Content.vue';
import Copyright from './Copyright.vue';
import Footer from './Footer.vue';
import Header from './Header.vue';
import Layout from './Layout.vue';
import Navigation from './Navigation.vue';
import Sidebar from './Sidebar.vue';
import TabBar from './TabBar.vue';
import Widget from './Widget.vue';

import { usePreferencesStore } from '@/store';

const { layout, isFullContent, isSidebarNav, isHeaderNav, isMixedNav } = storeToRefs(usePreferencesStore());
</script>
