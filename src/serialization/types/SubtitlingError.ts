import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingErrorRequest, subtitlingErrorResponse } from '../../api/types/SubtitlingError';
import type { SubtitlingErrorMessageType } from './SubtitlingErrorMessageType';

export const SubtitlingError: core.serialization.Schema<
  SubtitlingError.Raw,
  ElevenLabs.SubtitlingError
> = subtitlingErrorResponse as unknown as core.serialization.Schema<
  SubtitlingError.Raw,
  ElevenLabs.SubtitlingError
>;

export declare namespace SubtitlingError {
  export interface Raw {
    message_type: SubtitlingErrorMessageType.Raw;
    error: string;
  }
}
