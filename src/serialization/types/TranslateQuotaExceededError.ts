import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateQuotaExceededErrorRequest,
  translateQuotaExceededErrorResponse,
} from '../../api/types/TranslateQuotaExceededError';
import type { TranslateQuotaExceededErrorMessageType } from './TranslateQuotaExceededErrorMessageType';

export const TranslateQuotaExceededError: core.serialization.Schema<
  TranslateQuotaExceededError.Raw,
  ElevenLabs.TranslateQuotaExceededError
> = translateQuotaExceededErrorResponse as unknown as core.serialization.Schema<
  TranslateQuotaExceededError.Raw,
  ElevenLabs.TranslateQuotaExceededError
>;

export declare namespace TranslateQuotaExceededError {
  export interface Raw {
    message_type: TranslateQuotaExceededErrorMessageType.Raw;
    error: string;
  }
}
