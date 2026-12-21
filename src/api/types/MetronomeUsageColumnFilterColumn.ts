import * as core from '../../core';

export const MetronomeUsageColumnFilterColumn = {
  Model: 'model',
  RequestSource: 'request_source',
  FiatChargeType: 'fiat_charge_type',
  FiatCurrency: 'fiat_currency',
  UserId: 'user_id',
  HashedXiApiKey: 'hashed_xi_api_key',
  Region: 'region',
  ReportingWorkspaceId: 'reporting_workspace_id',
  BillingGroupId: 'billing_group_id',
  ProductType: 'product_type',
  Surface: 'surface',
  Actor: 'actor',
} as const;

export type MetronomeUsageColumnFilterColumn =
  (typeof MetronomeUsageColumnFilterColumn)[keyof typeof MetronomeUsageColumnFilterColumn];

export const metronomeUsageColumnFilterColumn: core.serialization.Schema<
  any,
  MetronomeUsageColumnFilterColumn
> = core.serialization.enum_([
  'model',
  'request_source',
  'fiat_charge_type',
  'fiat_currency',
  'user_id',
  'hashed_xi_api_key',
  'region',
  'reporting_workspace_id',
  'billing_group_id',
  'product_type',
  'surface',
  'actor',
]);
