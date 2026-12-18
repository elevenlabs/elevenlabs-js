import * as core from '../../core';
import {
  CancelGroupSessionRegistrationParamsSmbToolType,
  cancelGroupSessionRegistrationParamsSmbToolType,
} from './CancelGroupSessionRegistrationParamsSmbToolType';

/**
 * Cancel a single client's registration for a group session.
 */
export interface CancelGroupSessionRegistrationParams {
  smbToolType?: CancelGroupSessionRegistrationParamsSmbToolType;
}
/**
 * zurg schema for the CancelGroupSessionRegistrationParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const cancelGroupSessionRegistrationParams: core.serialization.Schema<
  any,
  CancelGroupSessionRegistrationParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => cancelGroupSessionRegistrationParamsSmbToolType).optional(),
  ),
});
export const cancelGroupSessionRegistrationParamsResponse = cancelGroupSessionRegistrationParams;
export const cancelGroupSessionRegistrationParamsRequest = cancelGroupSessionRegistrationParams;
