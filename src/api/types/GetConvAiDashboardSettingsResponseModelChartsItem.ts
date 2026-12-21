import * as core from '../../core';
import {
  DashboardCallSuccessChartModel as _DashboardCallSuccessChartModel,
  dashboardCallSuccessChartModel,
} from './DashboardCallSuccessChartModel';
import {
  DashboardCriteriaChartModel as _DashboardCriteriaChartModel,
  dashboardCriteriaChartModel,
} from './DashboardCriteriaChartModel';
import {
  DashboardDataCollectionChartModel as _DashboardDataCollectionChartModel,
  dashboardDataCollectionChartModel,
} from './DashboardDataCollectionChartModel';

export type GetConvAiDashboardSettingsResponseModelChartsItem =
  | GetConvAiDashboardSettingsResponseModelChartsItem.CallSuccess
  | GetConvAiDashboardSettingsResponseModelChartsItem.Criteria
  | GetConvAiDashboardSettingsResponseModelChartsItem.DataCollection;

export namespace GetConvAiDashboardSettingsResponseModelChartsItem {
  export interface CallSuccess extends _DashboardCallSuccessChartModel {
    type: 'call_success';
  }
  export interface Criteria extends _DashboardCriteriaChartModel {
    type: 'criteria';
  }
  export interface DataCollection extends _DashboardDataCollectionChartModel {
    type: 'data_collection';
  }
}

export const getConvAiDashboardSettingsResponseModelChartsItem: core.serialization.Schema<
  any,
  GetConvAiDashboardSettingsResponseModelChartsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  call_success: core.serialization.lazyObject(
    () => dashboardCallSuccessChartModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  criteria: core.serialization.lazyObject(
    () => dashboardCriteriaChartModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  data_collection: core.serialization.lazyObject(
    () => dashboardDataCollectionChartModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getConvAiDashboardSettingsResponseModelChartsItemResponse =
  getConvAiDashboardSettingsResponseModelChartsItem;
export const getConvAiDashboardSettingsResponseModelChartsItemRequest =
  getConvAiDashboardSettingsResponseModelChartsItem;
