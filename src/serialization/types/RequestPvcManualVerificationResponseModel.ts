import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  requestPvcManualVerificationResponseModelRequest,
  requestPvcManualVerificationResponseModelResponse,
} from '../../api/types/RequestPvcManualVerificationResponseModel';

export const RequestPvcManualVerificationResponseModel: core.serialization.Schema<
  RequestPvcManualVerificationResponseModel.Raw,
  ElevenLabs.RequestPvcManualVerificationResponseModel
> = requestPvcManualVerificationResponseModelResponse;

export declare namespace RequestPvcManualVerificationResponseModel {
  export interface Raw {
    status: string;
  }
}
