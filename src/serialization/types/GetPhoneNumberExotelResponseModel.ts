import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumberExotelResponseModelRequest,
  getPhoneNumberExotelResponseModelResponse,
} from '../../api/types/GetPhoneNumberExotelResponseModel';
import type { PhoneNumberAgentInfo } from './PhoneNumberAgentInfo';

export const GetPhoneNumberExotelResponseModel: core.serialization.Schema<
  GetPhoneNumberExotelResponseModel.Raw,
  ElevenLabs.GetPhoneNumberExotelResponseModel
> = getPhoneNumberExotelResponseModelResponse;

export declare namespace GetPhoneNumberExotelResponseModel {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    phone_number_id: string;
    assigned_agent?: PhoneNumberAgentInfo.Raw | null;
  }
}
