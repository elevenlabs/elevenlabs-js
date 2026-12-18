import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumberInboundSipTrunkConfigResponseModelRequest,
  getPhoneNumberInboundSipTrunkConfigResponseModelResponse,
} from '../../api/types/GetPhoneNumberInboundSipTrunkConfigResponseModel';
import type { SipMediaEncryptionEnum } from './SipMediaEncryptionEnum';

export const GetPhoneNumberInboundSipTrunkConfigResponseModel: core.serialization.Schema<
  GetPhoneNumberInboundSipTrunkConfigResponseModel.Raw,
  ElevenLabs.GetPhoneNumberInboundSipTrunkConfigResponseModel
> = getPhoneNumberInboundSipTrunkConfigResponseModelResponse;

export declare namespace GetPhoneNumberInboundSipTrunkConfigResponseModel {
  export interface Raw {
    allowed_addresses: string[];
    allowed_numbers: string[] | null;
    media_encryption: SipMediaEncryptionEnum.Raw;
    has_auth_credentials: boolean;
    username?: string | null;
    remote_domains?: string[] | null;
    attributes_to_headers?: Record<string, string> | null;
  }
}
