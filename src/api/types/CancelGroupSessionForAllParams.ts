import * as core from '../../core';
import {
  CancelGroupSessionForAllParamsSmbToolType,
  cancelGroupSessionForAllParamsSmbToolType,
} from './CancelGroupSessionForAllParamsSmbToolType';

/**
 * Cancel an entire group session and notify every registered participant.
Destructive -- prefer ``cancel_group_session_registration`` for cancelling
a single attendee.
 */
export interface CancelGroupSessionForAllParams {
  smbToolType?: CancelGroupSessionForAllParamsSmbToolType;
}
/**
 * zurg schema for the CancelGroupSessionForAllParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const cancelGroupSessionForAllParams: core.serialization.Schema<
  any,
  CancelGroupSessionForAllParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => cancelGroupSessionForAllParamsSmbToolType).optional(),
  ),
});
export const cancelGroupSessionForAllParamsResponse = cancelGroupSessionForAllParams;
export const cancelGroupSessionForAllParamsRequest = cancelGroupSessionForAllParams;
