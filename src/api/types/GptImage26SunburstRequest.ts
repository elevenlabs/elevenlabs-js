import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import {
  GptImage26SunburstRequestQuality,
  gptImage26SunburstRequestQuality,
} from './GptImage26SunburstRequestQuality';
import {
  GptImage26SunburstRequestAspectRatio,
  gptImage26SunburstRequestAspectRatio,
} from './GptImage26SunburstRequestAspectRatio';
import {
  GptImage26SunburstRequestResolution,
  gptImage26SunburstRequestResolution,
} from './GptImage26SunburstRequestResolution';
import {
  GptImage26SunburstRequestBackground,
  gptImage26SunburstRequestBackground,
} from './GptImage26SunburstRequestBackground';
import {
  GptImage26SunburstRequestModelId,
  gptImage26SunburstRequestModelId,
} from './GptImage26SunburstRequestModelId';

/**
 * Request body for the OpenAI GPT Image 2.6 Sunburst model.
 */
export interface GptImage26SunburstRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** An image whose fully transparent areas mark where the first reference image may be edited; requires `images`. */
  mask?: ImageReference;
  /** The quality of the output image. */
  quality?: GptImage26SunburstRequestQuality;
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: GptImage26SunburstRequestAspectRatio;
  /** The resolution of the output image. */
  resolution?: GptImage26SunburstRequestResolution;
  /** The background of the output image. With `auto`, the model picks the background that suits the image. */
  background?: GptImage26SunburstRequestBackground;
  /** The model to use for the generation. */
  modelId: 'gpt-image-2.6-sunburst';
}
/**
 * zurg schema for the GptImage26SunburstRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const gptImage26SunburstRequest: core.serialization.Schema<any, GptImage26SunburstRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    prompt: core.serialization.string(),
    images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
    mask: core.serialization.lazy(() => imageReference).optional(),
    quality: core.serialization.lazy(() => gptImage26SunburstRequestQuality).optional(),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => gptImage26SunburstRequestAspectRatio).optional(),
    ),
    resolution: core.serialization.lazy(() => gptImage26SunburstRequestResolution).optional(),
    background: core.serialization.lazy(() => gptImage26SunburstRequestBackground).optional(),
  }) as unknown as core.serialization.Schema<any, GptImage26SunburstRequest>;
export const gptImage26SunburstRequestResponse = gptImage26SunburstRequest;
export const gptImage26SunburstRequestRequest = gptImage26SunburstRequest;
