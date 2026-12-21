import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConvAiDashboardSettingsResponseModelRequest,
  getConvAiDashboardSettingsResponseModelResponse,
} from '../../api/types/GetConvAiDashboardSettingsResponseModel';
import type { GetConvAiDashboardSettingsResponseModelChartsItem } from './GetConvAiDashboardSettingsResponseModelChartsItem';

export const GetConvAiDashboardSettingsResponseModel: core.serialization.Schema<
  GetConvAiDashboardSettingsResponseModel.Raw,
  ElevenLabs.GetConvAiDashboardSettingsResponseModel
> = getConvAiDashboardSettingsResponseModelResponse;

export declare namespace GetConvAiDashboardSettingsResponseModel {
  export interface Raw {
    charts?: GetConvAiDashboardSettingsResponseModelChartsItem.Raw[] | null;
  }
}
