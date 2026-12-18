import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { externalSyncJobType } from '../../api/types/ExternalSyncJobType';

export const ExternalSyncJobType: core.serialization.Schema<
  ExternalSyncJobType.Raw,
  ElevenLabs.ExternalSyncJobType
> = externalSyncJobType;

export declare namespace ExternalSyncJobType {
  export type Raw = 'full' | 'incremental';
}
