import * as core from '../../core';

export const SpeechEnginePublicJwkAlg = {
  MlDsa44: 'ML-DSA-44',
} as const;

export type SpeechEnginePublicJwkAlg =
  (typeof SpeechEnginePublicJwkAlg)[keyof typeof SpeechEnginePublicJwkAlg];

export const speechEnginePublicJwkAlg: core.serialization.Schema<any, SpeechEnginePublicJwkAlg> =
  core.serialization.stringLiteral('ML-DSA-44');
