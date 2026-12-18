import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import {
  GptImage26FlareRequestQuality,
  gptImage26FlareRequestQuality,
} from './GptImage26FlareRequestQuality';
import {
  GptImage26FlareRequestAspectRatio,
  gptImage26FlareRequestAspectRatio,
} from './GptImage26FlareRequestAspectRatio';
import {
  GptImage26FlareRequestResolution,
  gptImage26FlareRequestResolution,
} from './GptImage26FlareRequestResolution';
import {
  GptImage26FlareRequestBackground,
  gptImage26FlareRequestBackground,
} from './GptImage26FlareRequestBackground';
import {
  GptImage26FlareRequestModelId,
  gptImage26FlareRequestModelId,
} from './GptImage26FlareRequestModelId';

/**
 * Request body for the OpenAI GPT Image 2.6 Flare model.
 */
export interface GptImage26FlareRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage26FlareRequestQuality;
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: GptImage26FlareRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: GptImage26FlareRequestResolution;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage26FlareRequestBackground;
  /** The model to use for the generation. */
  modelId: 'gpt-image-2.6-flare';
}
/**
 * zurg schema for the GptImage26FlareRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage26FlareRequest: core.serialization.Schema<any, GptImage26FlareRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage26FlareRequestQuality).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage26FlareRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gptImage26FlareRequestResolution).optional(),
    background: core.serialization.lazy(() => gptImage26FlareRequestBackground).optional(),
  }) as unknown as core.serialization.Schema<any, GptImage26FlareRequest>;
export const gptImage26FlareRequestResponse = gptImage26FlareRequest;
export const gptImage26FlareRequestRequest = gptImage26FlareRequest;
