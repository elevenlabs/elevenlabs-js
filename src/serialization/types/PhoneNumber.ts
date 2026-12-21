import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const PhoneNumber: core.serialization.Schema<PhoneNumber.Raw, ElevenLabs.PhoneNumber> =
  core.serialization.string();

export declare namespace PhoneNumber {
  export type Raw = string;
}
