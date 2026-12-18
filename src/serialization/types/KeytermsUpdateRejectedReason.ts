import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { keytermsUpdateRejectedReason } from '../../api/types/KeytermsUpdateRejectedReason';

export const KeytermsUpdateRejectedReason: core.serialization.Schema<
  KeytermsUpdateRejectedReason.Raw,
  ElevenLabs.KeytermsUpdateRejectedReason
> = keytermsUpdateRejectedReason;

export declare namespace KeytermsUpdateRejectedReason {
  export type Raw = 'too_many_terms' | 'too_many_characters' | 'invalid_keyterm';
}
