import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem } from '../../../../../../api/resources/workspace/resources/usage/types/BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem';

export const BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem: core.serialization.Schema<
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem.Raw,
  ElevenLabs.workspace.usage.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem
> = bodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem;

export declare namespace BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostGroupByItem {
  export type Raw =
    | 'product_type'
    | 'model'
    | 'voice_id'
    | 'user_id'
    | 'fiat_currency'
    | 'fiat_charge_type'
    | 'region'
    | 'reporting_workspace_id'
    | 'request_source'
    | 'resource_id'
    | 'subresource_id'
    | 'request_queue_type'
    | 'voice_multiplier'
    | 'hashed_xi_api_key'
    | 'billing_group_id'
    | 'surface'
    | 'actor';
}
