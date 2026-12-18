import * as core from '../../core';

export const GetAnalyticsSummaryParamsSmbToolType = {
  GetAnalyticsSummary: 'get_analytics_summary',
} as const;

export type GetAnalyticsSummaryParamsSmbToolType =
  (typeof GetAnalyticsSummaryParamsSmbToolType)[keyof typeof GetAnalyticsSummaryParamsSmbToolType];

export const getAnalyticsSummaryParamsSmbToolType: core.serialization.Schema<
  any,
  GetAnalyticsSummaryParamsSmbToolType
> = core.serialization.stringLiteral('get_analytics_summary');
