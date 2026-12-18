import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceAuditLogsPageResponseRequest,
  workspaceAuditLogsPageResponseResponse,
} from '../../api/types/WorkspaceAuditLogsPageResponse';
import type { WorkspaceAuditLogEntryResponse } from './WorkspaceAuditLogEntryResponse';

export const WorkspaceAuditLogsPageResponse: core.serialization.Schema<
  WorkspaceAuditLogsPageResponse.Raw,
  ElevenLabs.WorkspaceAuditLogsPageResponse
> = workspaceAuditLogsPageResponseResponse;

export declare namespace WorkspaceAuditLogsPageResponse {
  export interface Raw {
    entries: WorkspaceAuditLogEntryResponse.Raw[];
    has_more: boolean;
    next_cursor: string | null;
  }
}
