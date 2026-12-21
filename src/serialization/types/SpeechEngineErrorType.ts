import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechEngineErrorType } from '../../api/types/SpeechEngineErrorType';

export const SpeechEngineErrorType: core.serialization.Schema<
  SpeechEngineErrorType.Raw,
  ElevenLabs.SpeechEngineErrorType
> = speechEngineErrorType;

export declare namespace SpeechEngineErrorType {
  export type Raw = 'error';
}
