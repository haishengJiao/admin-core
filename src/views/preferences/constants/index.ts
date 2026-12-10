import type { LanguageOption } from '@/views/preferences/types';

export const SUPPORT_LANGUAGES: LanguageOption[] = [
  { label: '简体中文', value: 'zh-CN' },
  { label: '繁體中文', value: 'zh-TW' },
  { label: 'English', value: 'en-US' },
];

export const FONT_SIZE_MIN = 14;

export const FONT_SIZE_MAX = 20;

export const SIDEBAR_MIN_WIDTH = 160;

export const SIDEBAR_MAX_WIDTH = 320;

export const TABBAR_MAX_COUNT_MIN = 0;

export const TABBAR_MAX_COUNT_MAX = 30;

export const TRIGGER_HEIGHT_FALLBACK = 40;

export const TRIGGER_INITIAL_Y_RATIO = 0.5;

export const RESIZE_DEBOUNCE_DELAY = 200;
