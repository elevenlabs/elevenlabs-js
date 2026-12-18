import * as core from '../../core';

export const UpdateStateToolSuccessModelOutputStatus = {
  Success: 'success',
} as const;

export type UpdateStateToolSuccessModelOutputStatus =
  (typeof UpdateStateToolSuccessModelOutputStatus)[keyof typeof UpdateStateToolSuccessModelOutputStatus];

export const updateStateToolSuccessModelOutputStatus: core.serialization.Schema<
  any,
  UpdateStateToolSuccessModelOutputStatus
> = core.serialization.stringLiteral('success');
