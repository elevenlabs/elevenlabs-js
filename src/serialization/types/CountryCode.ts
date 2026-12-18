import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const CountryCode: core.serialization.Schema<CountryCode.Raw, ElevenLabs.CountryCode> =
  core.serialization.string();

export declare namespace CountryCode {
  export type Raw = string;
}
