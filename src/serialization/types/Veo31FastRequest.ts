import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  veo31FastRequestRequest,
  veo31FastRequestResponse,
} from '../../api/types/Veo31FastRequest';
import type { ImageReference } from './ImageReference';
import type { Veo31FastRequestAspectRatio } from './Veo31FastRequestAspectRatio';
import type { Veo31FastRequestDurationSecs } from './Veo31FastRequestDurationSecs';
import type { Veo31FastRequestModelId } from './Veo31FastRequestModelId';
import type { Veo31FastRequestResolution } from './Veo31FastRequestResolution';
import type { VeoImageReference } from './VeoImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Veo31FastRequest: core.serialization.Schema<
  Veo31FastRequest.Raw,
  ElevenLabs.Veo31FastRequest
> = veo31FastRequestResponse as unknown as core.serialization.Schema<
  Veo31FastRequest.Raw,
  ElevenLabs.Veo31FastRequest
>;

export declare namespace Veo31FastRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    negative_prompt?: string | null;
    seed?: number | null;
    enhance_prompt?: boolean | null;
    duration_secs?: Veo31FastRequestDurationSecs.Raw | null;
    aspect_ratio?: Veo31FastRequestAspectRatio.Raw | null;
    resolution?: Veo31FastRequestResolution.Raw | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: VeoImageReference.Raw[] | null;
    model_id: Veo31FastRequestModelId.Raw;
  }
}
