import * as core from '../../core';
import {
  LanguageDetectionToolResultModelStatus,
  languageDetectionToolResultModelStatus,
} from './LanguageDetectionToolResultModelStatus';

export interface LanguageDetectionToolResultModel {
  status?: LanguageDetectionToolResultModelStatus;
  reason?: string;
  language?: string;
}
/**
 * zurg schema for the LanguageDetectionToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languageDetectionToolResultModel: core.serialization.Schema<
  any,
  LanguageDetectionToolResultModel
> = core.serialization.object({
  status: core.serialization.lazy(() => languageDetectionToolResultModelStatus).optional(),
  reason: core.serialization.string().optional(),
  language: core.serialization.string().optional(),
});
export const languageDetectionToolResultModelResponse = languageDetectionToolResultModel;
export const languageDetectionToolResultModelRequest = languageDetectionToolResultModel;
