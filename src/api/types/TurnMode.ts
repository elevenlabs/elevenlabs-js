import * as core from '../../core';

export const TurnMode = {
  Silence: 'silence',
  Turn: 'turn',
} as const;

export type TurnMode = (typeof TurnMode)[keyof typeof TurnMode];

export const turnMode: core.serialization.Schema<any, TurnMode> = core.serialization.enum_([
  'silence',
  'turn',
]);
