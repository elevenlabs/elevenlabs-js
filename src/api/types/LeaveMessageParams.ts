import * as core from '../../core';
import {
  LeaveMessageParamsSmbToolType,
  leaveMessageParamsSmbToolType,
} from './LeaveMessageParamsSmbToolType';

export interface LeaveMessageParams {
  smbToolType?: LeaveMessageParamsSmbToolType;
}
/**
 * zurg schema for the LeaveMessageParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const leaveMessageParams: core.serialization.Schema<any, LeaveMessageParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => leaveMessageParamsSmbToolType).optional(),
    ),
  });
export const leaveMessageParamsResponse = leaveMessageParams;
export const leaveMessageParamsRequest = leaveMessageParams;
