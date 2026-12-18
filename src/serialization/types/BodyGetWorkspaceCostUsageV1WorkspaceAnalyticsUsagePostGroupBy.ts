import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem } from '../../api/resources/workspace/resources/usage/types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem';
import type { BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem } from '../resources/workspace/resources/usage/types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem';

export const BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupBy: core.serialization.Schema<
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupBy.Raw,
  ElevenLabs.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupBy
> = core.serialization.list(
  core.serialization.lazy(() => bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem),
);

export declare namespace BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupBy {
  export type Raw = BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem.Raw[];
}
