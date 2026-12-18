import * as core from '../../core';

export const UpdateStateToolConfigOutputSystemToolType = {
  UpdateState: 'update_state',
} as const;

export type UpdateStateToolConfigOutputSystemToolType =
  (typeof UpdateStateToolConfigOutputSystemToolType)[keyof typeof UpdateStateToolConfigOutputSystemToolType];

export const updateStateToolConfigOutputSystemToolType: core.serialization.Schema<
  any,
  UpdateStateToolConfigOutputSystemToolType
> = core.serialization.stringLiteral('update_state');
