import * as core from '../../core';

export const UpdateTransferRuleParamsSmbToolType = {
  UpdateTransferRule: 'update_transfer_rule',
} as const;

export type UpdateTransferRuleParamsSmbToolType =
  (typeof UpdateTransferRuleParamsSmbToolType)[keyof typeof UpdateTransferRuleParamsSmbToolType];

export const updateTransferRuleParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateTransferRuleParamsSmbToolType
> = core.serialization.stringLiteral('update_transfer_rule');
