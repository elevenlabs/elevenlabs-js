import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedream5ProRequestRequest,
  bytedanceSeedream5ProRequestResponse,
} from '../../api/types/BytedanceSeedream5ProRequest';
import type { BytedanceSeedream5ProRequestAspectRatio } from './BytedanceSeedream5ProRequestAspectRatio';
import type { BytedanceSeedream5ProRequestModelId } from './BytedanceSeedream5ProRequestModelId';
import type { BytedanceSeedream5ProRequestResolution } from './BytedanceSeedream5ProRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedream5ProRequest: core.serialization.Schema<
  BytedanceSeedream5ProRequest.Raw,
  ElevenLabs.BytedanceSeedream5ProRequest
> = bytedanceSeedream5ProRequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedream5ProRequest.Raw,
  ElevenLabs.BytedanceSeedream5ProRequest
>;

export declare namespace BytedanceSeedream5ProRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: BytedanceSeedream5ProRequestAspectRatio.Raw | null;
    seed?: number | null;
    model_id: BytedanceSeedream5ProRequestModelId.Raw;
    resolution?: BytedanceSeedream5ProRequestResolution.Raw | null;
  }
}
