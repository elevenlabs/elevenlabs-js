import * as core from '../../core';
import {
  GetConvAiDashboardSettingsResponseModelChartsItem,
  getConvAiDashboardSettingsResponseModelChartsItem,
} from './GetConvAiDashboardSettingsResponseModelChartsItem';

export interface GetConvAiDashboardSettingsResponseModel {
  charts?: GetConvAiDashboardSettingsResponseModelChartsItem[];
}
/**
 * zurg schema for the GetConvAiDashboardSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConvAiDashboardSettingsResponseModel: core.serialization.Schema<
  any,
  GetConvAiDashboardSettingsResponseModel
> = core.serialization.object({
  charts: core.serialization
    .list(core.serialization.lazy(() => getConvAiDashboardSettingsResponseModelChartsItem))
    .optional(),
});
export const getConvAiDashboardSettingsResponseModelResponse =
  getConvAiDashboardSettingsResponseModel;
export const getConvAiDashboardSettingsResponseModelRequest =
  getConvAiDashboardSettingsResponseModel;
