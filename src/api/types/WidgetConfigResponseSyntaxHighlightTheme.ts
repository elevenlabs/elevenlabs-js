import * as core from '../../core';

export const WidgetConfigResponseSyntaxHighlightTheme = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type WidgetConfigResponseSyntaxHighlightTheme =
  (typeof WidgetConfigResponseSyntaxHighlightTheme)[keyof typeof WidgetConfigResponseSyntaxHighlightTheme];

export const widgetConfigResponseSyntaxHighlightTheme: core.serialization.Schema<
  any,
  WidgetConfigResponseSyntaxHighlightTheme
> = core.serialization.enum_(['light', 'dark']);
