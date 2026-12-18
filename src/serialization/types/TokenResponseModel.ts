import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  tokenResponseModelRequest,
  tokenResponseModelResponse,
} from '../../api/types/TokenResponseModel';

export const TokenResponseModel: core.serialization.Schema<
  TokenResponseModel.Raw,
  ElevenLabs.TokenResponseModel
> = tokenResponseModelResponse;

export declare namespace TokenResponseModel {
  export interface Raw {
    token: string;
    conversation_id: string;
  }
}
