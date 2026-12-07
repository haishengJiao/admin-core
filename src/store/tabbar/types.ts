import type { RouteMeta, RouteRecordNormalized } from 'vue-router';

export interface TabItem {
  /**
   * 标签唯一标识
   * 默认是 fullPath（含 query），meta.fullPathKey 为 false 时是 path
   */
  key: string;
  /** 完整路径，含 query，点击标签时用于跳转 */
  fullPath: string;
  /** 路由 name */
  name?: string;
  /** 路由 path，用于与路由记录匹配 */
  path: string;
  /** 路由 meta.title */
  title: string;
  /** 路由图标 */
  icon?: RouteMeta['icon'];
  /** 是否为固定标签：排在标签栏最前且不可关闭 */
  affix?: boolean;
  /** 固定时的排序号，数值小的排前面，未设置时排在固定区末尾 */
  affixOrder?: number;
}

/**
 * createTab 的入参
 * 同时兼容路由记录（固定标签扫描）与导航对象（访问入栈）
 */
export type TabSource = Pick<RouteRecordNormalized, 'meta' | 'path'> & {
  name?: RouteRecordNormalized['name'];
  /** 路由记录没有 fullPath，只有实际导航对象才有 */
  fullPath?: string;
};
