import * as core from '../../core';
import {
  DeleteTransferRuleParamsSmbToolType,
  deleteTransferRuleParamsSmbToolType,
} from './DeleteTransferRuleParamsSmbToolType';

export interface DeleteTransferRuleParams {
  smbToolType?: DeleteTransferRuleParamsSmbToolType;
}
/**
 * zurg schema for the DeleteTransferRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteTransferRuleParams: core.serialization.Schema<any, DeleteTransferRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteTransferRuleParamsSmbToolType).optional(),
    ),
  });
export const deleteTransferRuleParamsResponse = deleteTransferRuleParams;
export const deleteTransferRuleParamsRequest = deleteTransferRuleParams;
