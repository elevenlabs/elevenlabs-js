import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechEnginePublicJwkUse } from '../../api/types/SpeechEnginePublicJwkUse';

export const SpeechEnginePublicJwkUse: core.serialization.Schema<
  SpeechEnginePublicJwkUse.Raw,
  ElevenLabs.SpeechEnginePublicJwkUse
> = speechEnginePublicJwkUse;

export declare namespace SpeechEnginePublicJwkUse {
  export type Raw = 'sig';
}
