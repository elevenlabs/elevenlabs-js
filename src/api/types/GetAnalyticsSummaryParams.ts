import * as core from '../../core';
import {
  GetAnalyticsSummaryParamsSmbToolType,
  getAnalyticsSummaryParamsSmbToolType,
} from './GetAnalyticsSummaryParamsSmbToolType';

/**
 * Get a summary of key business analytics for a time period.
 */
export interface GetAnalyticsSummaryParams {
  smbToolType?: GetAnalyticsSummaryParamsSmbToolType;
}
/**
 * zurg schema for the GetAnalyticsSummaryParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAnalyticsSummaryParams: core.serialization.Schema<any, GetAnalyticsSummaryParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => getAnalyticsSummaryParamsSmbToolType).optional(),
    ),
  });
export const getAnalyticsSummaryParamsResponse = getAnalyticsSummaryParams;
export const getAnalyticsSummaryParamsRequest = getAnalyticsSummaryParams;
