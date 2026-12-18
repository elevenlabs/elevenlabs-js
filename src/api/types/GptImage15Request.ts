import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import { GptImage15RequestQuality, gptImage15RequestQuality } from './GptImage15RequestQuality';
import {
  GptImage15RequestBackground,
  gptImage15RequestBackground,
} from './GptImage15RequestBackground';
import {
  GptImage15RequestAspectRatio,
  gptImage15RequestAspectRatio,
} from './GptImage15RequestAspectRatio';
import { GptImage15RequestModelId, gptImage15RequestModelId } from './GptImage15RequestModelId';

/**
 * Request body for the OpenAI GPT Image 1.5 model. This model was retired on
December 1, 2026, and requests that name it fail with a `410`
`model_retired` error. Use `gpt-image-2.5-sunburst` instead.
 */
export interface GptImage15Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 5 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage15RequestQuality;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage15RequestBackground;
  /** The aspect ratio of the output image. */
  aspectRatio?: GptImage15RequestAspectRatio;
  /** The model to use for the generation. */
  modelId: 'gpt-image-1.5';
}
/**
 * zurg schema for the GptImage15Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage15Request: core.serialization.Schema<any, GptImage15Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage15RequestQuality).optional(),
    background: core.serialization.lazy(() => gptImage15RequestBackground).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage15RequestAspectRatio).optional(),
    ),
  }) as unknown as core.serialization.Schema<any, GptImage15Request>;
export const gptImage15RequestResponse = gptImage15Request;
export const gptImage15RequestRequest = gptImage15Request;
