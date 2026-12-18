import * as core from '../../core';
import {
  SpeakerSeparationResponseModel,
  speakerSeparationResponseModel,
} from './SpeakerSeparationResponseModel';

export interface VoiceSample {
  /** The ID of the sample. */
  sampleId?: string;
  /** The name of the sample file. */
  fileName?: string;
  /** The MIME type of the sample file. */
  mimeType?: string;
  /** The size of the sample file in bytes. */
  sizeBytes?: number;
  /** The hash of the sample file. */
  hash?: string;
  durationSecs?: number;
  removeBackgroundNoise?: boolean;
  hasIsolatedAudio?: boolean;
  hasIsolatedAudioPreview?: boolean;
  speakerSeparation?: SpeakerSeparationResponseModel;
  trimStart?: number;
  trimEnd?: number;
}
/**
 * zurg schema for the VoiceSample model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSample: core.serialization.Schema<any, VoiceSample> = core.serialization.object({
  sampleId: core.serialization.property('sample_id', core.serialization.string().optional()),
  fileName: core.serialization.property('file_name', core.serialization.string().optional()),
  mimeType: core.serialization.property('mime_type', core.serialization.string().optional()),
  sizeBytes: core.serialization.property('size_bytes', core.serialization.number().optional()),
  hash: core.serialization.string().optional(),
  durationSecs: core.serialization.property(
    'duration_secs',
    core.serialization.number().optional(),
  ),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  hasIsolatedAudio: core.serialization.property(
    'has_isolated_audio',
    core.serialization.boolean().optional(),
  ),
  hasIsolatedAudioPreview: core.serialization.property(
    'has_isolated_audio_preview',
    core.serialization.boolean().optional(),
  ),
  speakerSeparation: core.serialization.property(
    'speaker_separation',
    core.serialization.lazy(() => speakerSeparationResponseModel).optional(),
  ),
  trimStart: core.serialization.property('trim_start', core.serialization.number().optional()),
  trimEnd: core.serialization.property('trim_end', core.serialization.number().optional()),
});
export const voiceSampleResponse = voiceSample;
export const voiceSampleRequest = voiceSample;
