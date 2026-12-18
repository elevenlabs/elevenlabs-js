import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  CreatifyAuroraRequestModelId,
  creatifyAuroraRequestModelId,
} from './CreatifyAuroraRequestModelId';
import { ImageReference, imageReference } from './ImageReference';
import { AudioReference, audioReference } from './AudioReference';
import {
  CreatifyAuroraRequestResolution,
  creatifyAuroraRequestResolution,
} from './CreatifyAuroraRequestResolution';

/**
 * Request body for the Creatify Aurora lipsync video model.
 */
export interface CreatifyAuroraRequest {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The model to use for the generation. */
  modelId: 'creatify-aurora';
  image: ImageReference;
  audio: AudioReference;
  /** The resolution of the output video. */
  resolution?: CreatifyAuroraRequestResolution;
  /** How strongly the generation adheres to the input image. Omit to use the model's default. */
  guidanceScale?: number;
  /** How strongly the lip movements adhere to the audio. Omit to use the model's default. */
  audioGuidanceScale?: number;
}
/**
 * zurg schema for the CreatifyAuroraRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const creatifyAuroraRequest: core.serialization.Schema<any, CreatifyAuroraRequest> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    image: core.serialization.lazy(() => imageReference),
    audio: core.serialization.lazy(() => audioReference),
    resolution: core.serialization.lazy(() => creatifyAuroraRequestResolution).optional(),
    guidanceScale: core.serialization.property(
      'guidance_scale',
      core.serialization.number().optional(),
    ),
    audioGuidanceScale: core.serialization.property(
      'audio_guidance_scale',
      core.serialization.number().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, CreatifyAuroraRequest>;
export const creatifyAuroraRequestResponse = creatifyAuroraRequest;
export const creatifyAuroraRequestRequest = creatifyAuroraRequest;
