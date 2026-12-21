import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  BytedanceSeedance2FastRequestAspectRatio,
  bytedanceSeedance2FastRequestAspectRatio,
} from './BytedanceSeedance2FastRequestAspectRatio';
import { ImageReference, imageReference } from './ImageReference';
import { VideoReference, videoReference } from './VideoReference';
import { AudioReference, audioReference } from './AudioReference';
import {
  BytedanceSeedance2FastRequestModelId,
  bytedanceSeedance2FastRequestModelId,
} from './BytedanceSeedance2FastRequestModelId';
import {
  BytedanceSeedance2FastRequestResolution,
  bytedanceSeedance2FastRequestResolution,
} from './BytedanceSeedance2FastRequestResolution';

/**
 * Request body for the ByteDance Seedance 2.0 Fast video model.

ByteDance models are disabled by default and require explicit approval
before use. Contact support to request access.
 */
export interface BytedanceSeedance2FastRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the video to generate. */
  prompt: string;
  /** The aspect ratio of the output video. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: BytedanceSeedance2FastRequestAspectRatio;
  /** The duration of the output video in seconds. */
  durationSecs?: number;
  /** A seed for reproducible generation: the same seed and inputs give similar output across generations. Omit for random. */
  seed?: number;
  /** Whether to generate audio with the video. */
  generateAudio?: boolean;
  /** The image to use as the video's first frame. */
  startFrame?: ImageReference;
  /** The image to use as the video's last frame. */
  endFrame?: ImageReference;
  /** Up to 9 reference images to draw subjects from. Cannot be combined with `start_frame`/`end_frame`. */
  images?: ImageReference[];
  /** Up to 3 reference videos to draw subjects or motion from. Cannot be combined with `start_frame`/`end_frame`. */
  videos?: VideoReference[];
  /** Up to 3 reference audios, e.g. for lipsync. Requires at least one of `images` or `videos`, and cannot be combined with `start_frame`/`end_frame`. */
  audios?: AudioReference[];
  /** The model to use for the generation. */
  modelId: 'bytedance-seedance-v2-fast';
  /** The resolution of the output video. */
  resolution?: BytedanceSeedance2FastRequestResolution;
}
/**
 * zurg schema for the BytedanceSeedance2FastRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bytedanceSeedance2FastRequest: core.serialization.Schema<
  any,
  BytedanceSeedance2FastRequest
> = core.serialization.object({
  webhook: core.serialization.lazy(() => webhookTarget).optional(),
  prompt: core.serialization.string(),
  aspectRatio: core.serialization.property(
    'aspect_ratio',
    core.serialization.lazy(() => bytedanceSeedance2FastRequestAspectRatio).optional(),
  ),
  durationSecs: core.serialization.property(
    'duration_secs',
    core.serialization.number().optional(),
  ),
  seed: core.serialization.number().optional(),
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
  resolution: core.serialization.lazy(() => bytedanceSeedance2FastRequestResolution).optional(),
}) as unknown as core.serialization.Schema<any, BytedanceSeedance2FastRequest>;
export const bytedanceSeedance2FastRequestResponse = bytedanceSeedance2FastRequest;
export const bytedanceSeedance2FastRequestRequest = bytedanceSeedance2FastRequest;
