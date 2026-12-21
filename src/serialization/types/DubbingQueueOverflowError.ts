import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingQueueOverflowErrorRequest,
  dubbingQueueOverflowErrorResponse,
} from '../../api/types/DubbingQueueOverflowError';
import type { DubbingQueueOverflowErrorMessageType } from './DubbingQueueOverflowErrorMessageType';

export const DubbingQueueOverflowError: core.serialization.Schema<
  DubbingQueueOverflowError.Raw,
  ElevenLabs.DubbingQueueOverflowError
> = dubbingQueueOverflowErrorResponse as unknown as core.serialization.Schema<
  DubbingQueueOverflowError.Raw,
  ElevenLabs.DubbingQueueOverflowError
>;

export declare namespace DubbingQueueOverflowError {
  export interface Raw {
    message_type: DubbingQueueOverflowErrorMessageType.Raw;
    error: string;
  }
}
