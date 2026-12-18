import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentResponseModelPhoneNumbersItemRequest,
  getAgentResponseModelPhoneNumbersItemResponse,
} from '../../api/types/GetAgentResponseModelPhoneNumbersItem';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from './GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from './GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from './GetPhoneNumberTwilioResponseModel';

export const GetAgentResponseModelPhoneNumbersItem: core.serialization.Schema<
  GetAgentResponseModelPhoneNumbersItem.Raw,
  ElevenLabs.GetAgentResponseModelPhoneNumbersItem
> = getAgentResponseModelPhoneNumbersItemResponse;

export declare namespace GetAgentResponseModelPhoneNumbersItem {
  export type Raw =
    | GetAgentResponseModelPhoneNumbersItem.Twilio
    | GetAgentResponseModelPhoneNumbersItem.Exotel
    | GetAgentResponseModelPhoneNumbersItem.SipTrunk;

  export interface Twilio extends _GetPhoneNumberTwilioResponseModel.Raw {
    provider: 'twilio';
  }
  export interface Exotel extends _GetPhoneNumberExotelResponseModel.Raw {
    provider: 'exotel';
  }
  export interface SipTrunk extends _GetPhoneNumberSipTrunkResponseModel.Raw {
    provider: 'sip_trunk';
  }
}
