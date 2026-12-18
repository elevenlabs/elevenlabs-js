import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingRateLimitedErrorRequest,
  subtitlingRateLimitedErrorResponse,
} from '../../api/types/SubtitlingRateLimitedError';
import type { SubtitlingRateLimitedErrorMessageType } from './SubtitlingRateLimitedErrorMessageType';

export const SubtitlingRateLimitedError: core.serialization.Schema<
  SubtitlingRateLimitedError.Raw,
  ElevenLabs.SubtitlingRateLimitedError
> = subtitlingRateLimitedErrorResponse as unknown as core.serialization.Schema<
  SubtitlingRateLimitedError.Raw,
  ElevenLabs.SubtitlingRateLimitedError
>;

export declare namespace SubtitlingRateLimitedError {
  export interface Raw {
    message_type: SubtitlingRateLimitedErrorMessageType.Raw;
    error: string;
  }
}
