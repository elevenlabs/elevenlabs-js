import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingAudioOutputErrorRequest,
  dubbingAudioOutputErrorResponse,
} from '../../api/types/DubbingAudioOutputError';
import type { DubbingAudioOutputErrorMessageType } from './DubbingAudioOutputErrorMessageType';

export const DubbingAudioOutputError: core.serialization.Schema<
  DubbingAudioOutputError.Raw,
  ElevenLabs.DubbingAudioOutputError
> = dubbingAudioOutputErrorResponse as unknown as core.serialization.Schema<
  DubbingAudioOutputError.Raw,
  ElevenLabs.DubbingAudioOutputError
>;

export declare namespace DubbingAudioOutputError {
  export interface Raw {
    message_type: DubbingAudioOutputErrorMessageType.Raw;
    error: string;
  }
}
