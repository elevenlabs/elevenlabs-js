import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workspaceAnalyticsQueryResponseModelColumnTypesItem } from '../../api/types/WorkspaceAnalyticsQueryResponseModelColumnTypesItem';
import type { WorkspaceAnalyticsQueryResponseModelColumnTypesItem } from './WorkspaceAnalyticsQueryResponseModelColumnTypesItem';

export const WorkspaceAnalyticsQueryResponseModelColumnTypes: core.serialization.Schema<
  WorkspaceAnalyticsQueryResponseModelColumnTypes.Raw,
  ElevenLabs.WorkspaceAnalyticsQueryResponseModelColumnTypes
> = core.serialization.list(
  core.serialization.lazy(() => workspaceAnalyticsQueryResponseModelColumnTypesItem),
);

export declare namespace WorkspaceAnalyticsQueryResponseModelColumnTypes {
  export type Raw = WorkspaceAnalyticsQueryResponseModelColumnTypesItem.Raw[];
}
