import * as core from '../../core';

export const WidgetExpandable = {
  Never: 'never',
  Mobile: 'mobile',
  Desktop: 'desktop',
  Always: 'always',
} as const;

export type WidgetExpandable = (typeof WidgetExpandable)[keyof typeof WidgetExpandable];

export const widgetExpandable: core.serialization.Schema<any, WidgetExpandable> =
  core.serialization.enum_(['never', 'mobile', 'desktop', 'always']);
