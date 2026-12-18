import * as core from '../../core';

export const WidgetPlacement = {
  TopLeft: 'top-left',
  Top: 'top',
  TopRight: 'top-right',
  BottomLeft: 'bottom-left',
  Bottom: 'bottom',
  BottomRight: 'bottom-right',
} as const;

export type WidgetPlacement = (typeof WidgetPlacement)[keyof typeof WidgetPlacement];

export const widgetPlacement: core.serialization.Schema<any, WidgetPlacement> =
  core.serialization.enum_([
    'top-left',
    'top',
    'top-right',
    'bottom-left',
    'bottom',
    'bottom-right',
  ]);
