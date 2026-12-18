import * as core from '../../core';
import { WidgetEndFeedbackType, widgetEndFeedbackType } from './WidgetEndFeedbackType';

export interface WidgetEndFeedbackConfig {
  type?: WidgetEndFeedbackType;
}
/**
 * zurg schema for the WidgetEndFeedbackConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetEndFeedbackConfig: core.serialization.Schema<any, WidgetEndFeedbackConfig> =
  core.serialization.object({
    type: core.serialization.lazy(() => widgetEndFeedbackType).optional(),
  });
export const widgetEndFeedbackConfigResponse = widgetEndFeedbackConfig;
export const widgetEndFeedbackConfigRequest = widgetEndFeedbackConfig;
