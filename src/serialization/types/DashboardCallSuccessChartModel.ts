import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dashboardCallSuccessChartModelRequest,
  dashboardCallSuccessChartModelResponse,
} from '../../api/types/DashboardCallSuccessChartModel';

export const DashboardCallSuccessChartModel: core.serialization.Schema<
  DashboardCallSuccessChartModel.Raw,
  ElevenLabs.DashboardCallSuccessChartModel
> = dashboardCallSuccessChartModelResponse;

export declare namespace DashboardCallSuccessChartModel {
  export interface Raw {
    name: string;
  }
}
