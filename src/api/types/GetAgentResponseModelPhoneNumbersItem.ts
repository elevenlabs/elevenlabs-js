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

export type GetAgentResponseModelPhoneNumbersItem =
  | GetAgentResponseModelPhoneNumbersItem.Twilio
  | GetAgentResponseModelPhoneNumbersItem.Exotel
  | GetAgentResponseModelPhoneNumbersItem.SipTrunk;

export namespace GetAgentResponseModelPhoneNumbersItem {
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

export const getAgentResponseModelPhoneNumbersItem: core.serialization.Schema<
  any,
  GetAgentResponseModelPhoneNumbersItem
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
export const getAgentResponseModelPhoneNumbersItemResponse = getAgentResponseModelPhoneNumbersItem;
export const getAgentResponseModelPhoneNumbersItemRequest = getAgentResponseModelPhoneNumbersItem;
