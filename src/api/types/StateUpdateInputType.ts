import * as core from '../../core';

export const StateUpdateInputType = {
  DynamicVariable: 'dynamic_variable',
} as const;

export type StateUpdateInputType = (typeof StateUpdateInputType)[keyof typeof StateUpdateInputType];

export const stateUpdateInputType: core.serialization.Schema<any, StateUpdateInputType> =
  core.serialization.stringLiteral('dynamic_variable');
