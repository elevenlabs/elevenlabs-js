import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAnalyticsSummaryParamsRequest,
  getAnalyticsSummaryParamsResponse,
} from '../../api/types/GetAnalyticsSummaryParams';
import type { GetAnalyticsSummaryParamsSmbToolType } from './GetAnalyticsSummaryParamsSmbToolType';

export const GetAnalyticsSummaryParams: core.serialization.Schema<
  GetAnalyticsSummaryParams.Raw,
  ElevenLabs.GetAnalyticsSummaryParams
> = getAnalyticsSummaryParamsResponse;

export declare namespace GetAnalyticsSummaryParams {
  export interface Raw {
    smb_tool_type?: GetAnalyticsSummaryParamsSmbToolType.Raw | null;
  }
}
