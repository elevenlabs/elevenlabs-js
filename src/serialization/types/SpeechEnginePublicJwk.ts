import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEnginePublicJwkRequest,
  speechEnginePublicJwkResponse,
} from '../../api/types/SpeechEnginePublicJwk';
import type { SpeechEnginePublicJwkAlg } from './SpeechEnginePublicJwkAlg';
import type { SpeechEnginePublicJwkKty } from './SpeechEnginePublicJwkKty';
import type { SpeechEnginePublicJwkUse } from './SpeechEnginePublicJwkUse';

export const SpeechEnginePublicJwk: core.serialization.Schema<
  SpeechEnginePublicJwk.Raw,
  ElevenLabs.SpeechEnginePublicJwk
> = speechEnginePublicJwkResponse;

export declare namespace SpeechEnginePublicJwk {
  export interface Raw {
    kid: string;
    kty?: SpeechEnginePublicJwkKty.Raw | null;
    alg?: SpeechEnginePublicJwkAlg.Raw | null;
    use?: SpeechEnginePublicJwkUse.Raw | null;
    pub: string;
  }
}
