import * as core from '../../../../core';
import {
  AudioIsolationStreamRequestFileFormat,
  audioIsolationStreamRequestFileFormat,
} from './AudioIsolationStreamRequestFileFormat';

export interface BodyAudioIsolationStreamV1AudioIsolationStreamPost {
  /** The audio file from which vocals/speech will be isolated from. */
  audio: core.file.Uploadable;
  /** The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform. */
  fileFormat?: AudioIsolationStreamRequestFileFormat;
}
/**
 * zurg schema for the BodyAudioIsolationStreamV1AudioIsolationStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAudioIsolationStreamV1AudioIsolationStreamPost: core.serialization.Schema<
  any,
  BodyAudioIsolationStreamV1AudioIsolationStreamPost
> = core.serialization.object({
  audio: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  fileFormat: core.serialization.property(
    'file_format',
    core.serialization.lazy(() => audioIsolationStreamRequestFileFormat).optional(),
  ),
});
export const bodyAudioIsolationStreamV1AudioIsolationStreamPostResponse =
  bodyAudioIsolationStreamV1AudioIsolationStreamPost;
export const bodyAudioIsolationStreamV1AudioIsolationStreamPostRequest =
  bodyAudioIsolationStreamV1AudioIsolationStreamPost;
