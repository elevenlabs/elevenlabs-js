import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import {
  GptImage25SunburstRequestQuality,
  gptImage25SunburstRequestQuality,
} from './GptImage25SunburstRequestQuality';
import {
  GptImage25SunburstRequestAspectRatio,
  gptImage25SunburstRequestAspectRatio,
} from './GptImage25SunburstRequestAspectRatio';
import {
  GptImage25SunburstRequestResolution,
  gptImage25SunburstRequestResolution,
} from './GptImage25SunburstRequestResolution';
import {
  GptImage25SunburstRequestBackground,
  gptImage25SunburstRequestBackground,
} from './GptImage25SunburstRequestBackground';
import {
  GptImage25SunburstRequestModelId,
  gptImage25SunburstRequestModelId,
} from './GptImage25SunburstRequestModelId';

/**
 * Request body for the OpenAI GPT Image 2.5 Sunburst model.
 */
export interface GptImage25SunburstRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage25SunburstRequestQuality;
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: GptImage25SunburstRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: GptImage25SunburstRequestResolution;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage25SunburstRequestBackground;
  /** The model to use for the generation. */
  modelId: 'gpt-image-2.5-sunburst';
}
/**
 * zurg schema for the GptImage25SunburstRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage25SunburstRequest: core.serialization.Schema<any, GptImage25SunburstRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage25SunburstRequestQuality).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage25SunburstRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gptImage25SunburstRequestResolution).optional(),
    background: core.serialization.lazy(() => gptImage25SunburstRequestBackground).optional(),
  }) as unknown as core.serialization.Schema<any, GptImage25SunburstRequest>;
export const gptImage25SunburstRequestResponse = gptImage25SunburstRequest;
export const gptImage25SunburstRequestRequest = gptImage25SunburstRequest;
