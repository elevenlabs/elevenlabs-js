import * as core from '../../core';

export const FailureState = {
  Failure: 'failure',
} as const;

export type FailureState = (typeof FailureState)[keyof typeof FailureState];

export const failureState: core.serialization.Schema<any, FailureState> =
  core.serialization.stringLiteral('failure');
