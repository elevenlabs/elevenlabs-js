import * as core from '../../core';
import {
  GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel,
  getPhoneNumberTwilioResponseModel,
} from './GetPhoneNumberTwilioResponseModel';
import {
  GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel,
  getPhoneNumberExotelResponseModel,
} from './GetPhoneNumberExotelResponseModel';
import {
  GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel,
  getPhoneNumberSipTrunkResponseModel,
} from './GetPhoneNumberSipTrunkResponseModel';

export type GetPhoneNumbersPageResponseModelPhoneNumbersItem =
  | GetPhoneNumbersPageResponseModelPhoneNumbersItem.Twilio
  | GetPhoneNumbersPageResponseModelPhoneNumbersItem.Exotel
  | GetPhoneNumbersPageResponseModelPhoneNumbersItem.SipTrunk;

export namespace GetPhoneNumbersPageResponseModelPhoneNumbersItem {
  export interface Twilio extends _GetPhoneNumberTwilioResponseModel {
    provider: 'twilio';
  }
  export interface Exotel extends _GetPhoneNumberExotelResponseModel {
    provider: 'exotel';
  }
  export interface SipTrunk extends _GetPhoneNumberSipTrunkResponseModel {
    provider: 'sip_trunk';
  }
}

export const getPhoneNumbersPageResponseModelPhoneNumbersItem: core.serialization.Schema<
  any,
  GetPhoneNumbersPageResponseModelPhoneNumbersItem
> = core.serialization.union(core.serialization.discriminant('provider', 'provider'), {
  twilio: core.serialization.lazyObject(
    () => getPhoneNumberTwilioResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exotel: core.serialization.lazyObject(
    () => getPhoneNumberExotelResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_trunk: core.serialization.lazyObject(
    () =>
      getPhoneNumberSipTrunkResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getPhoneNumbersPageResponseModelPhoneNumbersItemResponse =
  getPhoneNumbersPageResponseModelPhoneNumbersItem;
export const getPhoneNumbersPageResponseModelPhoneNumbersItemRequest =
  getPhoneNumbersPageResponseModelPhoneNumbersItem;
