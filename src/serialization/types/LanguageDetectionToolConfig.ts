import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languageDetectionToolConfigRequest,
  languageDetectionToolConfigResponse,
} from '../../api/types/LanguageDetectionToolConfig';

export const LanguageDetectionToolConfig: core.serialization.Schema<
  LanguageDetectionToolConfig.Raw,
  ElevenLabs.LanguageDetectionToolConfig
> = languageDetectionToolConfigResponse;

export declare namespace LanguageDetectionToolConfig {
  export interface Raw {
    only_at_conversation_start?: boolean | null;
  }
}
