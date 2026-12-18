import * as core from '../../core';
import { ResellerWorkspaceUsage, resellerWorkspaceUsage } from './ResellerWorkspaceUsage';

export interface ResellerWorkspacesUsageResponse {
  startUnix: number;
  endUnix: number;
  workspaces: ResellerWorkspaceUsage[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the ResellerWorkspacesUsageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspacesUsageResponse: core.serialization.Schema<
  any,
  ResellerWorkspacesUsageResponse
> = core.serialization.object({
  startUnix: core.serialization.property('start_unix', core.serialization.number()),
  endUnix: core.serialization.property('end_unix', core.serialization.number()),
  workspaces: core.serialization.list(core.serialization.lazy(() => resellerWorkspaceUsage)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const resellerWorkspacesUsageResponseResponse = resellerWorkspacesUsageResponse;
export const resellerWorkspacesUsageResponseRequest = resellerWorkspacesUsageResponse;
