import * as core from '../../core';

export type SentimentAnalysisSettings = {};
/**
 * zurg schema for the SentimentAnalysisSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sentimentAnalysisSettings: core.serialization.Schema<any, SentimentAnalysisSettings> =
  core.serialization.object({});
export const sentimentAnalysisSettingsResponse = sentimentAnalysisSettings;
export const sentimentAnalysisSettingsRequest = sentimentAnalysisSettings;
