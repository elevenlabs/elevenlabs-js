import * as core from '../../core';

export const DeleteTransferRuleParamsSmbToolType = {
  DeleteTransferRule: 'delete_transfer_rule',
} as const;

export type DeleteTransferRuleParamsSmbToolType =
  (typeof DeleteTransferRuleParamsSmbToolType)[keyof typeof DeleteTransferRuleParamsSmbToolType];

export const deleteTransferRuleParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteTransferRuleParamsSmbToolType
> = core.serialization.stringLiteral('delete_transfer_rule');
