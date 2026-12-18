import * as core from '../../core';

export const WorkspaceAnalyticsQueryResponseModelColumnTypesItem = {
  String: 'String',
  Float: 'Float',
  DateTime: 'DateTime',
  Int: 'Int',
  Bool: 'Bool',
  Json: 'JSON',
  Map: 'Map',
  Array: 'Array',
} as const;

export type WorkspaceAnalyticsQueryResponseModelColumnTypesItem =
  (typeof WorkspaceAnalyticsQueryResponseModelColumnTypesItem)[keyof typeof WorkspaceAnalyticsQueryResponseModelColumnTypesItem];

export const workspaceAnalyticsQueryResponseModelColumnTypesItem: core.serialization.Schema<
  any,
  WorkspaceAnalyticsQueryResponseModelColumnTypesItem
> = core.serialization.enum_([
  'String',
  'Float',
  'DateTime',
  'Int',
  'Bool',
  'JSON',
  'Map',
  'Array',
]);
