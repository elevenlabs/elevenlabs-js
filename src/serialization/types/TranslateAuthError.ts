import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateAuthErrorRequest,
  translateAuthErrorResponse,
} from '../../api/types/TranslateAuthError';
import type { TranslateAuthErrorMessageType } from './TranslateAuthErrorMessageType';

export const TranslateAuthError: core.serialization.Schema<
  TranslateAuthError.Raw,
  ElevenLabs.TranslateAuthError
> = translateAuthErrorResponse as unknown as core.serialization.Schema<
  TranslateAuthError.Raw,
  ElevenLabs.TranslateAuthError
>;

export declare namespace TranslateAuthError {
  export interface Raw {
    message_type: TranslateAuthErrorMessageType.Raw;
    error: string;
  }
}
