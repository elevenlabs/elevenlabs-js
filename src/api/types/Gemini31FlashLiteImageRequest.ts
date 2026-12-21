import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  Gemini31FlashLiteImageRequestModelId,
  gemini31FlashLiteImageRequestModelId,
} from './Gemini31FlashLiteImageRequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import {
  Gemini31FlashLiteImageRequestAspectRatio,
  gemini31FlashLiteImageRequestAspectRatio,
} from './Gemini31FlashLiteImageRequestAspectRatio';
import {
  Gemini31FlashLiteImageRequestResolution,
  gemini31FlashLiteImageRequestResolution,
} from './Gemini31FlashLiteImageRequestResolution';

/**
 * Request body for the Google Gemini 3.1 Flash Lite image model.
 */
export interface Gemini31FlashLiteImageRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** The model to use for the generation. */
  modelId: 'gemini-3.1-flash-lite-image';
  /** Up to 14 reference images to edit or draw from. */
  images?: ImageReference[];
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: Gemini31FlashLiteImageRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: Gemini31FlashLiteImageRequestResolution;
}
/**
 * zurg schema for the Gemini31FlashLiteImageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gemini31FlashLiteImageRequest: core.serialization.Schema<
  any,
  Gemini31FlashLiteImageRequest
> = core.serialization.object({
  webhook: core.serialization.lazy(() => webhookTarget).optional(),
  prompt: core.serialization.string(),
  images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
  aspectRatio: core.serialization.property(
    'aspect_ratio',
    core.serialization.lazy(() => gemini31FlashLiteImageRequestAspectRatio).optional(),
  ),
  resolution: core.serialization.lazy(() => gemini31FlashLiteImageRequestResolution).optional(),
}) as unknown as core.serialization.Schema<any, Gemini31FlashLiteImageRequest>;
export const gemini31FlashLiteImageRequestResponse = gemini31FlashLiteImageRequest;
export const gemini31FlashLiteImageRequestRequest = gemini31FlashLiteImageRequest;
