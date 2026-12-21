import * as core from '../../core';

export const WidgetConfigSyntaxHighlightTheme = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type WidgetConfigSyntaxHighlightTheme =
  (typeof WidgetConfigSyntaxHighlightTheme)[keyof typeof WidgetConfigSyntaxHighlightTheme];

export const widgetConfigSyntaxHighlightTheme: core.serialization.Schema<
  any,
  WidgetConfigSyntaxHighlightTheme
> = core.serialization.enum_(['light', 'dark']);
