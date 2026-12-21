import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechEnginePublicJwkAlg } from '../../api/types/SpeechEnginePublicJwkAlg';

export const SpeechEnginePublicJwkAlg: core.serialization.Schema<
  SpeechEnginePublicJwkAlg.Raw,
  ElevenLabs.SpeechEnginePublicJwkAlg
> = speechEnginePublicJwkAlg;

export declare namespace SpeechEnginePublicJwkAlg {
  export type Raw = 'ML-DSA-44';
}
