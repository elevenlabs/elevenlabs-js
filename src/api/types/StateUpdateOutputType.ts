import * as core from '../../core';

export const StateUpdateOutputType = {
  DynamicVariable: 'dynamic_variable',
} as const;

export type StateUpdateOutputType =
  (typeof StateUpdateOutputType)[keyof typeof StateUpdateOutputType];

export const stateUpdateOutputType: core.serialization.Schema<any, StateUpdateOutputType> =
  core.serialization.stringLiteral('dynamic_variable');
