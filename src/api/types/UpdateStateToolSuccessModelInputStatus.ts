import * as core from '../../core';

export const UpdateStateToolSuccessModelInputStatus = {
  Success: 'success',
} as const;

export type UpdateStateToolSuccessModelInputStatus =
  (typeof UpdateStateToolSuccessModelInputStatus)[keyof typeof UpdateStateToolSuccessModelInputStatus];

export const updateStateToolSuccessModelInputStatus: core.serialization.Schema<
  any,
  UpdateStateToolSuccessModelInputStatus
> = core.serialization.stringLiteral('success');
