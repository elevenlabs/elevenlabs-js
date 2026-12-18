import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostRequest,
  bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse,
} from '../../../../../../api/resources/workspace/resources/usage/types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost';
import type { MetronomeUsageColumnFilter } from '../../../../../types/MetronomeUsageColumnFilter';
import type { BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem } from './BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem';

export const BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost: core.serialization.Schema<
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost.Raw,
  ElevenLabs.workspace.usage.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost
> = bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostResponse;

export declare namespace BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost {
  export interface Raw {
    start_time: number;
    end_time: number;
    interval_seconds: number;
    group_by?: BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem.Raw[] | null;
    filters?: MetronomeUsageColumnFilter.Raw[] | null;
  }
}
