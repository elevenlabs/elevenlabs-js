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

export type UpdatePhoneNumbersResponse =
  | UpdatePhoneNumbersResponse.Twilio
  | UpdatePhoneNumbersResponse.Exotel
  | UpdatePhoneNumbersResponse.SipTrunk;

export namespace UpdatePhoneNumbersResponse {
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

export const updatePhoneNumbersResponse: core.serialization.Schema<
  any,
  UpdatePhoneNumbersResponse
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
export const updatePhoneNumbersResponseResponse = updatePhoneNumbersResponse;
export const updatePhoneNumbersResponseRequest = updatePhoneNumbersResponse;
