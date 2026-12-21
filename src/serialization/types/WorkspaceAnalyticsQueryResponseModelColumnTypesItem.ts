import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workspaceAnalyticsQueryResponseModelColumnTypesItem } from '../../api/types/WorkspaceAnalyticsQueryResponseModelColumnTypesItem';

export const WorkspaceAnalyticsQueryResponseModelColumnTypesItem: core.serialization.Schema<
  WorkspaceAnalyticsQueryResponseModelColumnTypesItem.Raw,
  ElevenLabs.WorkspaceAnalyticsQueryResponseModelColumnTypesItem
> = workspaceAnalyticsQueryResponseModelColumnTypesItem;

export declare namespace WorkspaceAnalyticsQueryResponseModelColumnTypesItem {
  export type Raw = 'String' | 'Float' | 'DateTime' | 'Int' | 'Bool' | 'JSON' | 'Map' | 'Array';
}
