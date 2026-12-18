import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetEndFeedbackConfigRequest,
  widgetEndFeedbackConfigResponse,
} from '../../api/types/WidgetEndFeedbackConfig';
import type { WidgetEndFeedbackType } from './WidgetEndFeedbackType';

export const WidgetEndFeedbackConfig: core.serialization.Schema<
  WidgetEndFeedbackConfig.Raw,
  ElevenLabs.WidgetEndFeedbackConfig
> = widgetEndFeedbackConfigResponse;

export declare namespace WidgetEndFeedbackConfig {
  export interface Raw {
    type?: WidgetEndFeedbackType.Raw | null;
  }
}
