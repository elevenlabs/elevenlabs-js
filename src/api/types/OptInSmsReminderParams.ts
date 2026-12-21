import * as core from '../../core';
import {
  OptInSmsReminderParamsSmbToolType,
  optInSmsReminderParamsSmbToolType,
} from './OptInSmsReminderParamsSmbToolType';

export interface OptInSmsReminderParams {
  smbToolType?: OptInSmsReminderParamsSmbToolType;
}
/**
 * zurg schema for the OptInSmsReminderParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const optInSmsReminderParams: core.serialization.Schema<any, OptInSmsReminderParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => optInSmsReminderParamsSmbToolType).optional(),
    ),
  });
export const optInSmsReminderParamsResponse = optInSmsReminderParams;
export const optInSmsReminderParamsRequest = optInSmsReminderParams;
