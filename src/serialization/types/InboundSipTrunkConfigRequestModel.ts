import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  inboundSipTrunkConfigRequestModelRequest,
  inboundSipTrunkConfigRequestModelResponse,
} from '../../api/types/InboundSipTrunkConfigRequestModel';
import type { SipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import type { SipTrunkCredentialsRequestModel } from './SipTrunkCredentialsRequestModel';

export const InboundSipTrunkConfigRequestModel: core.serialization.Schema<
  InboundSipTrunkConfigRequestModel.Raw,
  ElevenLabs.InboundSipTrunkConfigRequestModel
> = inboundSipTrunkConfigRequestModelResponse;

export declare namespace InboundSipTrunkConfigRequestModel {
  export interface Raw {
    allowed_addresses?: string[] | null;
    allowed_numbers?: string[] | null;
    media_encryption?: SipMediaEncryptionEnum.Raw | null;
    credentials?: SipTrunkCredentialsRequestModel.Raw | null;
    remote_domains?: string[] | null;
    attributes_to_headers?: Record<string, string> | null;
  }
}
