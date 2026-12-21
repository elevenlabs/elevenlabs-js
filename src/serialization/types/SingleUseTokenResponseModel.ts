import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  singleUseTokenResponseModelRequest,
  singleUseTokenResponseModelResponse,
} from '../../api/types/SingleUseTokenResponseModel';

export const SingleUseTokenResponseModel: core.serialization.Schema<
  SingleUseTokenResponseModel.Raw,
  ElevenLabs.SingleUseTokenResponseModel
> = singleUseTokenResponseModelResponse;

export declare namespace SingleUseTokenResponseModel {
  export interface Raw {
    token: string;
  }
}
