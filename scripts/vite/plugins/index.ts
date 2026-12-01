import path from 'node:path';

import viteVueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { codeInspectorPlugin } from 'code-inspector-plugin';
import AutoImport from 'unplugin-auto-import/vite';
import IconsResolver from 'unplugin-icons/resolver';
import Icons from 'unplugin-icons/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import Components from 'unplugin-vue-components/vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import vueDevTools from 'vite-plugin-vue-devtools';

import injectAppLoadingPlugin from './modules/inject-app-loading';
import injectAppNoScriptPlugin from './modules/inject-app-noscript';

import type { UserConfig } from 'vite';

const getBoolean = (value: string | undefined) => value === 'true';

export default (env: Record<string, string | undefined>) => {
  const plugins: UserConfig['plugins'] = [
    injectAppLoadingPlugin(env),
    injectAppNoScriptPlugin(env),
    vue(),
    vueJsx(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [
        ElementPlusResolver(),
        IconsResolver({
          // prefix: 'i',  前缀默认是 ‘i’
          // prefix: 'icon',   可以改成其他前缀
          enabledCollections: ['ep'],
        }),
      ],
    }),
    Icons({
      autoInstall: true,
    }),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/svg')],
      symbolId: 'svg-[dir]-[name]',
    }),
    codeInspectorPlugin({
      bundler: 'vite',
      editor: 'code',
    }),
    tailwindcss(),
    viteVueI18nPlugin({
      compositionOnly: true,
      fullInstall: true,
      runtimeOnly: true,
    }),
  ];

  if (getBoolean(env.VITE_LOAD_VUE_DEVTOOLS)) {
    plugins.push(vueDevTools());
  }

  return plugins;
};
