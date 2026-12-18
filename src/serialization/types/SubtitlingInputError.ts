import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingInputErrorRequest,
  subtitlingInputErrorResponse,
} from '../../api/types/SubtitlingInputError';
import type { SubtitlingInputErrorMessageType } from './SubtitlingInputErrorMessageType';

export const SubtitlingInputError: core.serialization.Schema<
  SubtitlingInputError.Raw,
  ElevenLabs.SubtitlingInputError
> = subtitlingInputErrorResponse as unknown as core.serialization.Schema<
  SubtitlingInputError.Raw,
  ElevenLabs.SubtitlingInputError
>;

export declare namespace SubtitlingInputError {
  export interface Raw {
    message_type: SubtitlingInputErrorMessageType.Raw;
    error: string;
  }
}
