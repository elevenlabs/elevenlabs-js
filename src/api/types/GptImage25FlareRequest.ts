import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import {
  GptImage25FlareRequestQuality,
  gptImage25FlareRequestQuality,
} from './GptImage25FlareRequestQuality';
import {
  GptImage25FlareRequestAspectRatio,
  gptImage25FlareRequestAspectRatio,
} from './GptImage25FlareRequestAspectRatio';
import {
  GptImage25FlareRequestResolution,
  gptImage25FlareRequestResolution,
} from './GptImage25FlareRequestResolution';
import {
  GptImage25FlareRequestBackground,
  gptImage25FlareRequestBackground,
} from './GptImage25FlareRequestBackground';
import {
  GptImage25FlareRequestModelId,
  gptImage25FlareRequestModelId,
} from './GptImage25FlareRequestModelId';

/**
 * Request body for the OpenAI GPT Image 2.5 Flare model.
 */
export interface GptImage25FlareRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage25FlareRequestQuality;
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: GptImage25FlareRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: GptImage25FlareRequestResolution;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage25FlareRequestBackground;
  /** The model to use for the generation. */
  modelId: 'gpt-image-2.5-flare';
}
/**
 * zurg schema for the GptImage25FlareRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage25FlareRequest: core.serialization.Schema<any, GptImage25FlareRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage25FlareRequestQuality).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage25FlareRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gptImage25FlareRequestResolution).optional(),
    background: core.serialization.lazy(() => gptImage25FlareRequestBackground).optional(),
  }) as unknown as core.serialization.Schema<any, GptImage25FlareRequest>;
export const gptImage25FlareRequestResponse = gptImage25FlareRequest;
export const gptImage25FlareRequestRequest = gptImage25FlareRequest;
