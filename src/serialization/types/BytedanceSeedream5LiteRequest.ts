import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedream5LiteRequestRequest,
  bytedanceSeedream5LiteRequestResponse,
} from '../../api/types/BytedanceSeedream5LiteRequest';
import type { BytedanceSeedream5LiteRequestAspectRatio } from './BytedanceSeedream5LiteRequestAspectRatio';
import type { BytedanceSeedream5LiteRequestModelId } from './BytedanceSeedream5LiteRequestModelId';
import type { BytedanceSeedream5LiteRequestResolution } from './BytedanceSeedream5LiteRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedream5LiteRequest: core.serialization.Schema<
  BytedanceSeedream5LiteRequest.Raw,
  ElevenLabs.BytedanceSeedream5LiteRequest
> = bytedanceSeedream5LiteRequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedream5LiteRequest.Raw,
  ElevenLabs.BytedanceSeedream5LiteRequest
>;

export declare namespace BytedanceSeedream5LiteRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: BytedanceSeedream5LiteRequestAspectRatio.Raw | null;
    seed?: number | null;
    model_id: BytedanceSeedream5LiteRequestModelId.Raw;
    resolution?: BytedanceSeedream5LiteRequestResolution.Raw | null;
  }
}
