import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workspaceAnalyticsQueryResponseModelRowsItemItem } from '../../api/types/WorkspaceAnalyticsQueryResponseModelRowsItemItem';
import type { WorkspaceAnalyticsQueryResponseModelRowsItemItem } from './WorkspaceAnalyticsQueryResponseModelRowsItemItem';

export const WorkspaceAnalyticsQueryResponseModelRows: core.serialization.Schema<
  WorkspaceAnalyticsQueryResponseModelRows.Raw,
  ElevenLabs.WorkspaceAnalyticsQueryResponseModelRows
> = core.serialization.list(
  core.serialization.list(
    core.serialization.lazy(() => workspaceAnalyticsQueryResponseModelRowsItemItem),
  ),
);

export declare namespace WorkspaceAnalyticsQueryResponseModelRows {
  export type Raw = WorkspaceAnalyticsQueryResponseModelRowsItemItem.Raw[][];
}
