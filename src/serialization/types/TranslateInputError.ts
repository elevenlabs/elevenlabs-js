import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateInputErrorRequest,
  translateInputErrorResponse,
} from '../../api/types/TranslateInputError';
import type { TranslateInputErrorMessageType } from './TranslateInputErrorMessageType';

export const TranslateInputError: core.serialization.Schema<
  TranslateInputError.Raw,
  ElevenLabs.TranslateInputError
> = translateInputErrorResponse as unknown as core.serialization.Schema<
  TranslateInputError.Raw,
  ElevenLabs.TranslateInputError
>;

export declare namespace TranslateInputError {
  export interface Raw {
    message_type: TranslateInputErrorMessageType.Raw;
    error: string;
  }
}
