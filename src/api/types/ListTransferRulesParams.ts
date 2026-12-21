import * as core from '../../core';
import {
  ListTransferRulesParamsSmbToolType,
  listTransferRulesParamsSmbToolType,
} from './ListTransferRulesParamsSmbToolType';

export interface ListTransferRulesParams {
  smbToolType?: ListTransferRulesParamsSmbToolType;
}
/**
 * zurg schema for the ListTransferRulesParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listTransferRulesParams: core.serialization.Schema<any, ListTransferRulesParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listTransferRulesParamsSmbToolType).optional(),
    ),
  });
export const listTransferRulesParamsResponse = listTransferRulesParams;
export const listTransferRulesParamsRequest = listTransferRulesParams;
