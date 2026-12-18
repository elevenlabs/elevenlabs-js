import * as core from '../../core';

export const UpdateStateToolSuccessModelOutputResultType = {
  UpdateStateSuccess: 'update_state_success',
} as const;

export type UpdateStateToolSuccessModelOutputResultType =
  (typeof UpdateStateToolSuccessModelOutputResultType)[keyof typeof UpdateStateToolSuccessModelOutputResultType];

export const updateStateToolSuccessModelOutputResultType: core.serialization.Schema<
  any,
  UpdateStateToolSuccessModelOutputResultType
> = core.serialization.stringLiteral('update_state_success');
