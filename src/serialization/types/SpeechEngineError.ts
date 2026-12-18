import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineErrorRequest,
  speechEngineErrorResponse,
} from '../../api/types/SpeechEngineError';
import type { SpeechEngineErrorType } from './SpeechEngineErrorType';

export const SpeechEngineError: core.serialization.Schema<
  SpeechEngineError.Raw,
  ElevenLabs.SpeechEngineError
> = speechEngineErrorResponse as unknown as core.serialization.Schema<
  SpeechEngineError.Raw,
  ElevenLabs.SpeechEngineError
>;

export declare namespace SpeechEngineError {
  export interface Raw {
    type: SpeechEngineErrorType.Raw;
    message: string;
  }
}
