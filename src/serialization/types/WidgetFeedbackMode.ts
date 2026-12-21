import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetFeedbackMode } from '../../api/types/WidgetFeedbackMode';

export const WidgetFeedbackMode: core.serialization.Schema<
  WidgetFeedbackMode.Raw,
  ElevenLabs.WidgetFeedbackMode
> = widgetFeedbackMode;

export declare namespace WidgetFeedbackMode {
  export type Raw = 'none' | 'during' | 'end';
}
