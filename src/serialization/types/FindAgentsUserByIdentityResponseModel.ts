import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  findAgentsUserByIdentityResponseModelRequest,
  findAgentsUserByIdentityResponseModelResponse,
} from '../../api/types/FindAgentsUserByIdentityResponseModel';

export const FindAgentsUserByIdentityResponseModel: core.serialization.Schema<
  FindAgentsUserByIdentityResponseModel.Raw,
  ElevenLabs.FindAgentsUserByIdentityResponseModel
> = findAgentsUserByIdentityResponseModelResponse;

export declare namespace FindAgentsUserByIdentityResponseModel {
  export interface Raw {
    user_id: string;
    identity_id: string;
  }
}
