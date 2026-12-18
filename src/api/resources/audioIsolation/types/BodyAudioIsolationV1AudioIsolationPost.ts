import * as core from '../../../../core';
import {
  AudioIsolationRequestFileFormat,
  audioIsolationRequestFileFormat,
} from './AudioIsolationRequestFileFormat';

export interface BodyAudioIsolationV1AudioIsolationPost {
  /** The audio file from which vocals/speech will be isolated from. */
  audio: core.file.Uploadable;
  /** The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform. */
  fileFormat?: AudioIsolationRequestFileFormat;
  /** Optional preview image base64 for tracking this generation. */
  previewB64?: string;
}
/**
 * zurg schema for the BodyAudioIsolationV1AudioIsolationPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAudioIsolationV1AudioIsolationPost: core.serialization.Schema<
  any,
  BodyAudioIsolationV1AudioIsolationPost
> = core.serialization.object({
  audio: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  fileFormat: core.serialization.property(
    'file_format',
    core.serialization.lazy(() => audioIsolationRequestFileFormat).optional(),
  ),
  previewB64: core.serialization.property('preview_b64', core.serialization.string().optional()),
});
export const bodyAudioIsolationV1AudioIsolationPostResponse =
  bodyAudioIsolationV1AudioIsolationPost;
export const bodyAudioIsolationV1AudioIsolationPostRequest = bodyAudioIsolationV1AudioIsolationPost;
