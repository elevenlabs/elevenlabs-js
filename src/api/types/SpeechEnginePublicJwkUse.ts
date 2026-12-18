import * as core from '../../core';

export const SpeechEnginePublicJwkUse = {
  Sig: 'sig',
} as const;

export type SpeechEnginePublicJwkUse =
  (typeof SpeechEnginePublicJwkUse)[keyof typeof SpeechEnginePublicJwkUse];

export const speechEnginePublicJwkUse: core.serialization.Schema<any, SpeechEnginePublicJwkUse> =
  core.serialization.stringLiteral('sig');
