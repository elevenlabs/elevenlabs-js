import * as core from '../../core';
import {
  WorkspaceAuditLogEntryResponse,
  workspaceAuditLogEntryResponse,
} from './WorkspaceAuditLogEntryResponse';

/**
 * Paginated workspace audit log response.
 */
export interface WorkspaceAuditLogsPageResponse {
  entries: WorkspaceAuditLogEntryResponse[];
  hasMore: boolean;
  nextCursor?: string;
}
/**
 * zurg schema for the WorkspaceAuditLogsPageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceAuditLogsPageResponse: core.serialization.Schema<
  any,
  WorkspaceAuditLogsPageResponse
> = core.serialization.object({
  entries: core.serialization.list(core.serialization.lazy(() => workspaceAuditLogEntryResponse)),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const workspaceAuditLogsPageResponseResponse = workspaceAuditLogsPageResponse;
export const workspaceAuditLogsPageResponseRequest = workspaceAuditLogsPageResponse;
