import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languagePresetTranslationRequest,
  languagePresetTranslationResponse,
} from '../../api/types/LanguagePresetTranslation';

export const LanguagePresetTranslation: core.serialization.Schema<
  LanguagePresetTranslation.Raw,
  ElevenLabs.LanguagePresetTranslation
> = languagePresetTranslationResponse;

export declare namespace LanguagePresetTranslation {
  export interface Raw {
    source_hash: string;
    text: string;
  }
}
