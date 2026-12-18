import * as core from '../../core';
import { ResellerWorkspaceSummary, resellerWorkspaceSummary } from './ResellerWorkspaceSummary';

export interface ResellerWorkspacesResponse {
  workspaces: ResellerWorkspaceSummary[];
  /** Workspaces matching the search, across every page. */
  total: number;
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the ResellerWorkspacesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspacesResponse: core.serialization.Schema<
  any,
  ResellerWorkspacesResponse
> = core.serialization.object({
  workspaces: core.serialization.list(core.serialization.lazy(() => resellerWorkspaceSummary)),
  total: core.serialization.number(),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const resellerWorkspacesResponseResponse = resellerWorkspacesResponse;
export const resellerWorkspacesResponseRequest = resellerWorkspacesResponse;
