import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumberSipTrunkResponseModelRequest,
  getPhoneNumberSipTrunkResponseModelResponse,
} from '../../api/types/GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberInboundSipTrunkConfigResponseModel } from './GetPhoneNumberInboundSipTrunkConfigResponseModel';
import type { GetPhoneNumberOutboundSipTrunkConfigResponseModel } from './GetPhoneNumberOutboundSipTrunkConfigResponseModel';
import type { LivekitStackType } from './LivekitStackType';
import type { PhoneNumberAgentInfo } from './PhoneNumberAgentInfo';

export const GetPhoneNumberSipTrunkResponseModel: core.serialization.Schema<
  GetPhoneNumberSipTrunkResponseModel.Raw,
  ElevenLabs.GetPhoneNumberSipTrunkResponseModel
> = getPhoneNumberSipTrunkResponseModelResponse;

export declare namespace GetPhoneNumberSipTrunkResponseModel {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    phone_number_id: string;
    assigned_agent?: PhoneNumberAgentInfo.Raw | null;
    provider_config?: GetPhoneNumberOutboundSipTrunkConfigResponseModel.Raw | null;
    outbound_trunk?: GetPhoneNumberOutboundSipTrunkConfigResponseModel.Raw | null;
    inbound_trunk?: GetPhoneNumberInboundSipTrunkConfigResponseModel.Raw | null;
    livekit_stack: LivekitStackType.Raw;
    store_sip_messages?: boolean | null;
  }
}
