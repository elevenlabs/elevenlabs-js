import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mergePreviewResponseModelPhoneNumbersItemRequest,
  mergePreviewResponseModelPhoneNumbersItemResponse,
} from '../../api/types/MergePreviewResponseModelPhoneNumbersItem';
import type { GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel } from './GetPhoneNumberExotelResponseModel';
import type { GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel } from './GetPhoneNumberSipTrunkResponseModel';
import type { GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel } from './GetPhoneNumberTwilioResponseModel';

export const MergePreviewResponseModelPhoneNumbersItem: core.serialization.Schema<
  MergePreviewResponseModelPhoneNumbersItem.Raw,
  ElevenLabs.MergePreviewResponseModelPhoneNumbersItem
> = mergePreviewResponseModelPhoneNumbersItemResponse;

export declare namespace MergePreviewResponseModelPhoneNumbersItem {
  export type Raw =
    | MergePreviewResponseModelPhoneNumbersItem.Twilio
    | MergePreviewResponseModelPhoneNumbersItem.Exotel
    | MergePreviewResponseModelPhoneNumbersItem.SipTrunk;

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
