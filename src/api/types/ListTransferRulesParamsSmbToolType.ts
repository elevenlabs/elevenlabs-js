import * as core from '../../core';

export const ListTransferRulesParamsSmbToolType = {
  ListTransferRules: 'list_transfer_rules',
} as const;

export type ListTransferRulesParamsSmbToolType =
  (typeof ListTransferRulesParamsSmbToolType)[keyof typeof ListTransferRulesParamsSmbToolType];

export const listTransferRulesParamsSmbToolType: core.serialization.Schema<
  any,
  ListTransferRulesParamsSmbToolType
> = core.serialization.stringLiteral('list_transfer_rules');
