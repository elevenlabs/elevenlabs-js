import * as core from '../../core';
import {
  OptOutSmsReminderParamsSmbToolType,
  optOutSmsReminderParamsSmbToolType,
} from './OptOutSmsReminderParamsSmbToolType';

export interface OptOutSmsReminderParams {
  smbToolType?: OptOutSmsReminderParamsSmbToolType;
}
/**
 * zurg schema for the OptOutSmsReminderParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const optOutSmsReminderParams: core.serialization.Schema<any, OptOutSmsReminderParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => optOutSmsReminderParamsSmbToolType).optional(),
    ),
  });
export const optOutSmsReminderParamsResponse = optOutSmsReminderParams;
export const optOutSmsReminderParamsRequest = optOutSmsReminderParams;
