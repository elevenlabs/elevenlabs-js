import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  Gemini31FlashImageRequestModelId,
  gemini31FlashImageRequestModelId,
} from './Gemini31FlashImageRequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import {
  Gemini31FlashImageRequestAspectRatio,
  gemini31FlashImageRequestAspectRatio,
} from './Gemini31FlashImageRequestAspectRatio';
import {
  Gemini31FlashImageRequestResolution,
  gemini31FlashImageRequestResolution,
} from './Gemini31FlashImageRequestResolution';

/**
 * Request body for the Google Gemini 3.1 Flash image model.
 */
export interface Gemini31FlashImageRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** The model to use for the generation. */
  modelId: 'gemini-3.1-flash-image';
  /** Up to 14 reference images to edit or draw from. */
  images?: ImageReference[];
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: Gemini31FlashImageRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: Gemini31FlashImageRequestResolution;
}
/**
 * zurg schema for the Gemini31FlashImageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gemini31FlashImageRequest: core.serialization.Schema<any, Gemini31FlashImageRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gemini31FlashImageRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gemini31FlashImageRequestResolution).optional(),
  }) as unknown as core.serialization.Schema<any, Gemini31FlashImageRequest>;
export const gemini31FlashImageRequestResponse = gemini31FlashImageRequest;
export const gemini31FlashImageRequestRequest = gemini31FlashImageRequest;
