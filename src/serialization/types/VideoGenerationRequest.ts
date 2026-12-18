import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  videoGenerationRequestRequest,
  videoGenerationRequestResponse,
} from '../../api/types/VideoGenerationRequest';
import type { BytedanceSeedance25Request as _BytedanceSeedance25Request } from './BytedanceSeedance25Request';
import type { BytedanceSeedance2FastRequest as _BytedanceSeedance2FastRequest } from './BytedanceSeedance2FastRequest';
import type { BytedanceSeedance2MiniRequest as _BytedanceSeedance2MiniRequest } from './BytedanceSeedance2MiniRequest';
import type { BytedanceSeedance2Request as _BytedanceSeedance2Request } from './BytedanceSeedance2Request';
import type { CreatifyAurora2Request as _CreatifyAurora2Request } from './CreatifyAurora2Request';
import type { CreatifyAuroraRequest as _CreatifyAuroraRequest } from './CreatifyAuroraRequest';
import type { Veo31FastRequest as _Veo31FastRequest } from './Veo31FastRequest';
import type { Veo31Request as _Veo31Request } from './Veo31Request';

export const VideoGenerationRequest: core.serialization.Schema<
  VideoGenerationRequest.Raw,
  ElevenLabs.VideoGenerationRequest
> = videoGenerationRequestResponse;

export declare namespace VideoGenerationRequest {
  export type Raw =
    | VideoGenerationRequest.CreatifyAurora
    | VideoGenerationRequest.CreatifyAurora2
    | VideoGenerationRequest.Veo31Generate001
    | VideoGenerationRequest.Veo31FastGenerate001
    | VideoGenerationRequest.BytedanceSeedanceV2
    | VideoGenerationRequest.BytedanceSeedanceV2Fast
    | VideoGenerationRequest.BytedanceSeedanceV2Mini
    | VideoGenerationRequest.BytedanceSeedanceV25;

  export interface CreatifyAurora extends _CreatifyAuroraRequest.Raw {
    model_id: 'creatify-aurora';
  }
  export interface CreatifyAurora2 extends _CreatifyAurora2Request.Raw {
    model_id: 'creatify-aurora-2';
  }
  export interface Veo31Generate001 extends _Veo31Request.Raw {
    model_id: 'veo-3.1-generate-001';
  }
  export interface Veo31FastGenerate001 extends _Veo31FastRequest.Raw {
    model_id: 'veo-3.1-fast-generate-001';
  }
  export interface BytedanceSeedanceV2 extends _BytedanceSeedance2Request.Raw {
    model_id: 'bytedance-seedance-v2';
  }
  export interface BytedanceSeedanceV2Fast extends _BytedanceSeedance2FastRequest.Raw {
    model_id: 'bytedance-seedance-v2-fast';
  }
  export interface BytedanceSeedanceV2Mini extends _BytedanceSeedance2MiniRequest.Raw {
    model_id: 'bytedance-seedance-v2-mini';
  }
  export interface BytedanceSeedanceV25 extends _BytedanceSeedance25Request.Raw {
    model_id: 'bytedance-seedance-v2.5';
  }
}
