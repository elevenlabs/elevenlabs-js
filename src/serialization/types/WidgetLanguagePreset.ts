import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetLanguagePresetRequest,
  widgetLanguagePresetResponse,
} from '../../api/types/WidgetLanguagePreset';
import type { WidgetTermsTranslation } from './WidgetTermsTranslation';
import type { WidgetTextContents } from './WidgetTextContents';
import type { WidgetTextContentsTranslation } from './WidgetTextContentsTranslation';

export const WidgetLanguagePreset: core.serialization.Schema<
  WidgetLanguagePreset.Raw,
  ElevenLabs.WidgetLanguagePreset
> = widgetLanguagePresetResponse;

export declare namespace WidgetLanguagePreset {
  export interface Raw {
    text_contents?: WidgetTextContents.Raw | null;
    text_contents_translation?: WidgetTextContentsTranslation.Raw | null;
    terms_text?: string | null;
    terms_html?: string | null;
    terms_key?: string | null;
    terms_translation?: WidgetTermsTranslation.Raw | null;
  }
}
