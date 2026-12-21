import * as core from '../../core';
import {
  CreatifyAuroraRequest as _CreatifyAuroraRequest,
  creatifyAuroraRequest,
} from './CreatifyAuroraRequest';
import {
  CreatifyAurora2Request as _CreatifyAurora2Request,
  creatifyAurora2Request,
} from './CreatifyAurora2Request';
import { Veo31Request as _Veo31Request, veo31Request } from './Veo31Request';
import { Veo31FastRequest as _Veo31FastRequest, veo31FastRequest } from './Veo31FastRequest';
import {
  BytedanceSeedance2Request as _BytedanceSeedance2Request,
  bytedanceSeedance2Request,
} from './BytedanceSeedance2Request';
import {
  BytedanceSeedance2FastRequest as _BytedanceSeedance2FastRequest,
  bytedanceSeedance2FastRequest,
} from './BytedanceSeedance2FastRequest';
import {
  BytedanceSeedance2MiniRequest as _BytedanceSeedance2MiniRequest,
  bytedanceSeedance2MiniRequest,
} from './BytedanceSeedance2MiniRequest';
import {
  BytedanceSeedance25Request as _BytedanceSeedance25Request,
  bytedanceSeedance25Request,
} from './BytedanceSeedance25Request';

export type VideoGenerationRequest =
  | VideoGenerationRequest.CreatifyAurora
  | VideoGenerationRequest.CreatifyAurora2
  | VideoGenerationRequest.Veo31Generate001
  | VideoGenerationRequest.Veo31FastGenerate001
  | VideoGenerationRequest.BytedanceSeedanceV2
  | VideoGenerationRequest.BytedanceSeedanceV2Fast
  | VideoGenerationRequest.BytedanceSeedanceV2Mini
  | VideoGenerationRequest.BytedanceSeedanceV25;

export namespace VideoGenerationRequest {
  export interface CreatifyAurora extends _CreatifyAuroraRequest {
    modelId: 'creatify-aurora';
  }
  export interface CreatifyAurora2 extends _CreatifyAurora2Request {
    modelId: 'creatify-aurora-2';
  }
  export interface Veo31Generate001 extends _Veo31Request {
    modelId: 'veo-3.1-generate-001';
  }
  export interface Veo31FastGenerate001 extends _Veo31FastRequest {
    modelId: 'veo-3.1-fast-generate-001';
  }
  export interface BytedanceSeedanceV2 extends _BytedanceSeedance2Request {
    modelId: 'bytedance-seedance-v2';
  }
  export interface BytedanceSeedanceV2Fast extends _BytedanceSeedance2FastRequest {
    modelId: 'bytedance-seedance-v2-fast';
  }
  export interface BytedanceSeedanceV2Mini extends _BytedanceSeedance2MiniRequest {
    modelId: 'bytedance-seedance-v2-mini';
  }
  export interface BytedanceSeedanceV25 extends _BytedanceSeedance25Request {
    modelId: 'bytedance-seedance-v2.5';
  }
}

export const videoGenerationRequest: core.serialization.Schema<any, VideoGenerationRequest> =
  core.serialization.union(core.serialization.discriminant('modelId', 'model_id'), {
    'creatify-aurora': core.serialization.lazyObject(
      () => creatifyAuroraRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'creatify-aurora-2': core.serialization.lazyObject(
      () => creatifyAurora2Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'veo-3.1-generate-001': core.serialization.lazyObject(
      () => veo31Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'veo-3.1-fast-generate-001': core.serialization.lazyObject(
      () => veo31FastRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedance-v2': core.serialization.lazyObject(
      () => bytedanceSeedance2Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedance-v2-fast': core.serialization.lazyObject(
      () => bytedanceSeedance2FastRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedance-v2-mini': core.serialization.lazyObject(
      () => bytedanceSeedance2MiniRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedance-v2.5': core.serialization.lazyObject(
      () => bytedanceSeedance25Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const videoGenerationRequestResponse = videoGenerationRequest;
export const videoGenerationRequestRequest = videoGenerationRequest;
