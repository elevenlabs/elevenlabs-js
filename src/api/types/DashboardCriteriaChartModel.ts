import * as core from '../../core';

export interface DashboardCriteriaChartModel {
  name: string;
  criteriaId: string;
}
/**
 * zurg schema for the DashboardCriteriaChartModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dashboardCriteriaChartModel: core.serialization.Schema<
  any,
  DashboardCriteriaChartModel
> = core.serialization.object({
  name: core.serialization.string(),
  criteriaId: core.serialization.property('criteria_id', core.serialization.string()),
});
export const dashboardCriteriaChartModelResponse = dashboardCriteriaChartModel;
export const dashboardCriteriaChartModelRequest = dashboardCriteriaChartModel;
