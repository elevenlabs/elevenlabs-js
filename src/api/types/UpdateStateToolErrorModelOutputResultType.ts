import * as core from '../../core';

export const UpdateStateToolErrorModelOutputResultType = {
  UpdateStateError: 'update_state_error',
} as const;

export type UpdateStateToolErrorModelOutputResultType =
  (typeof UpdateStateToolErrorModelOutputResultType)[keyof typeof UpdateStateToolErrorModelOutputResultType];

export const updateStateToolErrorModelOutputResultType: core.serialization.Schema<
  any,
  UpdateStateToolErrorModelOutputResultType
> = core.serialization.stringLiteral('update_state_error');
