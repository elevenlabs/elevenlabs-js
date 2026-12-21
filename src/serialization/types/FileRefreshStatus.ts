import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  fileRefreshStatusRequest,
  fileRefreshStatusResponse,
} from '../../api/types/FileRefreshStatus';
import type { CrawlStatus } from './CrawlStatus';

export const FileRefreshStatus: core.serialization.Schema<
  FileRefreshStatus.Raw,
  ElevenLabs.FileRefreshStatus
> = fileRefreshStatusResponse;

export declare namespace FileRefreshStatus {
  export interface Raw {
    status?: CrawlStatus.Raw | null;
    enqueued_at?: number | null;
    started_at?: number | null;
    completed_at?: number | null;
    last_synced_at?: number | null;
    error_message?: string | null;
  }
}
