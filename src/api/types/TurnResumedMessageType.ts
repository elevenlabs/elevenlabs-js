import * as core from '../../core';

export const TurnResumedMessageType = {
  TurnResumed: 'turn_resumed',
} as const;

export type TurnResumedMessageType =
  (typeof TurnResumedMessageType)[keyof typeof TurnResumedMessageType];

export const turnResumedMessageType: core.serialization.Schema<any, TurnResumedMessageType> =
  core.serialization.stringLiteral('turn_resumed');
