import * as core from '../../core';
import {
  CreateTransferRuleParamsSmbToolType,
  createTransferRuleParamsSmbToolType,
} from './CreateTransferRuleParamsSmbToolType';

export interface CreateTransferRuleParams {
  smbToolType?: CreateTransferRuleParamsSmbToolType;
  /** Whether to offer the post_dial_digits parameter, set from the receptionists' enable_play_keypad_touch_tone_tool config. Digits saved while that is off are dropped when the receptionist is built, so the parameter is hidden rather than accepted and ignored. */
  postDialDigitsEnabled?: boolean;
}
/**
 * zurg schema for the CreateTransferRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTransferRuleParams: core.serialization.Schema<any, CreateTransferRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createTransferRuleParamsSmbToolType).optional(),
    ),
    postDialDigitsEnabled: core.serialization.property(
      'post_dial_digits_enabled',
      core.serialization.boolean().optional(),
    ),
  });
export const createTransferRuleParamsResponse = createTransferRuleParams;
export const createTransferRuleParamsRequest = createTransferRuleParams;
