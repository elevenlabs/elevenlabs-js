import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  externalFolderSyncInfoRequest,
  externalFolderSyncInfoResponse,
} from '../../api/types/ExternalFolderSyncInfo';
import type { ExternalSyncProvider } from './ExternalSyncProvider';

export const ExternalFolderSyncInfo: core.serialization.Schema<
  ExternalFolderSyncInfo.Raw,
  ElevenLabs.ExternalFolderSyncInfo
> = externalFolderSyncInfoResponse;

export declare namespace ExternalFolderSyncInfo {
  export interface Raw {
    type: ExternalSyncProvider.Raw;
    source_entity_id: string;
    integration_connection_id: string;
    root_folder_id?: string | null;
    sync_cursor?: string | null;
    last_sync_at?: number | null;
  }
}
