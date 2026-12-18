import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sentimentAnalysisSettingsRequest,
  sentimentAnalysisSettingsResponse,
} from '../../api/types/SentimentAnalysisSettings';

export const SentimentAnalysisSettings: core.serialization.Schema<
  SentimentAnalysisSettings.Raw,
  ElevenLabs.SentimentAnalysisSettings
> = sentimentAnalysisSettingsResponse;

export declare namespace SentimentAnalysisSettings {
  export interface Raw {}
}
