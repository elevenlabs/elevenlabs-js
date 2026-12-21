import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const StrippedStr: core.serialization.Schema<StrippedStr.Raw, ElevenLabs.StrippedStr> =
  core.serialization.string();

export declare namespace StrippedStr {
  export type Raw = string;
}
