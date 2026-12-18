import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeInsufficientAudioActivityErrorRequest,
  scribeInsufficientAudioActivityErrorResponse,
} from '../../api/types/ScribeInsufficientAudioActivityError';
import type { ScribeInsufficientAudioActivityErrorMessageType } from './ScribeInsufficientAudioActivityErrorMessageType';

export const ScribeInsufficientAudioActivityError: core.serialization.Schema<
  ScribeInsufficientAudioActivityError.Raw,
  ElevenLabs.ScribeInsufficientAudioActivityError
> = scribeInsufficientAudioActivityErrorResponse;

export declare namespace ScribeInsufficientAudioActivityError {
  export interface Raw {
    message_type: ScribeInsufficientAudioActivityErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
