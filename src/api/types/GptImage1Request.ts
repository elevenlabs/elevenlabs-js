import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import { GptImage1RequestQuality, gptImage1RequestQuality } from './GptImage1RequestQuality';
import {
  GptImage1RequestBackground,
  gptImage1RequestBackground,
} from './GptImage1RequestBackground';
import {
  GptImage1RequestAspectRatio,
  gptImage1RequestAspectRatio,
} from './GptImage1RequestAspectRatio';
import { GptImage1RequestModelId, gptImage1RequestModelId } from './GptImage1RequestModelId';

/**
 * Request body for the OpenAI GPT Image 1 model. This model was retired on
October 23, 2026, and requests that name it are refused. Use
`gpt-image-2.5-sunburst` instead.
 */
export interface GptImage1Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 5 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage1RequestQuality;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage1RequestBackground;
  /** The aspect ratio of the output image. */
  aspectRatio?: GptImage1RequestAspectRatio;
  /** The model to use for the generation. */
  modelId: 'gpt-image-1';
}
/**
 * zurg schema for the GptImage1Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage1Request: core.serialization.Schema<any, GptImage1Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage1RequestQuality).optional(),
    background: core.serialization.lazy(() => gptImage1RequestBackground).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage1RequestAspectRatio).optional(),
    ),
  }) as unknown as core.serialization.Schema<any, GptImage1Request>;
export const gptImage1RequestResponse = gptImage1Request;
export const gptImage1RequestRequest = gptImage1Request;
