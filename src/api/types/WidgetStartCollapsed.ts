import * as core from '../../core';

export const WidgetStartCollapsed = {
  Never: 'never',
  Mobile: 'mobile',
  Always: 'always',
} as const;

export type WidgetStartCollapsed = (typeof WidgetStartCollapsed)[keyof typeof WidgetStartCollapsed];

export const widgetStartCollapsed: core.serialization.Schema<any, WidgetStartCollapsed> =
  core.serialization.enum_(['never', 'mobile', 'always']);
