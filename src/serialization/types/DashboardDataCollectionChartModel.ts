import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dashboardDataCollectionChartModelRequest,
  dashboardDataCollectionChartModelResponse,
} from '../../api/types/DashboardDataCollectionChartModel';

export const DashboardDataCollectionChartModel: core.serialization.Schema<
  DashboardDataCollectionChartModel.Raw,
  ElevenLabs.DashboardDataCollectionChartModel
> = dashboardDataCollectionChartModelResponse;

export declare namespace DashboardDataCollectionChartModel {
  export interface Raw {
    name: string;
    data_collection_id: string;
  }
}
