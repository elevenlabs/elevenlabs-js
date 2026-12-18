import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  getPhoneNumbersResponseRequest,
  getPhoneNumbersResponseResponse,
} from '../../../../../../api/resources/agents/resources/phoneNumbers/types/GetPhoneNumbersResponse';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from '../../../../../types/GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from '../../../../../types/GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from '../../../../../types/GetPhoneNumberTwilioResponseModel';

export const GetPhoneNumbersResponse: core.serialization.Schema<
  GetPhoneNumbersResponse.Raw,
  ElevenLabs.agents.phoneNumbers.GetPhoneNumbersResponse
> = getPhoneNumbersResponseResponse;

export declare namespace GetPhoneNumbersResponse {
  export type Raw =
    | GetPhoneNumbersResponse.Twilio
    | GetPhoneNumbersResponse.Exotel
    | GetPhoneNumbersResponse.SipTrunk;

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
