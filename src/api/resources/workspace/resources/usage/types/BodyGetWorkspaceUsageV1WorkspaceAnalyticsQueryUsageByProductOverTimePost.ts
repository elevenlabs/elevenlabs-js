import * as core from '../../../../../../core';
import {
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem,
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem,
} from './BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem';
import { ColumnFilter, columnFilter } from '../../../../../types/ColumnFilter';

export interface BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost {
  /** Start of the time range as a Unix timestamp in milliseconds. Must be at least 2020-01-01. */
  startTime: number;
  /** End of the time range as a Unix timestamp in milliseconds. Must be at least 2020-01-01. */
  endTime: number;
  /** Bucket size in seconds. Each row in the response covers this many seconds of the selected time range. For example, pass 3600 for hourly buckets, 86400 for daily buckets, or 604800 for weekly buckets. Whether `time_zone` shifts bucket boundaries depends on this value: week multiples (e.g. 604800) are calendar weeks that start Monday at local midnight; whole-day multiples that are not whole weeks (e.g. 86400) align to local midnight; whole-hour multiples up to 24 hours (e.g. 3600, 14400) align to local hour boundaries from midnight; sub-hour values and other sizes remain UTC-anchored regardless of `time_zone`. */
  intervalSeconds?: number;
  groupBy?: BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem[];
  filters?: ColumnFilter[];
  /** IANA time zone identifier (e.g. 'America/New_York', 'Europe/London', 'UTC') used to align bucket boundaries for eligible `interval_seconds` values. Week multiples (e.g. 604800) are calendar weeks that start Monday at local midnight. Whole-day multiples that are not whole weeks start at local midnight; whole-hour multiples up to 24 hours align to local hour boundaries from midnight. Sub-hour intervals and other bucket sizes remain UTC-anchored regardless of this setting. Defaults to UTC. */
  timeZone?: string;
}
/**
 * zurg schema for the BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost: core.serialization.Schema<
  any,
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost
> = core.serialization.object({
  startTime: core.serialization.property('start_time', core.serialization.number()),
  endTime: core.serialization.property('end_time', core.serialization.number()),
  intervalSeconds: core.serialization.property(
    'interval_seconds',
    core.serialization.number().optional(),
  ),
  groupBy: core.serialization.property(
    'group_by',
    core.serialization
      .list(
        core.serialization.lazy(
          () => bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem,
        ),
      )
      .optional(),
  ),
  filters: core.serialization.list(core.serialization.lazy(() => columnFilter)).optional(),
  timeZone: core.serialization.property('time_zone', core.serialization.string().optional()),
});
export const bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse =
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost;
export const bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest =
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost;
