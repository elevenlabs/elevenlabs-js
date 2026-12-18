import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingRateLimitedErrorRequest,
  dubbingRateLimitedErrorResponse,
} from '../../api/types/DubbingRateLimitedError';
import type { DubbingRateLimitedErrorMessageType } from './DubbingRateLimitedErrorMessageType';

export const DubbingRateLimitedError: core.serialization.Schema<
  DubbingRateLimitedError.Raw,
  ElevenLabs.DubbingRateLimitedError
> = dubbingRateLimitedErrorResponse as unknown as core.serialization.Schema<
  DubbingRateLimitedError.Raw,
  ElevenLabs.DubbingRateLimitedError
>;

export declare namespace DubbingRateLimitedError {
  export interface Raw {
    message_type: DubbingRateLimitedErrorMessageType.Raw;
    error: string;
  }
}
