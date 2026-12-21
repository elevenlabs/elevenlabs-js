import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  kbExternalSyncJobRequest,
  kbExternalSyncJobResponse,
} from '../../api/types/KbExternalSyncJob';
import type { CrawlStatus } from './CrawlStatus';
import type { ExternalSyncJobTrigger } from './ExternalSyncJobTrigger';
import type { ExternalSyncJobType } from './ExternalSyncJobType';
import type { ExternalSyncProvider } from './ExternalSyncProvider';

export const KbExternalSyncJob: core.serialization.Schema<
  KbExternalSyncJob.Raw,
  ElevenLabs.KbExternalSyncJob
> = kbExternalSyncJobResponse;

export declare namespace KbExternalSyncJob {
  export interface Raw {
    type: ExternalSyncProvider.Raw;
    folder_id: string;
    integration_connection_id: string;
    triggered_by: ExternalSyncJobTrigger.Raw;
    status?: CrawlStatus.Raw | null;
    sync_type?: ExternalSyncJobType.Raw | null;
    items_identified?: number | null;
    items_processed?: number | null;
    error_message?: string | null;
    started_at?: number | null;
    completed_at?: number | null;
    updated_at: number;
    id: string;
    created_at: number;
  }
}
