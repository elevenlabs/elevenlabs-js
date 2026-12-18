import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { maxResponseOutputTokens21 } from '../../api/types/MaxResponseOutputTokens21';

export const MaxResponseOutputTokens21: core.serialization.Schema<
  MaxResponseOutputTokens21.Raw,
  ElevenLabs.MaxResponseOutputTokens21
> = maxResponseOutputTokens21;

export declare namespace MaxResponseOutputTokens21 {
  export type Raw = 'inf';
}
