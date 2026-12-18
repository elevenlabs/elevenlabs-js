import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const UnixTimestamp: core.serialization.Schema<UnixTimestamp.Raw, ElevenLabs.UnixTimestamp> =
  core.serialization.number();

export declare namespace UnixTimestamp {
  export type Raw = number;
}
