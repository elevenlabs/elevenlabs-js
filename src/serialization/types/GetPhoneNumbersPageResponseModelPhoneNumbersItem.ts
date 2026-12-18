import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumbersPageResponseModelPhoneNumbersItemRequest,
  getPhoneNumbersPageResponseModelPhoneNumbersItemResponse,
} from '../../api/types/GetPhoneNumbersPageResponseModelPhoneNumbersItem';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from './GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from './GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from './GetPhoneNumberTwilioResponseModel';

export const GetPhoneNumbersPageResponseModelPhoneNumbersItem: core.serialization.Schema<
  GetPhoneNumbersPageResponseModelPhoneNumbersItem.Raw,
  ElevenLabs.GetPhoneNumbersPageResponseModelPhoneNumbersItem
> = getPhoneNumbersPageResponseModelPhoneNumbersItemResponse;

export declare namespace GetPhoneNumbersPageResponseModelPhoneNumbersItem {
  export type Raw =
    | GetPhoneNumbersPageResponseModelPhoneNumbersItem.Twilio
    | GetPhoneNumbersPageResponseModelPhoneNumbersItem.Exotel
    | GetPhoneNumbersPageResponseModelPhoneNumbersItem.SipTrunk;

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
