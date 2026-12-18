import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getConvAiDashboardSettingsResponseModelChartsItem } from '../../api/types/GetConvAiDashboardSettingsResponseModelChartsItem';
import type { GetConvAiDashboardSettingsResponseModelChartsItem } from './GetConvAiDashboardSettingsResponseModelChartsItem';

export const GetConvAiDashboardSettingsResponseModelCharts: core.serialization.Schema<
  GetConvAiDashboardSettingsResponseModelCharts.Raw,
  ElevenLabs.GetConvAiDashboardSettingsResponseModelCharts
> = core.serialization.list(
  core.serialization.lazy(() => getConvAiDashboardSettingsResponseModelChartsItem),
);

export declare namespace GetConvAiDashboardSettingsResponseModelCharts {
  export type Raw = GetConvAiDashboardSettingsResponseModelChartsItem.Raw[];
}
