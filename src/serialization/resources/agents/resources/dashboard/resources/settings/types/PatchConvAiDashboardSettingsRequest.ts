import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  patchConvAiDashboardSettingsRequestRequest,
  patchConvAiDashboardSettingsRequestResponse,
} from '../../../../../../../../api/resources/agents/resources/dashboard/resources/settings/types/PatchConvAiDashboardSettingsRequest';
import type { PatchConvAiDashboardSettingsRequestChartsItem } from './PatchConvAiDashboardSettingsRequestChartsItem';

export const PatchConvAiDashboardSettingsRequest: core.serialization.Schema<
  PatchConvAiDashboardSettingsRequest.Raw,
  ElevenLabs.agents.dashboard.settings.PatchConvAiDashboardSettingsRequest
> = patchConvAiDashboardSettingsRequestResponse;

export declare namespace PatchConvAiDashboardSettingsRequest {
  export interface Raw {
    charts?: PatchConvAiDashboardSettingsRequestChartsItem.Raw[] | null;
  }
}
