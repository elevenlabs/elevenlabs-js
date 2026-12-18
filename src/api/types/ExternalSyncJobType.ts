import * as core from '../../core';

export const ExternalSyncJobType = {
  Full: 'full',
  Incremental: 'incremental',
} as const;

export type ExternalSyncJobType = (typeof ExternalSyncJobType)[keyof typeof ExternalSyncJobType];

export const externalSyncJobType: core.serialization.Schema<any, ExternalSyncJobType> =
  core.serialization.enum_(['full', 'incremental']);
