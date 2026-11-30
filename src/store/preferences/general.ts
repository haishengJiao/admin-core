import { reactive } from 'vue';

import type { GeneralState } from './types';

export function createGeneralState() {
  const general = reactive<GeneralState>({
    general: {
      locale: 'zh-CN',
      dynamicTitle: true,
      watermark: true,
      watermarkContent: '',
    },
    animation: {
      progress: true,
      loading: true,
      enable: true,
      name: 'fade-slide',
    },
  });

  return general;
}
