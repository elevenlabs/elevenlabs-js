import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranslationErrorRequest,
  dubbingTranslationErrorResponse,
} from '../../api/types/DubbingTranslationError';
import type { DubbingTranslationErrorMessageType } from './DubbingTranslationErrorMessageType';

export const DubbingTranslationError: core.serialization.Schema<
  DubbingTranslationError.Raw,
  ElevenLabs.DubbingTranslationError
> = dubbingTranslationErrorResponse as unknown as core.serialization.Schema<
  DubbingTranslationError.Raw,
  ElevenLabs.DubbingTranslationError
>;

export declare namespace DubbingTranslationError {
  export interface Raw {
    message_type: DubbingTranslationErrorMessageType.Raw;
    error: string;
  }
}
