import * as core from '../../core';

export const BreakdownTypes = {
  None: 'none',
  Voice: 'voice',
  VoiceMultiplier: 'voice_multiplier',
  User: 'user',
  Groups: 'groups',
  ApiKeys: 'api_keys',
  AllApiKeys: 'all_api_keys',
  ProductType: 'product_type',
  Model: 'model',
  Resource: 'resource',
  RequestQueue: 'request_queue',
  Region: 'region',
  SubresourceId: 'subresource_id',
  ReportingWorkspaceId: 'reporting_workspace_id',
  HasApiKey: 'has_api_key',
  RequestSource: 'request_source',
} as const;

export type BreakdownTypes = (typeof BreakdownTypes)[keyof typeof BreakdownTypes];

export const breakdownTypes: core.serialization.Schema<any, BreakdownTypes> =
  core.serialization.enum_([
    'none',
    'voice',
    'voice_multiplier',
    'user',
    'groups',
    'api_keys',
    'all_api_keys',
    'product_type',
    'model',
    'resource',
    'request_queue',
    'region',
    'subresource_id',
    'reporting_workspace_id',
    'has_api_key',
    'request_source',
  ]);
