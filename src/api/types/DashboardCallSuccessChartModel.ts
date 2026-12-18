import * as core from '../../core';

export interface DashboardCallSuccessChartModel {
  name: string;
}
/**
 * zurg schema for the DashboardCallSuccessChartModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dashboardCallSuccessChartModel: core.serialization.Schema<
  any,
  DashboardCallSuccessChartModel
> = core.serialization.object({
  name: core.serialization.string(),
});
export const dashboardCallSuccessChartModelResponse = dashboardCallSuccessChartModel;
export const dashboardCallSuccessChartModelRequest = dashboardCallSuccessChartModel;
