import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetTextContentsTranslationRequest,
  widgetTextContentsTranslationResponse,
} from '../../api/types/WidgetTextContentsTranslation';

export const WidgetTextContentsTranslation: core.serialization.Schema<
  WidgetTextContentsTranslation.Raw,
  ElevenLabs.WidgetTextContentsTranslation
> = widgetTextContentsTranslationResponse;

export declare namespace WidgetTextContentsTranslation {
  export interface Raw {
    source?: Record<string, string> | null;
    text?: Record<string, string> | null;
  }
}
