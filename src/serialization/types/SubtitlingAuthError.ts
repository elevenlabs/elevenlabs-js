import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingAuthErrorRequest,
  subtitlingAuthErrorResponse,
} from '../../api/types/SubtitlingAuthError';
import type { SubtitlingAuthErrorMessageType } from './SubtitlingAuthErrorMessageType';

export const SubtitlingAuthError: core.serialization.Schema<
  SubtitlingAuthError.Raw,
  ElevenLabs.SubtitlingAuthError
> = subtitlingAuthErrorResponse as unknown as core.serialization.Schema<
  SubtitlingAuthError.Raw,
  ElevenLabs.SubtitlingAuthError
>;

export declare namespace SubtitlingAuthError {
  export interface Raw {
    message_type: SubtitlingAuthErrorMessageType.Raw;
    error: string;
  }
}
