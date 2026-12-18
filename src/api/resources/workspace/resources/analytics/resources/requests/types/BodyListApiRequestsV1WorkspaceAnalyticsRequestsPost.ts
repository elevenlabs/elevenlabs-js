import * as core from '../../../../../../../../core';
import {
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort,
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort,
} from './BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort';
import { ColumnFilter, columnFilter } from '../../../../../../../types/ColumnFilter';

export interface BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost {
  /** Start of the time range as a Unix timestamp in milliseconds. */
  startTime?: number;
  /** End of the time range as a Unix timestamp in milliseconds. */
  endTime?: number;
  limit?: number;
  /** Optional timestamp sort direction. If omitted, defaults to desc when end_time is provided, otherwise asc. */
  sort?: BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort;
  filters?: ColumnFilter[];
  search?: string;
}
/**
 * zurg schema for the BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyListApiRequestsV1WorkspaceAnalyticsRequestsPost: core.serialization.Schema<
  any,
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost
> = core.serialization.object({
  startTime: core.serialization.property('start_time', core.serialization.number().optional()),
  endTime: core.serialization.property('end_time', core.serialization.number().optional()),
  limit: core.serialization.number().optional(),
  sort: core.serialization
    .lazy(() => bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort)
    .optional(),
  filters: core.serialization.list(core.serialization.lazy(() => columnFilter)).optional(),
  search: core.serialization.string().optional(),
});
export const bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse =
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPost;
export const bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest =
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPost;
