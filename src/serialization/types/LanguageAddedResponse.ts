import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languageAddedResponseRequest,
  languageAddedResponseResponse,
} from '../../api/types/LanguageAddedResponse';

export const LanguageAddedResponse: core.serialization.Schema<
  LanguageAddedResponse.Raw,
  ElevenLabs.LanguageAddedResponse
> = languageAddedResponseResponse;

export declare namespace LanguageAddedResponse {
  export interface Raw {
    version: number;
  }
}
