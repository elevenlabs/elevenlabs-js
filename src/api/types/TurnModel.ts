import * as core from '../../core';

export const TurnModel = {
  TurnV2: 'turn_v2',
  TurnV3: 'turn_v3',
} as const;

export type TurnModel = (typeof TurnModel)[keyof typeof TurnModel];

export const turnModel: core.serialization.Schema<any, TurnModel> = core.serialization.enum_([
  'turn_v2',
  'turn_v3',
]);
