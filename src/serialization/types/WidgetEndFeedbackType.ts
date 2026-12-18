import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetEndFeedbackType } from '../../api/types/WidgetEndFeedbackType';

export const WidgetEndFeedbackType: core.serialization.Schema<
  WidgetEndFeedbackType.Raw,
  ElevenLabs.WidgetEndFeedbackType
> = widgetEndFeedbackType;

export declare namespace WidgetEndFeedbackType {
  export type Raw = 'rating';
}
