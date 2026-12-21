import * as core from '../../core';
import { CrawlStatus, crawlStatus } from './CrawlStatus';

/**
 * In-flight/last refresh state for an externally-synced KB file.
 */
export interface FileRefreshStatus {
  status?: CrawlStatus;
  enqueuedAt?: number;
  startedAt?: number;
  completedAt?: number;
  lastSyncedAt?: number;
  errorMessage?: string;
}
/**
 * zurg schema for the FileRefreshStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fileRefreshStatus: core.serialization.Schema<any, FileRefreshStatus> =
  core.serialization.object({
    status: core.serialization.lazy(() => crawlStatus).optional(),
    enqueuedAt: core.serialization.property('enqueued_at', core.serialization.number().optional()),
    startedAt: core.serialization.property('started_at', core.serialization.number().optional()),
    completedAt: core.serialization.property(
      'completed_at',
      core.serialization.number().optional(),
    ),
    lastSyncedAt: core.serialization.property(
      'last_synced_at',
      core.serialization.number().optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
  });
export const fileRefreshStatusResponse = fileRefreshStatus;
export const fileRefreshStatusRequest = fileRefreshStatus;
