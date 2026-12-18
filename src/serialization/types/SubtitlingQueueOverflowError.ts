import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingQueueOverflowErrorRequest,
  subtitlingQueueOverflowErrorResponse,
} from '../../api/types/SubtitlingQueueOverflowError';
import type { SubtitlingQueueOverflowErrorMessageType } from './SubtitlingQueueOverflowErrorMessageType';

export const SubtitlingQueueOverflowError: core.serialization.Schema<
  SubtitlingQueueOverflowError.Raw,
  ElevenLabs.SubtitlingQueueOverflowError
> = subtitlingQueueOverflowErrorResponse as unknown as core.serialization.Schema<
  SubtitlingQueueOverflowError.Raw,
  ElevenLabs.SubtitlingQueueOverflowError
>;

export declare namespace SubtitlingQueueOverflowError {
  export interface Raw {
    message_type: SubtitlingQueueOverflowErrorMessageType.Raw;
    error: string;
  }
}
