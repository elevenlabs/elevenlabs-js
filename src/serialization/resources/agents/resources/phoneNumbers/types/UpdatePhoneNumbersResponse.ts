import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updatePhoneNumbersResponseRequest,
  updatePhoneNumbersResponseResponse,
} from '../../../../../../api/resources/agents/resources/phoneNumbers/types/UpdatePhoneNumbersResponse';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from '../../../../../types/GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from '../../../../../types/GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from '../../../../../types/GetPhoneNumberTwilioResponseModel';

export const UpdatePhoneNumbersResponse: core.serialization.Schema<
  UpdatePhoneNumbersResponse.Raw,
  ElevenLabs.agents.phoneNumbers.UpdatePhoneNumbersResponse
> = updatePhoneNumbersResponseResponse;

export declare namespace UpdatePhoneNumbersResponse {
  export type Raw =
    | UpdatePhoneNumbersResponse.Twilio
    | UpdatePhoneNumbersResponse.Exotel
    | UpdatePhoneNumbersResponse.SipTrunk;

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
