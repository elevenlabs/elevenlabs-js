import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  internalSamplingConfigResponseModelRequest,
  internalSamplingConfigResponseModelResponse,
} from '../../api/types/InternalSamplingConfigResponseModel';

export const InternalSamplingConfigResponseModel: core.serialization.Schema<
  InternalSamplingConfigResponseModel.Raw,
  ElevenLabs.InternalSamplingConfigResponseModel
> = internalSamplingConfigResponseModelResponse;

export declare namespace InternalSamplingConfigResponseModel {
  export interface Raw {
    focus?: number | null;
    similarity?: number | null;
    stability?: number | null;
  }
}
