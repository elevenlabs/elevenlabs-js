import * as core from '../../core';
import { ExternalSyncProvider, externalSyncProvider } from './ExternalSyncProvider';

/**
 * Metadata for a KB folder that mirrors an external source folder.
 */
export interface ExternalFolderSyncInfo {
  type: ExternalSyncProvider;
  /** Entity ID in the external system */
  sourceEntityId: string;
  /** Integration connection instance ID */
  integrationConnectionId: string;
  /** KB folder ID of the sync root. None means this folder is the root. */
  rootFolderId?: string;
  /** Opaque cursor for incremental sync, interpreted by the provider */
  syncCursor?: string;
  /** Unix timestamp of last completed sync */
  lastSyncAt?: number;
}
/**
 * zurg schema for the ExternalFolderSyncInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const externalFolderSyncInfo: core.serialization.Schema<any, ExternalFolderSyncInfo> =
  core.serialization.object({
    type: core.serialization.lazy(() => externalSyncProvider),
    sourceEntityId: core.serialization.property('source_entity_id', core.serialization.string()),
    integrationConnectionId: core.serialization.property(
      'integration_connection_id',
      core.serialization.string(),
    ),
    rootFolderId: core.serialization.property(
      'root_folder_id',
      core.serialization.string().optional(),
    ),
    syncCursor: core.serialization.property('sync_cursor', core.serialization.string().optional()),
    lastSyncAt: core.serialization.property('last_sync_at', core.serialization.number().optional()),
  });
export const externalFolderSyncInfoResponse = externalFolderSyncInfo;
export const externalFolderSyncInfoRequest = externalFolderSyncInfo;
