import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import { ImageReference, imageReference } from './ImageReference';
import {
  BytedanceSeedream5ProRequestAspectRatio,
  bytedanceSeedream5ProRequestAspectRatio,
} from './BytedanceSeedream5ProRequestAspectRatio';
import {
  BytedanceSeedream5ProRequestModelId,
  bytedanceSeedream5ProRequestModelId,
} from './BytedanceSeedream5ProRequestModelId';
import {
  BytedanceSeedream5ProRequestResolution,
  bytedanceSeedream5ProRequestResolution,
} from './BytedanceSeedream5ProRequestResolution';

/**
 * Request body for the ByteDance Seedream 5.0 Pro image model.

ByteDance models are disabled by default and require explicit approval
before use. Contact support to request access.
 */
export interface BytedanceSeedream5ProRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** A text description of the image to generate. */
  prompt: string;
  /** Up to 10 reference images to edit or draw from. */
  images?: ImageReference[];
  /** The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs. */
  aspectRatio?: BytedanceSeedream5ProRequestAspectRatio;
  /** A seed for reproducible generation: the same seed and inputs give similar output across generations. Omit for random. */
  seed?: number;
  /** The model to use for the generation. */
  modelId: 'bytedance-seedream-5-pro';
  /** The resolution of the output image. */
  resolution?: BytedanceSeedream5ProRequestResolution;
}
/**
 * zurg schema for the BytedanceSeedream5ProRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bytedanceSeedream5ProRequest: core.serialization.Schema<
  any,
  BytedanceSeedream5ProRequest
> = core.serialization.object({
  webhook: core.serialization.lazy(() => webhookTarget).optional(),
  prompt: core.serialization.string(),
  images: core.serialization.list(core.serialization.lazy(() => imageReference)).optional(),
  aspectRatio: core.serialization.property(
    'aspect_ratio',
    core.serialization.lazy(() => bytedanceSeedream5ProRequestAspectRatio).optional(),
  ),
  seed: core.serialization.number().optional(),
  resolution: core.serialization.lazy(() => bytedanceSeedream5ProRequestResolution).optional(),
}) as unknown as core.serialization.Schema<any, BytedanceSeedream5ProRequest>;
export const bytedanceSeedream5ProRequestResponse = bytedanceSeedream5ProRequest;
export const bytedanceSeedream5ProRequestRequest = bytedanceSeedream5ProRequest;
