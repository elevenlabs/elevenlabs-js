import * as core from '../../core';

export interface VoiceSampleVisualWaveformResponseModel {
  /** The ID of the sample. */
  sampleId: string;
  /** The visual waveform of the sample, represented as a list of floats. */
  visualWaveform: number[];
}
/**
 * zurg schema for the VoiceSampleVisualWaveformResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSampleVisualWaveformResponseModel: core.serialization.Schema<
  any,
  VoiceSampleVisualWaveformResponseModel
> = core.serialization.object({
  sampleId: core.serialization.property('sample_id', core.serialization.string()),
  visualWaveform: core.serialization.property(
    'visual_waveform',
    core.serialization.list(core.serialization.number()),
  ),
});
export const voiceSampleVisualWaveformResponseModelResponse =
  voiceSampleVisualWaveformResponseModel;
export const voiceSampleVisualWaveformResponseModelRequest = voiceSampleVisualWaveformResponseModel;
