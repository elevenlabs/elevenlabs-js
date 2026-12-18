import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { maxResponseOutputTokens22 } from '../../api/types/MaxResponseOutputTokens22';

export const MaxResponseOutputTokens22: core.serialization.Schema<
  MaxResponseOutputTokens22.Raw,
  ElevenLabs.MaxResponseOutputTokens22
> = maxResponseOutputTokens22;

export declare namespace MaxResponseOutputTokens22 {
  export type Raw = 'inf';
}
