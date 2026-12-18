import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { patchConvAiDashboardSettingsRequestChartsItem } from '../../api/resources/agents/resources/dashboard/resources/settings/types/PatchConvAiDashboardSettingsRequestChartsItem';
import type { PatchConvAiDashboardSettingsRequestChartsItem } from '../resources/agents/resources/dashboard/resources/settings/types/PatchConvAiDashboardSettingsRequestChartsItem';

export const PatchConvAiDashboardSettingsRequestCharts: core.serialization.Schema<
  PatchConvAiDashboardSettingsRequestCharts.Raw,
  ElevenLabs.PatchConvAiDashboardSettingsRequestCharts
> = core.serialization.list(
  core.serialization.lazy(() => patchConvAiDashboardSettingsRequestChartsItem),
);

export declare namespace PatchConvAiDashboardSettingsRequestCharts {
  export type Raw = PatchConvAiDashboardSettingsRequestChartsItem.Raw[];
}
