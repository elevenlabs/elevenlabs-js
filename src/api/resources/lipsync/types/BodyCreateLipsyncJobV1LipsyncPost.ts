import * as core from '../../../../core';
import {
  CreateLipsyncRequestModelId,
  createLipsyncRequestModelId,
} from './CreateLipsyncRequestModelId';

export interface BodyCreateLipsyncJobV1LipsyncPost {
  /** The video to lipsync, of at most 3 GiB and 60 minutes. Provide this or `video_url`, not both. */
  videoFile?: core.file.Uploadable;
  /** Public HTTP(S) URL the video is fetched from server-side, subject to the same limits as `video_file`. Provide this or `video_file`, not both. */
  videoUrl?: string;
  /** Optional audio to lipsync the video to, replacing its own audio track: an audio file, or a video file whose audio track is used, of at most 3 GiB. It must not be longer than the video. Provide at most one of this or `audio_url`. */
  audioFile?: core.file.Uploadable;
  /** Public HTTP(S) URL of optional audio to lipsync the video to, fetched server-side, subject to the same limits as `audio_file`. Provide at most one of this or `audio_file`. */
  audioUrl?: string;
  /** Identifier of the lipsync model to use. */
  modelId?: CreateLipsyncRequestModelId;
  /** Optional free-form string (at most 500 characters) to identify the job on your end. Stored and echoed back verbatim; it does not affect the lipsync. */
  reference?: string;
}
/**
 * zurg schema for the BodyCreateLipsyncJobV1LipsyncPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateLipsyncJobV1LipsyncPost: core.serialization.Schema<
  any,
  BodyCreateLipsyncJobV1LipsyncPost
> = core.serialization.object({
  videoFile: core.serialization.property(
    'video_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  videoUrl: core.serialization.property('video_url', core.serialization.string().optional()),
  audioFile: core.serialization.property(
    'audio_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  audioUrl: core.serialization.property('audio_url', core.serialization.string().optional()),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => createLipsyncRequestModelId).optional(),
  ),
  reference: core.serialization.string().optional(),
});
export const bodyCreateLipsyncJobV1LipsyncPostResponse = bodyCreateLipsyncJobV1LipsyncPost;
export const bodyCreateLipsyncJobV1LipsyncPostRequest = bodyCreateLipsyncJobV1LipsyncPost;
