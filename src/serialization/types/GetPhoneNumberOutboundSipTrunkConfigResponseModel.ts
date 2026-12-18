import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumberOutboundSipTrunkConfigResponseModelRequest,
  getPhoneNumberOutboundSipTrunkConfigResponseModelResponse,
} from '../../api/types/GetPhoneNumberOutboundSipTrunkConfigResponseModel';
import type { MediaCodec } from './MediaCodec';
import type { SipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import type { SipTrunkTransportEnum } from './SipTrunkTransportEnum';

export const GetPhoneNumberOutboundSipTrunkConfigResponseModel: core.serialization.Schema<
  GetPhoneNumberOutboundSipTrunkConfigResponseModel.Raw,
  ElevenLabs.GetPhoneNumberOutboundSipTrunkConfigResponseModel
> = getPhoneNumberOutboundSipTrunkConfigResponseModelResponse;

export declare namespace GetPhoneNumberOutboundSipTrunkConfigResponseModel {
  export interface Raw {
    address: string;
    transport: SipTrunkTransportEnum.Raw;
    media_encryption: SipMediaEncryptionEnum.Raw;
    headers?: Record<string, string> | null;
    attributes_to_headers?: Record<string, string> | null;
    has_auth_credentials: boolean;
    username?: string | null;
    has_outbound_trunk?: boolean | null;
    enabled_codecs?: MediaCodec.Raw[] | null;
  }
}
