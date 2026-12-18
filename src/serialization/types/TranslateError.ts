import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateErrorRequest, translateErrorResponse } from '../../api/types/TranslateError';
import type { TranslateErrorMessageType } from './TranslateErrorMessageType';

export const TranslateError: core.serialization.Schema<
  TranslateError.Raw,
  ElevenLabs.TranslateError
> = translateErrorResponse as unknown as core.serialization.Schema<
  TranslateError.Raw,
  ElevenLabs.TranslateError
>;

export declare namespace TranslateError {
  export interface Raw {
    message_type: TranslateErrorMessageType.Raw;
    error: string;
  }
}
