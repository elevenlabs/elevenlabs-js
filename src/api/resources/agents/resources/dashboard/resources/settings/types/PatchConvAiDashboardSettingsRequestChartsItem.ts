import * as core from '../../../../../../../../core';
import {
  DashboardCallSuccessChartModel as _DashboardCallSuccessChartModel,
  dashboardCallSuccessChartModel,
} from '../../../../../../../types/DashboardCallSuccessChartModel';
import {
  DashboardCriteriaChartModel as _DashboardCriteriaChartModel,
  dashboardCriteriaChartModel,
} from '../../../../../../../types/DashboardCriteriaChartModel';
import {
  DashboardDataCollectionChartModel as _DashboardDataCollectionChartModel,
  dashboardDataCollectionChartModel,
} from '../../../../../../../types/DashboardDataCollectionChartModel';

export type PatchConvAiDashboardSettingsRequestChartsItem =
  | PatchConvAiDashboardSettingsRequestChartsItem.CallSuccess
  | PatchConvAiDashboardSettingsRequestChartsItem.Criteria
  | PatchConvAiDashboardSettingsRequestChartsItem.DataCollection;

export namespace PatchConvAiDashboardSettingsRequestChartsItem {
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

export const patchConvAiDashboardSettingsRequestChartsItem: core.serialization.Schema<
  any,
  PatchConvAiDashboardSettingsRequestChartsItem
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
export const patchConvAiDashboardSettingsRequestChartsItemResponse =
  patchConvAiDashboardSettingsRequestChartsItem;
export const patchConvAiDashboardSettingsRequestChartsItemRequest =
  patchConvAiDashboardSettingsRequestChartsItem;
