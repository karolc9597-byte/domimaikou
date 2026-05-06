/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#1A1108',
    background: '#FDF6EC',
    tint: '#E8521A',
    icon: '#7A6A5A',
    tabIconDefault: '#7A6A5A',
    tabIconSelected: '#E8521A',
    brandOrange: '#E8521A',
    brandOrangeLight: '#FF6B35',
    brandYellow: '#F5C842',
    brandCream: '#FDF6EC',
    brandGreen: '#2D6A4F',
    cardBackground: '#FFFFFF',
    border: 'rgba(26, 17, 8, 0.08)',
  },
  dark: {
    text: '#FDF6EC',
    background: '#1A1108',
    tint: '#FF6B35',
    icon: '#7A6A5A',
    tabIconDefault: '#7A6A5A',
    tabIconSelected: '#FF6B35',
    brandOrange: '#E8521A',
    brandOrangeLight: '#FF6B35',
    brandYellow: '#F5C842',
    brandCream: '#FDF6EC',
    brandGreen: '#2D6A4F',
    cardBackground: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(255, 255, 255, 0.1)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
