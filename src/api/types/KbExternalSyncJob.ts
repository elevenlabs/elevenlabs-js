import * as core from '../../core';
import { ExternalSyncProvider, externalSyncProvider } from './ExternalSyncProvider';
import { ExternalSyncJobTrigger, externalSyncJobTrigger } from './ExternalSyncJobTrigger';
import { CrawlStatus, crawlStatus } from './CrawlStatus';
import { ExternalSyncJobType, externalSyncJobType } from './ExternalSyncJobType';

export interface KbExternalSyncJob {
  type: ExternalSyncProvider;
  folderId: string;
  integrationConnectionId: string;
  triggeredBy: ExternalSyncJobTrigger;
  status?: CrawlStatus;
  syncType?: ExternalSyncJobType;
  itemsIdentified?: number;
  itemsProcessed?: number;
  errorMessage?: string;
  startedAt?: number;
  completedAt?: number;
  updatedAt: number;
  id: string;
  createdAt: number;
}
/**
 * zurg schema for the KbExternalSyncJob model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const kbExternalSyncJob: core.serialization.Schema<any, KbExternalSyncJob> =
  core.serialization.object({
    type: core.serialization.lazy(() => externalSyncProvider),
    folderId: core.serialization.property('folder_id', core.serialization.string()),
    integrationConnectionId: core.serialization.property(
      'integration_connection_id',
      core.serialization.string(),
    ),
    triggeredBy: core.serialization.property(
      'triggered_by',
      core.serialization.lazy(() => externalSyncJobTrigger),
    ),
    status: core.serialization.lazy(() => crawlStatus).optional(),
    syncType: core.serialization.property(
      'sync_type',
      core.serialization.lazy(() => externalSyncJobType).optional(),
    ),
    itemsIdentified: core.serialization.property(
      'items_identified',
      core.serialization.number().optional(),
    ),
    itemsProcessed: core.serialization.property(
      'items_processed',
      core.serialization.number().optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    startedAt: core.serialization.property('started_at', core.serialization.number().optional()),
    completedAt: core.serialization.property(
      'completed_at',
      core.serialization.number().optional(),
    ),
    updatedAt: core.serialization.property('updated_at', core.serialization.number()),
    id: core.serialization.string(),
    createdAt: core.serialization.property('created_at', core.serialization.number()),
  });
export const kbExternalSyncJobResponse = kbExternalSyncJob;
export const kbExternalSyncJobRequest = kbExternalSyncJob;
