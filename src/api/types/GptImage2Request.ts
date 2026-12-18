import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import { GptImage2RequestQuality, gptImage2RequestQuality } from './GptImage2RequestQuality';
import { GptImage2RequestModelId, gptImage2RequestModelId } from './GptImage2RequestModelId';
import {
  GptImage2RequestAspectRatio,
  gptImage2RequestAspectRatio,
} from './GptImage2RequestAspectRatio';
import {
  GptImage2RequestResolution,
  gptImage2RequestResolution,
} from './GptImage2RequestResolution';

/**
 * Request body for the OpenAI GPT Image 2 model.
 */
export interface GptImage2Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage2RequestQuality;
  /** The model to use for the generation. */
  modelId: 'gpt-image-2';
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: GptImage2RequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: GptImage2RequestResolution;
}
/**
 * zurg schema for the GptImage2Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage2Request: core.serialization.Schema<any, GptImage2Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage2RequestQuality).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage2RequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gptImage2RequestResolution).optional(),
  }) as unknown as core.serialization.Schema<any, GptImage2Request>;
export const gptImage2RequestResponse = gptImage2Request;
export const gptImage2RequestRequest = gptImage2Request;
