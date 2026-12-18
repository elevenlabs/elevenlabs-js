import * as core from '../../../../../../../../core';
import {
  PatchConvAiDashboardSettingsRequestChartsItem,
  patchConvAiDashboardSettingsRequestChartsItem,
} from './PatchConvAiDashboardSettingsRequestChartsItem';

export interface PatchConvAiDashboardSettingsRequest {
  charts?: PatchConvAiDashboardSettingsRequestChartsItem[];
}
/**
 * zurg schema for the PatchConvAiDashboardSettingsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchConvAiDashboardSettingsRequest: core.serialization.Schema<
  any,
  PatchConvAiDashboardSettingsRequest
> = core.serialization.object({
  charts: core.serialization
    .list(core.serialization.lazy(() => patchConvAiDashboardSettingsRequestChartsItem))
    .optional(),
});
export const patchConvAiDashboardSettingsRequestResponse = patchConvAiDashboardSettingsRequest;
export const patchConvAiDashboardSettingsRequestRequest = patchConvAiDashboardSettingsRequest;
