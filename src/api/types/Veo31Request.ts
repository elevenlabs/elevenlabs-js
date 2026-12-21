import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { Veo31RequestDurationSecs, veo31RequestDurationSecs } from './Veo31RequestDurationSecs';
import { Veo31RequestAspectRatio, veo31RequestAspectRatio } from './Veo31RequestAspectRatio';
import { Veo31RequestResolution, veo31RequestResolution } from './Veo31RequestResolution';
import { ImageReference, imageReference } from './ImageReference';
import { VeoImageReference, veoImageReference } from './VeoImageReference';
import { Veo31RequestModelId, veo31RequestModelId } from './Veo31RequestModelId';

/**
 * Request body for the Google Veo 3.1 video model.
 */
export interface Veo31Request {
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
  durationSecs?: Veo31RequestDurationSecs;
  /** The aspect ratio of the output video. */
  aspectRatio?: Veo31RequestAspectRatio;
  /** The resolution of the output video. */
  resolution?: Veo31RequestResolution;
  /** Whether to generate audio with the video. */
  generateAudio?: boolean;
  /** The image to use as the video's first frame. */
  startFrame?: ImageReference;
  /** The image to use as the video's last frame. */
  endFrame?: ImageReference;
  /** Up to 3 reference images to draw subjects or style from. Cannot be combined with `start_frame`/`end_frame`, and requires the 8-second duration. */
  images?: VeoImageReference[];
  /** The model to use for the generation. */
  modelId: 'veo-3.1-generate-001';
}
/**
 * zurg schema for the Veo31Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const veo31Request: core.serialization.Schema<any, Veo31Request> = core.serialization.object(
  {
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
      core.serialization.lazy(() => veo31RequestDurationSecs).optional(),
    ),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => veo31RequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => veo31RequestResolution).optional(),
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
  },
) as unknown as core.serialization.Schema<any, Veo31Request>;
export const veo31RequestResponse = veo31Request;
export const veo31RequestRequest = veo31Request;
