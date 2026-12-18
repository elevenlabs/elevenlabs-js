import * as core from '../../core';

export interface AssetTranscriptionData {
  languageCode: string;
  text: string;
  words: string[];
  wordStartTimesMs: number[];
  wordEndTimesMs: number[];
  wordSpeakerIds: string[];
}
/**
 * zurg schema for the AssetTranscriptionData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assetTranscriptionData: core.serialization.Schema<any, AssetTranscriptionData> =
  core.serialization.object({
    languageCode: core.serialization.property('language_code', core.serialization.string()),
    text: core.serialization.string(),
    words: core.serialization.list(core.serialization.string()),
    wordStartTimesMs: core.serialization.property(
      'word_start_times_ms',
      core.serialization.list(core.serialization.number()),
    ),
    wordEndTimesMs: core.serialization.property(
      'word_end_times_ms',
      core.serialization.list(core.serialization.number()),
    ),
    wordSpeakerIds: core.serialization.property(
      'word_speaker_ids',
      core.serialization.list(core.serialization.string()),
    ),
  });
export const assetTranscriptionDataResponse = assetTranscriptionData;
export const assetTranscriptionDataRequest = assetTranscriptionData;
