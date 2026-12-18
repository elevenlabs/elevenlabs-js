import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetTermsTranslationRequest,
  widgetTermsTranslationResponse,
} from '../../api/types/WidgetTermsTranslation';

export const WidgetTermsTranslation: core.serialization.Schema<
  WidgetTermsTranslation.Raw,
  ElevenLabs.WidgetTermsTranslation
> = widgetTermsTranslationResponse;

export declare namespace WidgetTermsTranslation {
  export interface Raw {
    source_hash: string;
    text: string;
  }
}
