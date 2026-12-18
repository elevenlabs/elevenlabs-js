import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumberTwilioResponseModelRequest,
  getPhoneNumberTwilioResponseModelResponse,
} from '../../api/types/GetPhoneNumberTwilioResponseModel';
import type { PhoneNumberAgentInfo } from './PhoneNumberAgentInfo';

export const GetPhoneNumberTwilioResponseModel: core.serialization.Schema<
  GetPhoneNumberTwilioResponseModel.Raw,
  ElevenLabs.GetPhoneNumberTwilioResponseModel
> = getPhoneNumberTwilioResponseModelResponse;

export declare namespace GetPhoneNumberTwilioResponseModel {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    phone_number_id: string;
    assigned_agent?: PhoneNumberAgentInfo.Raw | null;
  }
}
