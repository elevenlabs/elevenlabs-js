import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConvAiDashboardSettingsResponseModelChartsItemRequest,
  getConvAiDashboardSettingsResponseModelChartsItemResponse,
} from '../../api/types/GetConvAiDashboardSettingsResponseModelChartsItem';
import type { DashboardCallSuccessChartModel as _DashboardCallSuccessChartModel } from './DashboardCallSuccessChartModel';
import type { DashboardCriteriaChartModel as _DashboardCriteriaChartModel } from './DashboardCriteriaChartModel';
import type { DashboardDataCollectionChartModel as _DashboardDataCollectionChartModel } from './DashboardDataCollectionChartModel';

export const GetConvAiDashboardSettingsResponseModelChartsItem: core.serialization.Schema<
  GetConvAiDashboardSettingsResponseModelChartsItem.Raw,
  ElevenLabs.GetConvAiDashboardSettingsResponseModelChartsItem
> = getConvAiDashboardSettingsResponseModelChartsItemResponse;

export declare namespace GetConvAiDashboardSettingsResponseModelChartsItem {
  export type Raw =
    | GetConvAiDashboardSettingsResponseModelChartsItem.CallSuccess
    | GetConvAiDashboardSettingsResponseModelChartsItem.Criteria
    | GetConvAiDashboardSettingsResponseModelChartsItem.DataCollection;

  export interface CallSuccess extends _DashboardCallSuccessChartModel.Raw {
    type: 'call_success';
  }
  export interface Criteria extends _DashboardCriteriaChartModel.Raw {
    type: 'criteria';
  }
  export interface DataCollection extends _DashboardDataCollectionChartModel.Raw {
    type: 'data_collection';
  }
}
