import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingQuotaExceededErrorRequest,
  subtitlingQuotaExceededErrorResponse,
} from '../../api/types/SubtitlingQuotaExceededError';
import type { SubtitlingQuotaExceededErrorMessageType } from './SubtitlingQuotaExceededErrorMessageType';

export const SubtitlingQuotaExceededError: core.serialization.Schema<
  SubtitlingQuotaExceededError.Raw,
  ElevenLabs.SubtitlingQuotaExceededError
> = subtitlingQuotaExceededErrorResponse as unknown as core.serialization.Schema<
  SubtitlingQuotaExceededError.Raw,
  ElevenLabs.SubtitlingQuotaExceededError
>;

export declare namespace SubtitlingQuotaExceededError {
  export interface Raw {
    message_type: SubtitlingQuotaExceededErrorMessageType.Raw;
    error: string;
  }
}
