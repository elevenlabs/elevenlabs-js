import * as core from '../../core';
import {
  ConfirmChangeParamsSmbToolType,
  confirmChangeParamsSmbToolType,
} from './ConfirmChangeParamsSmbToolType';

/**
 * The owner's spoken answer to changes the assistant read back to them.

Runs in the agent runtime rather than Reception: it needs the conversation's
chat to check the owner actually answered after hearing the changes.
 */
export interface ConfirmChangeParams {
  smbToolType?: ConfirmChangeParamsSmbToolType;
}
/**
 * zurg schema for the ConfirmChangeParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const confirmChangeParams: core.serialization.Schema<any, ConfirmChangeParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => confirmChangeParamsSmbToolType).optional(),
    ),
  });
export const confirmChangeParamsResponse = confirmChangeParams;
export const confirmChangeParamsRequest = confirmChangeParams;
