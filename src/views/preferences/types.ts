import type { Locale } from '@/locales';
import type { ThemeMode, ColorPrimaryType } from '@/store/preferences/types';

export type DrawerHeaderEmits = {
  close: [];
};

export type BlockProps = {
  title: string;
};

export interface BaseItemProps {
  tip?: string;
  disabled?: boolean;
}

export interface LanguageOption {
  value: Locale;
  label: string;
  disabled?: boolean;
}

export type SelectOptions = {
  value: string;
  label: string;
  disabled?: boolean;
};

export interface SelectItemProps extends BaseItemProps {
  placeholder?: string;
  items?: SelectOptions[];
}

export type SwitchItemProps = BaseItemProps;

export interface ToggleItemProps extends BaseItemProps {
  items?: SelectOptions[];
}

export type InputNumberItemProps = BaseItemProps;

export type InputItemProps = BaseItemProps;

export interface ColorPickerItemProps extends BaseItemProps {
  predefine?: string[];
}

export type ThemeListItem = {
  label: string;
  value: ThemeMode;
  icon: string;
};

export type ThemeToggleProps = {
  isDark: boolean;
};

export type colorPrimaryItem = {
  color: string;
  type: ColorPrimaryType;
  name: string;
};

export interface CheckboxItemProps extends BaseItemProps {
  items?: SelectOptions[];
}
