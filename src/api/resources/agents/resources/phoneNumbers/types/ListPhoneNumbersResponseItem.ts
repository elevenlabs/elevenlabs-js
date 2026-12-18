import * as core from '../../../../../../core';
import {
  GetPhoneNumberTwilioResponseModel as _GetPhoneNumberTwilioResponseModel,
  getPhoneNumberTwilioResponseModel,
} from '../../../../../types/GetPhoneNumberTwilioResponseModel';
import {
  GetPhoneNumberExotelResponseModel as _GetPhoneNumberExotelResponseModel,
  getPhoneNumberExotelResponseModel,
} from '../../../../../types/GetPhoneNumberExotelResponseModel';
import {
  GetPhoneNumberSipTrunkResponseModel as _GetPhoneNumberSipTrunkResponseModel,
  getPhoneNumberSipTrunkResponseModel,
} from '../../../../../types/GetPhoneNumberSipTrunkResponseModel';

export type ListPhoneNumbersResponseItem =
  | ListPhoneNumbersResponseItem.Twilio
  | ListPhoneNumbersResponseItem.Exotel
  | ListPhoneNumbersResponseItem.SipTrunk;

export namespace ListPhoneNumbersResponseItem {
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

export const listPhoneNumbersResponseItem: core.serialization.Schema<
  any,
  ListPhoneNumbersResponseItem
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
export const listPhoneNumbersResponseItemResponse = listPhoneNumbersResponseItem;
export const listPhoneNumbersResponseItemRequest = listPhoneNumbersResponseItem;
