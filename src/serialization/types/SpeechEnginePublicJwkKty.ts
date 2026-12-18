import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechEnginePublicJwkKty } from '../../api/types/SpeechEnginePublicJwkKty';

export const SpeechEnginePublicJwkKty: core.serialization.Schema<
  SpeechEnginePublicJwkKty.Raw,
  ElevenLabs.SpeechEnginePublicJwkKty
> = speechEnginePublicJwkKty;

export declare namespace SpeechEnginePublicJwkKty {
  export type Raw = 'AKP';
}
