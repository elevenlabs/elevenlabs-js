import * as core from '../../core';

export const SuccessState = {
  Success: 'success',
} as const;

export type SuccessState = (typeof SuccessState)[keyof typeof SuccessState];

export const successState: core.serialization.Schema<any, SuccessState> =
  core.serialization.stringLiteral('success');
