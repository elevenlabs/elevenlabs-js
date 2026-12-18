import * as core from '../../core';

export const UpdateStateToolErrorModelOutputStatus = {
  Error: 'error',
} as const;

export type UpdateStateToolErrorModelOutputStatus =
  (typeof UpdateStateToolErrorModelOutputStatus)[keyof typeof UpdateStateToolErrorModelOutputStatus];

export const updateStateToolErrorModelOutputStatus: core.serialization.Schema<
  any,
  UpdateStateToolErrorModelOutputStatus
> = core.serialization.stringLiteral('error');
