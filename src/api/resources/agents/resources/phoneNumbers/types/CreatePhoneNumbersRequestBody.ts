import * as core from '../../../../../../core';
import {
  CreateTwilioPhoneNumberRequest as _CreateTwilioPhoneNumberRequest,
  createTwilioPhoneNumberRequest,
} from '../../../../../types/CreateTwilioPhoneNumberRequest';
import {
  CreateExotelPhoneNumberRequest as _CreateExotelPhoneNumberRequest,
  createExotelPhoneNumberRequest,
} from '../../../../../types/CreateExotelPhoneNumberRequest';
import {
  CreateSipTrunkPhoneNumberRequest as _CreateSipTrunkPhoneNumberRequest,
  createSipTrunkPhoneNumberRequest,
} from '../../../../../types/CreateSipTrunkPhoneNumberRequest';

/**
 * Create Phone Request Information
 */
export type CreatePhoneNumbersRequestBody =
  | CreatePhoneNumbersRequestBody.Twilio
  | CreatePhoneNumbersRequestBody.Exotel
  | CreatePhoneNumbersRequestBody.SipTrunk;

export namespace CreatePhoneNumbersRequestBody {
  export interface Twilio extends _CreateTwilioPhoneNumberRequest {
    provider: 'twilio';
  }
  export interface Exotel extends _CreateExotelPhoneNumberRequest {
    provider: 'exotel';
  }
  export interface SipTrunk extends _CreateSipTrunkPhoneNumberRequest {
    provider: 'sip_trunk';
  }
}

export const createPhoneNumbersRequestBody: core.serialization.Schema<
  any,
  CreatePhoneNumbersRequestBody
> = core.serialization.union(core.serialization.discriminant('provider', 'provider'), {
  twilio: core.serialization.lazyObject(
    () => createTwilioPhoneNumberRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exotel: core.serialization.lazyObject(
    () => createExotelPhoneNumberRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_trunk: core.serialization.lazyObject(
    () => createSipTrunkPhoneNumberRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createPhoneNumbersRequestBodyResponse = createPhoneNumbersRequestBody;
export const createPhoneNumbersRequestBodyRequest = createPhoneNumbersRequestBody;
