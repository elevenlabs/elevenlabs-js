import * as core from '../../core';

export const CreateTransferRuleParamsSmbToolType = {
  CreateTransferRule: 'create_transfer_rule',
} as const;

export type CreateTransferRuleParamsSmbToolType =
  (typeof CreateTransferRuleParamsSmbToolType)[keyof typeof CreateTransferRuleParamsSmbToolType];

export const createTransferRuleParamsSmbToolType: core.serialization.Schema<
  any,
  CreateTransferRuleParamsSmbToolType
> = core.serialization.stringLiteral('create_transfer_rule');
