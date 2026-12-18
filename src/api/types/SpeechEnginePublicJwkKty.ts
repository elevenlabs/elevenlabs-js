import * as core from '../../core';

export const SpeechEnginePublicJwkKty = {
  Akp: 'AKP',
} as const;

export type SpeechEnginePublicJwkKty =
  (typeof SpeechEnginePublicJwkKty)[keyof typeof SpeechEnginePublicJwkKty];

export const speechEnginePublicJwkKty: core.serialization.Schema<any, SpeechEnginePublicJwkKty> =
  core.serialization.stringLiteral('AKP');
