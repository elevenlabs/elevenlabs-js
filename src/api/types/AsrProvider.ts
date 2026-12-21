import * as core from '../../core';

export const AsrProvider = {
  Elevenlabs: 'elevenlabs',
  ScribeRealtime: 'scribe_realtime',
  ScribeV2Turbo: 'scribe_v2_turbo',
  ScribeV3Live: 'scribe_v3_live',
  ScribeV3LiveMedical: 'scribe_v3_live_medical',
} as const;

export type AsrProvider = (typeof AsrProvider)[keyof typeof AsrProvider];

export const asrProvider: core.serialization.Schema<any, AsrProvider> = core.serialization.enum_([
  'elevenlabs',
  'scribe_realtime',
  'scribe_v2_turbo',
  'scribe_v3_live',
  'scribe_v3_live_medical',
]);
