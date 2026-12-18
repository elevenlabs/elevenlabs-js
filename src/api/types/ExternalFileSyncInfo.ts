import * as core from '../../core';
import { ExternalSyncProvider, externalSyncProvider } from './ExternalSyncProvider';

/**
 * Tracks the link back to the original file in an external source.
 */
export interface ExternalFileSyncInfo {
  type: ExternalSyncProvider;
  /** Entity ID in the external system */
  sourceEntityId: string;
  /** Integration connection instance ID */
  integrationConnectionId: string;
  /** Folder ID in the external system this file was synced from */
  sourceParentEntityId: string;
  /** Original MIME type in the external system */
  sourceMimeType: string;
  /** Last modified time from the external system */
  sourceModifiedTime: Date;
  /** KB folder ID of the sync root, used to query all entities under a sync tree */
  rootFolderId?: string;
}
/**
 * zurg schema for the ExternalFileSyncInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const externalFileSyncInfo: core.serialization.Schema<any, ExternalFileSyncInfo> =
  core.serialization.object({
    type: core.serialization.lazy(() => externalSyncProvider),
    sourceEntityId: core.serialization.property('source_entity_id', core.serialization.string()),
    integrationConnectionId: core.serialization.property(
      'integration_connection_id',
      core.serialization.string(),
    ),
    sourceParentEntityId: core.serialization.property(
      'source_parent_entity_id',
      core.serialization.string(),
    ),
    sourceMimeType: core.serialization.property('source_mime_type', core.serialization.string()),
    sourceModifiedTime: core.serialization.property(
      'source_modified_time',
      core.serialization.date(),
    ),
    rootFolderId: core.serialization.property(
      'root_folder_id',
      core.serialization.string().optional(),
    ),
  });
export const externalFileSyncInfoResponse = externalFileSyncInfo;
export const externalFileSyncInfoRequest = externalFileSyncInfo;
