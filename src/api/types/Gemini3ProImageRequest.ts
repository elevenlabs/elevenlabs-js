import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  Gemini3ProImageRequestModelId,
  gemini3ProImageRequestModelId,
} from './Gemini3ProImageRequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import {
  Gemini3ProImageRequestAspectRatio,
  gemini3ProImageRequestAspectRatio,
} from './Gemini3ProImageRequestAspectRatio';
import {
  Gemini3ProImageRequestResolution,
  gemini3ProImageRequestResolution,
} from './Gemini3ProImageRequestResolution';

/**
 * Request body for the Google Gemini 3 Pro image model.
 */
export interface Gemini3ProImageRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** The model to use for the generation. */
  modelId: 'gemini-3-pro-image';
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: Gemini3ProImageRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: Gemini3ProImageRequestResolution;
}
/**
 * zurg schema for the Gemini3ProImageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gemini3ProImageRequest: core.serialization.Schema<any, Gemini3ProImageRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gemini3ProImageRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gemini3ProImageRequestResolution).optional(),
  }) as unknown as core.serialization.Schema<any, Gemini3ProImageRequest>;
export const gemini3ProImageRequestResponse = gemini3ProImageRequest;
export const gemini3ProImageRequestRequest = gemini3ProImageRequest;
