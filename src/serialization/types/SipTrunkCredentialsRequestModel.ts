import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTrunkCredentialsRequestModelRequest,
  sipTrunkCredentialsRequestModelResponse,
} from '../../api/types/SipTrunkCredentialsRequestModel';

export const SipTrunkCredentialsRequestModel: core.serialization.Schema<
  SipTrunkCredentialsRequestModel.Raw,
  ElevenLabs.SipTrunkCredentialsRequestModel
> = sipTrunkCredentialsRequestModelResponse;

export declare namespace SipTrunkCredentialsRequestModel {
  export interface Raw {
    username: string;
    password?: string | null;
  }
}
