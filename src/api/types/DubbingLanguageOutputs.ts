import * as core from '../../core';

/**
 * Signed, time-limited download URLs for a language target's outputs.
 */
export interface DubbingLanguageOutputs {
  /** Signed URL for the dubbed lossless audio track, in FLAC. The link is valid for at least one hour after it is issued; re-read the language target for a fresh one. */
  losslessAudio?: string;
  /** Signed URL for the translated lines as WebVTT subtitles, timed to the source speech. Null when none are available, such as for languages dubbed before subtitles were produced. The link is valid for at least one hour after it is issued. */
  subtitles?: string;
}
/**
 * zurg schema for the DubbingLanguageOutputs model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingLanguageOutputs: core.serialization.Schema<any, DubbingLanguageOutputs> =
  core.serialization.object({
    losslessAudio: core.serialization.property(
      'lossless_audio',
      core.serialization.string().optional(),
    ),
    subtitles: core.serialization.string().optional(),
  });
export const dubbingLanguageOutputsResponse = dubbingLanguageOutputs;
export const dubbingLanguageOutputsRequest = dubbingLanguageOutputs;
