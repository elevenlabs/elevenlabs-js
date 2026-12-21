import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingTranslationErrorRequest,
  subtitlingTranslationErrorResponse,
} from '../../api/types/SubtitlingTranslationError';
import type { SubtitlingTranslationErrorMessageType } from './SubtitlingTranslationErrorMessageType';

export const SubtitlingTranslationError: core.serialization.Schema<
  SubtitlingTranslationError.Raw,
  ElevenLabs.SubtitlingTranslationError
> = subtitlingTranslationErrorResponse as unknown as core.serialization.Schema<
  SubtitlingTranslationError.Raw,
  ElevenLabs.SubtitlingTranslationError
>;

export declare namespace SubtitlingTranslationError {
  export interface Raw {
    message_type: SubtitlingTranslationErrorMessageType.Raw;
    error: string;
  }
}
