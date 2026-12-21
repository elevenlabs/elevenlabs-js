import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { externalSyncJobTrigger } from '../../api/types/ExternalSyncJobTrigger';

export const ExternalSyncJobTrigger: core.serialization.Schema<
  ExternalSyncJobTrigger.Raw,
  ElevenLabs.ExternalSyncJobTrigger
> = externalSyncJobTrigger;

export declare namespace ExternalSyncJobTrigger {
  export type Raw = 'on_demand' | 'on_connect' | 'auto';
}
