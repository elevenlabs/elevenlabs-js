import * as core from '../../core';

export const WidgetFeedbackMode = {
  None: 'none',
  During: 'during',
  End: 'end',
} as const;

export type WidgetFeedbackMode = (typeof WidgetFeedbackMode)[keyof typeof WidgetFeedbackMode];

export const widgetFeedbackMode: core.serialization.Schema<any, WidgetFeedbackMode> =
  core.serialization.enum_(['none', 'during', 'end']);
