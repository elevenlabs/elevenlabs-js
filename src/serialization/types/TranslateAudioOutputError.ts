import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateAudioOutputErrorRequest,
  translateAudioOutputErrorResponse,
} from '../../api/types/TranslateAudioOutputError';
import type { TranslateAudioOutputErrorMessageType } from './TranslateAudioOutputErrorMessageType';

export const TranslateAudioOutputError: core.serialization.Schema<
  TranslateAudioOutputError.Raw,
  ElevenLabs.TranslateAudioOutputError
> = translateAudioOutputErrorResponse as unknown as core.serialization.Schema<
  TranslateAudioOutputError.Raw,
  ElevenLabs.TranslateAudioOutputError
>;

export declare namespace TranslateAudioOutputError {
  export interface Raw {
    message_type: TranslateAudioOutputErrorMessageType.Raw;
    error: string;
  }
}
