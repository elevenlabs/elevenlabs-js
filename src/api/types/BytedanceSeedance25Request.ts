import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  BytedanceSeedance25RequestModelId,
  bytedanceSeedance25RequestModelId,
} from './BytedanceSeedance25RequestModelId';
import {
  BytedanceSeedance25RequestAspectRatio,
  bytedanceSeedance25RequestAspectRatio,
} from './BytedanceSeedance25RequestAspectRatio';
import {
  BytedanceSeedance25RequestResolution,
  bytedanceSeedance25RequestResolution,
} from './BytedanceSeedance25RequestResolution';
import { ImageReference, imageReference } from './ImageReference';
import { VideoReference, videoReference } from './VideoReference';
import { AudioReference, audioReference } from './AudioReference';

/**
 * Request body for the ByteDance Seedance 2.5 video model.

Diverges from the Seedance 2.0 public shape: durations up to 30s, larger
reference caps, audio-only input allowed, and no ``seed`` (Ark tolerates it
but does not honour it).

ByteDance models are disabled by default and require explicit approval
before use. Contact support to request access.
 */
export interface BytedanceSeedance25Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The model to use for the generation. */
  modelId: 'bytedance-seedance-v2.5';
  /** A text description of the video to generate. */
  prompt: string;
  /** The aspect ratio of the output video. With `auto`, the model picks an aspect ratio based on the inputs. First-frame / first-and-last-frame tasks always use `auto`. */
  aspectRatio?: BytedanceSeedance25RequestAspectRatio;
  /** The resolution of the output video. */
  resolution?: BytedanceSeedance25RequestResolution;
  /** The duration of the output video in seconds. */
  durationSecs?: number;
  /** Whether to generate audio with the video. */
  generateAudio?: boolean;
  /** The image to use as the video's first frame. */
  startFrame?: ImageReference;
  /** The image to use as the video's last frame. */
  endFrame?: ImageReference;
  /** Up to 30 reference images to draw subjects from. Cannot be combined with `start_frame`/`end_frame`. */
  images?: ImageReference[];
  /** Up to 10 reference videos to draw subjects or motion from. Cannot be combined with `start_frame`/`end_frame`. */
  videos?: VideoReference[];
  /** Up to 10 reference audios, e.g. for lipsync. Cannot be combined with `start_frame`/`end_frame`. */
  audios?: AudioReference[];
}
/**
 * zurg schema for the BytedanceSeedance25Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bytedanceSeedance25Request: core.serialization.Schema<
  any,
  BytedanceSeedance25Request
> = core.serialization.object({
  webhook: core.serialization.lazy(() => webhookTarget).optional(),
  prompt: core.serialization.string(),
  aspectRatio: core.serialization.property(
    'aspect_ratio',
    core.serialization.lazy(() => bytedanceSeedance25RequestAspectRatio).optional(),
  ),
  resolution: core.serialization.lazy(() => bytedanceSeedance25RequestResolution).optional(),
  durationSecs: core.serialization.property(
    'duration_secs',
    core.serialization.number().optional(),
  ),
  generateAudio: core.serialization.property(
    'generate_audio',
    core.serialization.boolean().optional(),
  ),
  startFrame: core.serialization.property(
    'start_frame',
    core.serialization.lazy(() => imageReference).optional(),
  ),
  endFrame: core.serialization.property(
    'end_frame',
    core.serialization.lazy(() => imageReference).optional(),
  ),
  images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
  videos: core.serialization.list(core.serialization.lazy(() => videoReference)).optional(),
  audios: core.serialization.list(core.serialization.lazy(() => audioReference)).optional(),
}) as unknown as core.serialization.Schema<any, BytedanceSeedance25Request>;
export const bytedanceSeedance25RequestResponse = bytedanceSeedance25Request;
export const bytedanceSeedance25RequestRequest = bytedanceSeedance25Request;
