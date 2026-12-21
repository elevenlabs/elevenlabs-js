import * as core from '../../core';
import {
  UpdateTransferRuleParamsSmbToolType,
  updateTransferRuleParamsSmbToolType,
} from './UpdateTransferRuleParamsSmbToolType';

export interface UpdateTransferRuleParams {
  smbToolType?: UpdateTransferRuleParamsSmbToolType;
  /** Whether to offer the post_dial_digits parameter, set from the receptionists' enable_play_keypad_touch_tone_tool config. Digits saved while that is off are dropped when the receptionist is built, so the parameter is hidden rather than accepted and ignored. */
  postDialDigitsEnabled?: boolean;
}
/**
 * zurg schema for the UpdateTransferRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateTransferRuleParams: core.serialization.Schema<any, UpdateTransferRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateTransferRuleParamsSmbToolType).optional(),
    ),
    postDialDigitsEnabled: core.serialization.property(
      'post_dial_digits_enabled',
      core.serialization.boolean().optional(),
    ),
  });
export const updateTransferRuleParamsResponse = updateTransferRuleParams;
export const updateTransferRuleParamsRequest = updateTransferRuleParams;
