import * as core from '../../core';

export const ExternalSyncJobTrigger = {
  OnDemand: 'on_demand',
  OnConnect: 'on_connect',
  Auto: 'auto',
} as const;

export type ExternalSyncJobTrigger =
  (typeof ExternalSyncJobTrigger)[keyof typeof ExternalSyncJobTrigger];

export const externalSyncJobTrigger: core.serialization.Schema<any, ExternalSyncJobTrigger> =
  core.serialization.enum_(['on_demand', 'on_connect', 'auto']);
