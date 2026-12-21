import * as core from '../../../../../../core';

export const BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem = {
  ProductType: 'product_type',
  Model: 'model',
  VoiceId: 'voice_id',
  UserId: 'user_id',
  FiatCurrency: 'fiat_currency',
  FiatChargeType: 'fiat_charge_type',
  Region: 'region',
  ReportingWorkspaceId: 'reporting_workspace_id',
  RequestSource: 'request_source',
  ResourceId: 'resource_id',
  SubresourceId: 'subresource_id',
  RequestQueueType: 'request_queue_type',
  VoiceMultiplier: 'voice_multiplier',
  HashedXiApiKey: 'hashed_xi_api_key',
  BillingGroupId: 'billing_group_id',
  Surface: 'surface',
  Actor: 'actor',
} as const;

export type BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem =
  (typeof BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem)[keyof typeof BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem];

export const bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem: core.serialization.Schema<
  any,
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem
> = core.serialization.enum_([
  'product_type',
  'model',
  'voice_id',
  'user_id',
  'fiat_currency',
  'fiat_charge_type',
  'region',
  'reporting_workspace_id',
  'request_source',
  'resource_id',
  'subresource_id',
  'request_queue_type',
  'voice_multiplier',
  'hashed_xi_api_key',
  'billing_group_id',
  'surface',
  'actor',
]);
