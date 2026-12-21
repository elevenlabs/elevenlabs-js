import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  listPhoneNumbersResponseItemRequest,
  listPhoneNumbersResponseItemResponse,
} from '../../../../../../api/resources/agents/resources/phoneNumbers/types/ListPhoneNumbersResponseItem';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from '../../../../../types/GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from '../../../../../types/GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from '../../../../../types/GetPhoneNumberTwilioResponseModel';

export const ListPhoneNumbersResponseItem: core.serialization.Schema<
  ListPhoneNumbersResponseItem.Raw,
  ElevenLabs.agents.phoneNumbers.ListPhoneNumbersResponseItem
> = listPhoneNumbersResponseItemResponse;

export declare namespace ListPhoneNumbersResponseItem {
  export type Raw =
    | ListPhoneNumbersResponseItem.Twilio
    | ListPhoneNumbersResponseItem.Exotel
    | ListPhoneNumbersResponseItem.SipTrunk;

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
