import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  patchConvAiDashboardSettingsRequestChartsItemRequest,
  patchConvAiDashboardSettingsRequestChartsItemResponse,
} from '../../../../../../../../api/resources/agents/resources/dashboard/resources/settings/types/PatchConvAiDashboardSettingsRequestChartsItem';
import type { DashboardCallSuccessChartModel as _DashboardCallSuccessChartModel } from '../../../../../../../types/DashboardCallSuccessChartModel';
import type { DashboardCriteriaChartModel as _DashboardCriteriaChartModel } from '../../../../../../../types/DashboardCriteriaChartModel';
import type { DashboardDataCollectionChartModel as _DashboardDataCollectionChartModel } from '../../../../../../../types/DashboardDataCollectionChartModel';

export const PatchConvAiDashboardSettingsRequestChartsItem: core.serialization.Schema<
  PatchConvAiDashboardSettingsRequestChartsItem.Raw,
  ElevenLabs.agents.dashboard.settings.PatchConvAiDashboardSettingsRequestChartsItem
> = patchConvAiDashboardSettingsRequestChartsItemResponse;

export declare namespace PatchConvAiDashboardSettingsRequestChartsItem {
  export type Raw =
    | PatchConvAiDashboardSettingsRequestChartsItem.CallSuccess
    | PatchConvAiDashboardSettingsRequestChartsItem.Criteria
    | PatchConvAiDashboardSettingsRequestChartsItem.DataCollection;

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
