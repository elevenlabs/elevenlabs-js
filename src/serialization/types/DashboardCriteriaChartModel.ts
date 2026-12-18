import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dashboardCriteriaChartModelRequest,
  dashboardCriteriaChartModelResponse,
} from '../../api/types/DashboardCriteriaChartModel';

export const DashboardCriteriaChartModel: core.serialization.Schema<
  DashboardCriteriaChartModel.Raw,
  ElevenLabs.DashboardCriteriaChartModel
> = dashboardCriteriaChartModelResponse;

export declare namespace DashboardCriteriaChartModel {
  export interface Raw {
    name: string;
    criteria_id: string;
  }
}
