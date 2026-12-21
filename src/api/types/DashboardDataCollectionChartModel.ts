import * as core from '../../core';

export interface DashboardDataCollectionChartModel {
  name: string;
  dataCollectionId: string;
}
/**
 * zurg schema for the DashboardDataCollectionChartModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dashboardDataCollectionChartModel: core.serialization.Schema<
  any,
  DashboardDataCollectionChartModel
> = core.serialization.object({
  name: core.serialization.string(),
  dataCollectionId: core.serialization.property('data_collection_id', core.serialization.string()),
});
export const dashboardDataCollectionChartModelResponse = dashboardDataCollectionChartModel;
export const dashboardDataCollectionChartModelRequest = dashboardDataCollectionChartModel;
