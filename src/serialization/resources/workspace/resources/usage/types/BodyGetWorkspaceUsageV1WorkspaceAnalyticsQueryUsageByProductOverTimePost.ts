import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostRequest,
  bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse,
} from '../../../../../../api/resources/workspace/resources/usage/types/BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost';
import type { ColumnFilter } from '../../../../../types/ColumnFilter';
import type { BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem } from './BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem';

export const BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost: core.serialization.Schema<
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost.Raw,
  ElevenLabs.workspace.usage.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost
> = bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostResponse;

export declare namespace BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost {
  export interface Raw {
    start_time: number;
    end_time: number;
    interval_seconds?: number | null;
    group_by?:
      | BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem.Raw[]
      | null;
    filters?: ColumnFilter.Raw[] | null;
    time_zone?: string | null;
  }
}
