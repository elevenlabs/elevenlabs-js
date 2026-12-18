import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31RequestRequest, veo31RequestResponse } from '../../api/types/Veo31Request';
import type { ImageReference } from './ImageReference';
import type { Veo31RequestAspectRatio } from './Veo31RequestAspectRatio';
import type { Veo31RequestDurationSecs } from './Veo31RequestDurationSecs';
import type { Veo31RequestModelId } from './Veo31RequestModelId';
import type { Veo31RequestResolution } from './Veo31RequestResolution';
import type { VeoImageReference } from './VeoImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Veo31Request: core.serialization.Schema<Veo31Request.Raw, ElevenLabs.Veo31Request> =
  veo31RequestResponse as unknown as core.serialization.Schema<
    Veo31Request.Raw,
    ElevenLabs.Veo31Request
  >;

export declare namespace Veo31Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    negative_prompt?: string | null;
    seed?: number | null;
    enhance_prompt?: boolean | null;
    duration_secs?: Veo31RequestDurationSecs.Raw | null;
    aspect_ratio?: Veo31RequestAspectRatio.Raw | null;
    resolution?: Veo31RequestResolution.Raw | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: VeoImageReference.Raw[] | null;
    model_id: Veo31RequestModelId.Raw;
  }
}
