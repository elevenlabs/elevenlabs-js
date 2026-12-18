import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const PhoneNumberOptional: core.serialization.Schema<
  PhoneNumberOptional.Raw,
  ElevenLabs.PhoneNumberOptional
> = core.serialization.string();

export declare namespace PhoneNumberOptional {
  export type Raw = string;
}
