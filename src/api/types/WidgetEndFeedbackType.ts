import * as core from '../../core';

export const WidgetEndFeedbackType = {
  Rating: 'rating',
} as const;

export type WidgetEndFeedbackType =
  (typeof WidgetEndFeedbackType)[keyof typeof WidgetEndFeedbackType];

export const widgetEndFeedbackType: core.serialization.Schema<any, WidgetEndFeedbackType> =
  core.serialization.stringLiteral('rating');
