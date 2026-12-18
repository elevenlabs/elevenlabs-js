import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { languageDetectionToolResultModelStatus } from '../../api/types/LanguageDetectionToolResultModelStatus';

export const LanguageDetectionToolResultModelStatus: core.serialization.Schema<
  LanguageDetectionToolResultModelStatus.Raw,
  ElevenLabs.LanguageDetectionToolResultModelStatus
> = languageDetectionToolResultModelStatus;

export declare namespace LanguageDetectionToolResultModelStatus {
  export type Raw = 'success';
}
