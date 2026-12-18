import * as core from '../../core';
import {
  WorkspaceAnalyticsQueryResponseModelColumnTypesItem,
  workspaceAnalyticsQueryResponseModelColumnTypesItem,
} from './WorkspaceAnalyticsQueryResponseModelColumnTypesItem';
import {
  WorkspaceAnalyticsQueryResponseModelRowsItemItem,
  workspaceAnalyticsQueryResponseModelRowsItemItem,
} from './WorkspaceAnalyticsQueryResponseModelRowsItemItem';
import { ColumnUnit, columnUnit } from './ColumnUnit';

export interface WorkspaceAnalyticsQueryResponseModel {
  columns: string[];
  columnTypes: WorkspaceAnalyticsQueryResponseModelColumnTypesItem[];
  rows: WorkspaceAnalyticsQueryResponseModelRowsItemItem[][];
  columnUnits: ColumnUnit[];
}
/**
 * zurg schema for the WorkspaceAnalyticsQueryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceAnalyticsQueryResponseModel: core.serialization.Schema<
  any,
  WorkspaceAnalyticsQueryResponseModel
> = core.serialization.object({
  columns: core.serialization.list(core.serialization.string()),
  columnTypes: core.serialization.property(
    'column_types',
    core.serialization.list(
      core.serialization.lazy(() => workspaceAnalyticsQueryResponseModelColumnTypesItem),
    ),
  ),
  rows: core.serialization.list(
    core.serialization.list(
      core.serialization.lazy(() => workspaceAnalyticsQueryResponseModelRowsItemItem),
    ),
  ),
  columnUnits: core.serialization.property(
    'column_units',
    core.serialization.list(core.serialization.lazy(() => columnUnit)),
  ),
});
export const workspaceAnalyticsQueryResponseModelResponse = workspaceAnalyticsQueryResponseModel;
export const workspaceAnalyticsQueryResponseModelRequest = workspaceAnalyticsQueryResponseModel;
