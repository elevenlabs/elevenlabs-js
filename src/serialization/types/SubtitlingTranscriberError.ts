import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingTranscriberErrorRequest,
  subtitlingTranscriberErrorResponse,
} from '../../api/types/SubtitlingTranscriberError';
import type { SubtitlingTranscriberErrorMessageType } from './SubtitlingTranscriberErrorMessageType';

export const SubtitlingTranscriberError: core.serialization.Schema<
  SubtitlingTranscriberError.Raw,
  ElevenLabs.SubtitlingTranscriberError
> = subtitlingTranscriberErrorResponse as unknown as core.serialization.Schema<
  SubtitlingTranscriberError.Raw,
  ElevenLabs.SubtitlingTranscriberError
>;

export declare namespace SubtitlingTranscriberError {
  export interface Raw {
    message_type: SubtitlingTranscriberErrorMessageType.Raw;
    error: string;
  }
}
