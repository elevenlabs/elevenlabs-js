import * as core from '../../../../core';
import { DubRequestMode, dubRequestMode } from './DubRequestMode';

export interface BodyDubAVideoOrAnAudioFileV1DubbingPost {
  /** A list of file paths to audio recordings intended for voice cloning */
  file?: core.file.Uploadable;
  /** CSV file containing transcription/translation metadata */
  csvFile?: core.file.Uploadable;
  /** For use only with csv input */
  foregroundAudioFile?: core.file.Uploadable;
  /** For use only with csv input */
  backgroundAudioFile?: core.file.Uploadable;
  /** Name of the dubbing project. */
  name?: string;
  /** URL of the source video/audio file. */
  sourceUrl?: string;
  /** Source language. Expects a valid iso639-1 or iso639-3 language code. */
  sourceLang?: string;
  /** The Target language to dub the content into. Expects a valid iso639-1 or iso639-3 language code. */
  targetLang?: string;
  /** [Experimental] An accent to apply when selecting voices from the library and to use to inform translation of the dialect to prefer. */
  targetAccent?: string;
  /** Number of speakers to use for the dubbing. Set to 0 to automatically detect the number of speakers */
  numSpeakers?: number;
  /** Whether to apply watermark to the output video. */
  watermark?: boolean;
  /** Start time of the source video/audio file. */
  startTime?: number;
  /** End time of the source video/audio file. */
  endTime?: number;
  /** Whether to use the highest resolution available. */
  highestResolution?: boolean;
  /** An advanced setting. Whether to drop background audio from the final dub. This can improve dub quality where it's known that audio shouldn't have a background track such as for speeches or monologues. */
  dropBackgroundAudio?: boolean;
  /** [BETA] Whether transcripts should have profanities censored with the words '[censored]' */
  useProfanityFilter?: boolean;
  /** Whether to prepare dub for edits in dubbing studio or edits as a dubbing resource. */
  dubbingStudio?: boolean;
  /** Instead of using a voice clone in dubbing, use a similar voice from the ElevenLabs Voice Library. Voices used from the library will contribute towards a workspace's custom voices limit, and if there aren't enough available slots the dub will fail. Using this feature requires the caller to have the 'add_voice_from_voice_library' permission on their workspace to access new voices. */
  disableVoiceCloning?: boolean;
  /** The mode in which to run this Dubbing job. Defaults to automatic, use manual if specifically providing a CSV transcript to use. Note that manual mode is experimental and production use is strongly discouraged. */
  mode?: DubRequestMode;
  /** Frames per second to use when parsing a CSV file for dubbing. If not provided, FPS will be inferred from timecodes. */
  csvFps?: number;
}
/**
 * zurg schema for the BodyDubAVideoOrAnAudioFileV1DubbingPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyDubAVideoOrAnAudioFileV1DubbingPost: core.serialization.Schema<
  any,
  BodyDubAVideoOrAnAudioFileV1DubbingPost
> = core.serialization.object({
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  csvFile: core.serialization.property(
    'csv_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  foregroundAudioFile: core.serialization.property(
    'foreground_audio_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  backgroundAudioFile: core.serialization.property(
    'background_audio_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  name: core.serialization.string().optional(),
  sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  sourceLang: core.serialization.property('source_lang', core.serialization.string().optional()),
  targetLang: core.serialization.property('target_lang', core.serialization.string().optional()),
  targetAccent: core.serialization.property(
    'target_accent',
    core.serialization.string().optional(),
  ),
  numSpeakers: core.serialization.property('num_speakers', core.serialization.number().optional()),
  watermark: core.serialization.boolean().optional(),
  startTime: core.serialization.property('start_time', core.serialization.number().optional()),
  endTime: core.serialization.property('end_time', core.serialization.number().optional()),
  highestResolution: core.serialization.property(
    'highest_resolution',
    core.serialization.boolean().optional(),
  ),
  dropBackgroundAudio: core.serialization.property(
    'drop_background_audio',
    core.serialization.boolean().optional(),
  ),
  useProfanityFilter: core.serialization.property(
    'use_profanity_filter',
    core.serialization.boolean().optional(),
  ),
  dubbingStudio: core.serialization.property(
    'dubbing_studio',
    core.serialization.boolean().optional(),
  ),
  disableVoiceCloning: core.serialization.property(
    'disable_voice_cloning',
    core.serialization.boolean().optional(),
  ),
  mode: core.serialization.lazy(() => dubRequestMode).optional(),
  csvFps: core.serialization.property('csv_fps', core.serialization.number().optional()),
});
export const bodyDubAVideoOrAnAudioFileV1DubbingPostResponse =
  bodyDubAVideoOrAnAudioFileV1DubbingPost;
export const bodyDubAVideoOrAnAudioFileV1DubbingPostRequest =
  bodyDubAVideoOrAnAudioFileV1DubbingPost;
