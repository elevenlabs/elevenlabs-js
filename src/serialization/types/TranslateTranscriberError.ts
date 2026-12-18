import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateTranscriberErrorRequest,
  translateTranscriberErrorResponse,
} from '../../api/types/TranslateTranscriberError';
import type { TranslateTranscriberErrorMessageType } from './TranslateTranscriberErrorMessageType';

export const TranslateTranscriberError: core.serialization.Schema<
  TranslateTranscriberError.Raw,
  ElevenLabs.TranslateTranscriberError
> = translateTranscriberErrorResponse as unknown as core.serialization.Schema<
  TranslateTranscriberError.Raw,
  ElevenLabs.TranslateTranscriberError
>;

export declare namespace TranslateTranscriberError {
  export interface Raw {
    message_type: TranslateTranscriberErrorMessageType.Raw;
    error: string;
  }
}
