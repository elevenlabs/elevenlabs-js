import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languageDetectionToolResultModelRequest,
  languageDetectionToolResultModelResponse,
} from '../../api/types/LanguageDetectionToolResultModel';
import type { LanguageDetectionToolResultModelStatus } from './LanguageDetectionToolResultModelStatus';

export const LanguageDetectionToolResultModel: core.serialization.Schema<
  LanguageDetectionToolResultModel.Raw,
  ElevenLabs.LanguageDetectionToolResultModel
> = languageDetectionToolResultModelResponse;

export declare namespace LanguageDetectionToolResultModel {
  export interface Raw {
    status?: LanguageDetectionToolResultModelStatus.Raw | null;
    reason?: string | null;
    language?: string | null;
  }
}
