import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const GetPhoneNumberResponse: core.serialization.Schema<
  GetPhoneNumberResponse.Raw,
  ElevenLabs.GetPhoneNumberResponse
> = core.serialization.unknown();

export declare namespace GetPhoneNumberResponse {
  export type Raw = unknown;
}
