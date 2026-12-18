import * as core from '../../core';

export const EagerEndOfTurnMessageType = {
  EagerEndOfTurn: 'eager_end_of_turn',
} as const;

export type EagerEndOfTurnMessageType =
  (typeof EagerEndOfTurnMessageType)[keyof typeof EagerEndOfTurnMessageType];

export const eagerEndOfTurnMessageType: core.serialization.Schema<any, EagerEndOfTurnMessageType> =
  core.serialization.stringLiteral('eager_end_of_turn');
