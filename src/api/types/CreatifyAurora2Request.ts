import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  CreatifyAurora2RequestModelId,
  creatifyAurora2RequestModelId,
} from './CreatifyAurora2RequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import { AudioReference, audioReference } from './AudioReference';
import {
  CreatifyAurora2RequestResolution,
  creatifyAurora2RequestResolution,
} from './CreatifyAurora2RequestResolution';

/**
 * Request body for the Creatify Aurora 2.0 lipsync video model.
 */
export interface CreatifyAurora2Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The model to use for the generation. */
  modelId: 'creatify-aurora-2';
  image: ImageReference;
  audio: AudioReference;
  /** The resolution of the output video. */
  resolution?: CreatifyAurora2RequestResolution;
}
/**
 * zurg schema for the CreatifyAurora2Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const creatifyAurora2Request: core.serialization.Schema<any, CreatifyAurora2Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    image: core.serialization.lazy(() => imageReference),
    audio: core.serialization.lazy(() => audioReference),
    resolution: core.serialization.lazy(() => creatifyAurora2RequestResolution).optional(),
  }) as unknown as core.serialization.Schema<any, CreatifyAurora2Request>;
export const creatifyAurora2RequestResponse = creatifyAurora2Request;
export const creatifyAurora2RequestRequest = creatifyAurora2Request;
