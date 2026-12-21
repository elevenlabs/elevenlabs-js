import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  Veo31FastRequestDurationSecs,
  veo31FastRequestDurationSecs,
} from './Veo31FastRequestDurationSecs';
import {
  Veo31FastRequestAspectRatio,
  veo31FastRequestAspectRatio,
} from './Veo31FastRequestAspectRatio';
import {
  Veo31FastRequestResolution,
  veo31FastRequestResolution,
} from './Veo31FastRequestResolution';
import { ImageReference, imageReference } from './ImageReference';
import { VeoImageReference, veoImageReference } from './VeoImageReference';
import { Veo31FastRequestModelId, veo31FastRequestModelId } from './Veo31FastRequestModelId';

/**
 * Request body for the Google Veo 3.1 Fast video model.
 */
export interface Veo31FastRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the video to generate. */
  prompt: string;
  /** A text description of what the video should avoid. */
  negativePrompt?: string;
  /** A seed for reproducible generation: the same seed and inputs give similar output across generations. Omit for random. */
  seed?: number;
  /** Whether the model may rewrite the prompt to improve results. */
  enhancePrompt?: boolean;
  /** The duration of the output video in seconds. */
  durationSecs?: Veo31FastRequestDurationSecs;
  /** The aspect ratio of the output video. */
  aspectRatio?: Veo31FastRequestAspectRatio;
  /** The resolution of the output video. */
  resolution?: Veo31FastRequestResolution;
  /** Whether to generate audio with the video. */
  generateAudio?: boolean;
  /** The image to use as the video's first frame. */
  startFrame?: ImageReference;
  /** The image to use as the video's last frame. */
  endFrame?: ImageReference;
  /** Up to 3 reference images to draw subjects or style from. Cannot be combined with `start_frame`/`end_frame`, and requires the 8-second duration. */
  images?: VeoImageReference[];
  /** The model to use for the generation. */
  modelId: 'veo-3.1-fast-generate-001';
}
/**
 * zurg schema for the Veo31FastRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const veo31FastRequest: core.serialization.Schema<any, Veo31FastRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    negativePrompt: core.serialization.property(
      'negative_prompt',
      core.serialization.string().optional(),
    ),
    seed: core.serialization.number().optional(),
    enhancePrompt: core.serialization.property(
      'enhance_prompt',
      core.serialization.boolean().optional(),
    ),
    durationSecs: core.serialization.property(
      'duration_secs',
      core.serialization.lazy(() => veo31FastRequestDurationSecs).optional(),
    ),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => veo31FastRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => veo31FastRequestResolution).optional(),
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
    images: core.serialization.list(core.serialization.lazy(() => veoImageReference)).optional(),
  }) as unknown as core.serialization.Schema<any, Veo31FastRequest>;
export const veo31FastRequestResponse = veo31FastRequest;
export const veo31FastRequestRequest = veo31FastRequest;
