import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  externalFileSyncInfoRequest,
  externalFileSyncInfoResponse,
} from '../../api/types/ExternalFileSyncInfo';
import type { ExternalSyncProvider } from './ExternalSyncProvider';

export const ExternalFileSyncInfo: core.serialization.Schema<
  ExternalFileSyncInfo.Raw,
  ElevenLabs.ExternalFileSyncInfo
> = externalFileSyncInfoResponse;

export declare namespace ExternalFileSyncInfo {
  export interface Raw {
    type: ExternalSyncProvider.Raw;
    source_entity_id: string;
    integration_connection_id: string;
    source_parent_entity_id: string;
    source_mime_type: string;
    source_modified_time: string;
    root_folder_id?: string | null;
  }
}
