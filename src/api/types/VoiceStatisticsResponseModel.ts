import * as core from '../../core';

export interface VoiceStatisticsResponseModel {
  /** The project voice reference ID. */
  projectVoiceRefId: string;
  /** The number of unconverted characters for this voice. */
  charactersUnconverted: number;
  /** The number of converted characters for this voice. */
  charactersConverted: number;
  /** The number of credits needed to convert the remaining audio for this voice. */
  creditsNeededToConvert?: number;
  /** The voice ID. */
  voiceId?: string;
}
/**
 * zurg schema for the VoiceStatisticsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceStatisticsResponseModel: core.serialization.Schema<
  any,
  VoiceStatisticsResponseModel
> = core.serialization.object({
  projectVoiceRefId: core.serialization.property(
    'project_voice_ref_id',
    core.serialization.string(),
  ),
  charactersUnconverted: core.serialization.property(
    'characters_unconverted',
    core.serialization.number(),
  ),
  charactersConverted: core.serialization.property(
    'characters_converted',
    core.serialization.number(),
  ),
  creditsNeededToConvert: core.serialization.property(
    'credits_needed_to_convert',
    core.serialization.number().optional(),
  ),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
});
export const voiceStatisticsResponseModelResponse = voiceStatisticsResponseModel;
export const voiceStatisticsResponseModelRequest = voiceStatisticsResponseModel;
