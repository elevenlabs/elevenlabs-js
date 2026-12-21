import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingRateLimitedErrorMessageType } from '../../api/types/DubbingRateLimitedErrorMessageType';

export const DubbingRateLimitedErrorMessageType: core.serialization.Schema<
  DubbingRateLimitedErrorMessageType.Raw,
  ElevenLabs.DubbingRateLimitedErrorMessageType
> = dubbingRateLimitedErrorMessageType;

export declare namespace DubbingRateLimitedErrorMessageType {
  export type Raw = 'rate_limited';
}
