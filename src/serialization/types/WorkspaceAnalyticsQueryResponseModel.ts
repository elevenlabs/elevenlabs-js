import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceAnalyticsQueryResponseModelRequest,
  workspaceAnalyticsQueryResponseModelResponse,
} from '../../api/types/WorkspaceAnalyticsQueryResponseModel';
import type { ColumnUnit } from './ColumnUnit';
import type { WorkspaceAnalyticsQueryResponseModelColumnTypesItem } from './WorkspaceAnalyticsQueryResponseModelColumnTypesItem';
import type { WorkspaceAnalyticsQueryResponseModelRowsItemItem } from './WorkspaceAnalyticsQueryResponseModelRowsItemItem';

export const WorkspaceAnalyticsQueryResponseModel: core.serialization.Schema<
  WorkspaceAnalyticsQueryResponseModel.Raw,
  ElevenLabs.WorkspaceAnalyticsQueryResponseModel
> = workspaceAnalyticsQueryResponseModelResponse;

export declare namespace WorkspaceAnalyticsQueryResponseModel {
  export interface Raw {
    columns: string[];
    column_types: WorkspaceAnalyticsQueryResponseModelColumnTypesItem.Raw[];
    rows: WorkspaceAnalyticsQueryResponseModelRowsItemItem.Raw[][];
    column_units: ColumnUnit.Raw[];
  }
}
