import * as core from '../../core';

export const WidgetLayout = {
  Default: 'default',
  SidePanel: 'side-panel',
} as const;

export type WidgetLayout = (typeof WidgetLayout)[keyof typeof WidgetLayout];

export const widgetLayout: core.serialization.Schema<any, WidgetLayout> = core.serialization.enum_([
  'default',
  'side-panel',
]);
