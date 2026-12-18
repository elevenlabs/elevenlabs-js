import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeRateLimitedErrorMessageType } from '../../api/types/ScribeRateLimitedErrorMessageType';

export const ScribeRateLimitedErrorMessageType: core.serialization.Schema<
  ScribeRateLimitedErrorMessageType.Raw,
  ElevenLabs.ScribeRateLimitedErrorMessageType
> = scribeRateLimitedErrorMessageType;

export declare namespace ScribeRateLimitedErrorMessageType {
  export type Raw = 'rate_limited';
}
