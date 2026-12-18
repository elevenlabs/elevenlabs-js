import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languageResponseRequest,
  languageResponseResponse,
} from '../../api/types/LanguageResponse';

export const LanguageResponse: core.serialization.Schema<
  LanguageResponse.Raw,
  ElevenLabs.LanguageResponse
> = languageResponseResponse;

export declare namespace LanguageResponse {
  export interface Raw {
    language_id: string;
    name: string;
  }
}
