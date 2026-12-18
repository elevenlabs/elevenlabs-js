import * as core from '../../core';

export const UpdateStateToolErrorModelInputStatus = {
  Error: 'error',
} as const;

export type UpdateStateToolErrorModelInputStatus =
  (typeof UpdateStateToolErrorModelInputStatus)[keyof typeof UpdateStateToolErrorModelInputStatus];

export const updateStateToolErrorModelInputStatus: core.serialization.Schema<
  any,
  UpdateStateToolErrorModelInputStatus
> = core.serialization.stringLiteral('error');
