import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceAnalyticsQueryResponseModelRowsItemItemRequest,
  workspaceAnalyticsQueryResponseModelRowsItemItemResponse,
} from '../../api/types/WorkspaceAnalyticsQueryResponseModelRowsItemItem';

export const WorkspaceAnalyticsQueryResponseModelRowsItemItem: core.serialization.Schema<
  WorkspaceAnalyticsQueryResponseModelRowsItemItem.Raw,
  ElevenLabs.WorkspaceAnalyticsQueryResponseModelRowsItemItem
> = workspaceAnalyticsQueryResponseModelRowsItemItemResponse;

export declare namespace WorkspaceAnalyticsQueryResponseModelRowsItemItem {
  export type Raw = string | number | number | boolean | string;
}
