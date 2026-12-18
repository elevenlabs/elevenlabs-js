import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createPhoneNumbersRequestBodyRequest,
  createPhoneNumbersRequestBodyResponse,
} from '../../../../../../api/resources/agents/resources/phoneNumbers/types/CreatePhoneNumbersRequestBody';
import type { CreateExotelPhoneNumberRequest as _CreateExotelPhoneNumberRequest } from '../../../../../types/CreateExotelPhoneNumberRequest';
import type { CreateSipTrunkPhoneNumberRequest as _CreateSipTrunkPhoneNumberRequest } from '../../../../../types/CreateSipTrunkPhoneNumberRequest';
import type { CreateTwilioPhoneNumberRequest as _CreateTwilioPhoneNumberRequest } from '../../../../../types/CreateTwilioPhoneNumberRequest';

export const CreatePhoneNumbersRequestBody: core.serialization.Schema<
  CreatePhoneNumbersRequestBody.Raw,
  ElevenLabs.agents.phoneNumbers.CreatePhoneNumbersRequestBody
> = createPhoneNumbersRequestBodyResponse;

export declare namespace CreatePhoneNumbersRequestBody {
  export type Raw =
    | CreatePhoneNumbersRequestBody.Twilio
    | CreatePhoneNumbersRequestBody.Exotel
    | CreatePhoneNumbersRequestBody.SipTrunk;

  export interface Twilio extends _CreateTwilioPhoneNumberRequest.Raw {
    provider: 'twilio';
  }
  export interface Exotel extends _CreateExotelPhoneNumberRequest.Raw {
    provider: 'exotel';
  }
  export interface SipTrunk extends _CreateSipTrunkPhoneNumberRequest.Raw {
    provider: 'sip_trunk';
  }
}
