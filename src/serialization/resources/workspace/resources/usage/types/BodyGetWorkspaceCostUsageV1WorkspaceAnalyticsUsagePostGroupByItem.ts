import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem } from '../../../../../../api/resources/workspace/resources/usage/types/BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem';

export const BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem: core.serialization.Schema<
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem.Raw,
  ElevenLabs.workspace.usage.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem
> = bodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem;

export declare namespace BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostGroupByItem {
  export type Raw =
    | 'model'
    | 'request_source'
    | 'fiat_charge_type'
    | 'fiat_currency'
    | 'user_id'
    | 'hashed_xi_api_key'
    | 'region'
    | 'reporting_workspace_id'
    | 'billing_group_id'
    | 'product_type'
    | 'surface'
    | 'actor';
}
