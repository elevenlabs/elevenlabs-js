import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateQueueOverflowErrorRequest,
  translateQueueOverflowErrorResponse,
} from '../../api/types/TranslateQueueOverflowError';
import type { TranslateQueueOverflowErrorMessageType } from './TranslateQueueOverflowErrorMessageType';

export const TranslateQueueOverflowError: core.serialization.Schema<
  TranslateQueueOverflowError.Raw,
  ElevenLabs.TranslateQueueOverflowError
> = translateQueueOverflowErrorResponse as unknown as core.serialization.Schema<
  TranslateQueueOverflowError.Raw,
  ElevenLabs.TranslateQueueOverflowError
>;

export declare namespace TranslateQueueOverflowError {
  export interface Raw {
    message_type: TranslateQueueOverflowErrorMessageType.Raw;
    error: string;
  }
}
