import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetLanguagePresetResponseRequest,
  widgetLanguagePresetResponseResponse,
} from '../../api/types/WidgetLanguagePresetResponse';
import type { WidgetTextContents } from './WidgetTextContents';

export const WidgetLanguagePresetResponse: core.serialization.Schema<
  WidgetLanguagePresetResponse.Raw,
  ElevenLabs.WidgetLanguagePresetResponse
> = widgetLanguagePresetResponseResponse;

export declare namespace WidgetLanguagePresetResponse {
  export interface Raw {
    first_message?: string | null;
    text_contents?: WidgetTextContents.Raw | null;
    terms_text?: string | null;
    terms_html?: string | null;
    terms_key?: string | null;
  }
}
