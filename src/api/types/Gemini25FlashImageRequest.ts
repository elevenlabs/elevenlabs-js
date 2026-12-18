import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  Gemini25FlashImageRequestModelId,
  gemini25FlashImageRequestModelId,
} from './Gemini25FlashImageRequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import {
  Gemini25FlashImageRequestAspectRatio,
  gemini25FlashImageRequestAspectRatio,
} from './Gemini25FlashImageRequestAspectRatio';

/**
 * Request body for the Google Gemini 2.5 Flash image model.
 */
export interface Gemini25FlashImageRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** The model to use for the generation. */
  modelId: 'gemini-2.5-flash-image';
  /** Up to 5 reference images to edit or draw from. */
  images?: ImageReference[];
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: Gemini25FlashImageRequestAspectRatio;
}
/**
 * zurg schema for the Gemini25FlashImageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gemini25FlashImageRequest: core.serialization.Schema<any, Gemini25FlashImageRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gemini25FlashImageRequestAspectRatio).optional(),
    ),
  }) as unknown as core.serialization.Schema<any, Gemini25FlashImageRequest>;
export const gemini25FlashImageRequestResponse = gemini25FlashImageRequest;
export const gemini25FlashImageRequestRequest = gemini25FlashImageRequest;
