import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAnalyticsSummaryParamsSmbToolType } from '../../api/types/GetAnalyticsSummaryParamsSmbToolType';

export const GetAnalyticsSummaryParamsSmbToolType: core.serialization.Schema<
  GetAnalyticsSummaryParamsSmbToolType.Raw,
  ElevenLabs.GetAnalyticsSummaryParamsSmbToolType
> = getAnalyticsSummaryParamsSmbToolType;

export declare namespace GetAnalyticsSummaryParamsSmbToolType {
  export type Raw = 'get_analytics_summary';
}
