import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  outboundSipTrunkConfigRequestModelRequest,
  outboundSipTrunkConfigRequestModelResponse,
} from '../../api/types/OutboundSipTrunkConfigRequestModel';
import type { MediaCodec } from './MediaCodec';
import type { SipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import type { SipTrunkCredentialsRequestModel } from './SipTrunkCredentialsRequestModel';
import type { SipTrunkTransportEnum } from './SipTrunkTransportEnum';

export const OutboundSipTrunkConfigRequestModel: core.serialization.Schema<
  OutboundSipTrunkConfigRequestModel.Raw,
  ElevenLabs.OutboundSipTrunkConfigRequestModel
> = outboundSipTrunkConfigRequestModelResponse;

export declare namespace OutboundSipTrunkConfigRequestModel {
  export interface Raw {
    address: string;
    transport?: SipTrunkTransportEnum.Raw | null;
    media_encryption?: SipMediaEncryptionEnum.Raw | null;
    headers?: Record<string, string> | null;
    attributes_to_headers?: Record<string, string> | null;
    credentials?: SipTrunkCredentialsRequestModel.Raw | null;
    enabled_codecs?: MediaCodec.Raw[] | null;
  }
}
