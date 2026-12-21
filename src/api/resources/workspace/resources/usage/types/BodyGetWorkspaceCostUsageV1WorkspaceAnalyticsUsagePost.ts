import * as core from '../../../../../../core';
import {
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem,
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem,
} from './BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem';
import {
  MetronomeUsageColumnFilter,
  metronomeUsageColumnFilter,
} from '../../../../../types/MetronomeUsageColumnFilter';

export interface BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost {
  /** Start of the time range as a Unix timestamp in milliseconds. Must be at least 2020-01-01. */
  startTime: number;
  /** End of the time range as a Unix timestamp in milliseconds. Must be at least 2020-01-01. */
  endTime: number;
  /** Bucket size in seconds, in whole UTC days. Pass 86400 for daily buckets or 604800 for weekly buckets, which start on Monday. */
  intervalSeconds: number;
  groupBy?: BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem[];
  filters?: MetronomeUsageColumnFilter[];
}
/**
 * zurg schema for the BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost: core.serialization.Schema<
  any,
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost
> = core.serialization.object({
  startTime: core.serialization.property('start_time', core.serialization.number()),
  endTime: core.serialization.property('end_time', core.serialization.number()),
  intervalSeconds: core.serialization.property('interval_seconds', core.serialization.number()),
  groupBy: core.serialization.property(
    'group_by',
    core.serialization
      .list(
        core.serialization.lazy(
          () => bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem,
        ),
      )
      .optional(),
  ),
  filters: core.serialization
    .list(core.serialization.lazy(() => metronomeUsageColumnFilter))
    .optional(),
});
export const bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse =
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost;
export const bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest =
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost;
