import * as core from '../../core';
import {
  UpdateGroupSessionSeatsParamsSmbToolType,
  updateGroupSessionSeatsParamsSmbToolType,
} from './UpdateGroupSessionSeatsParamsSmbToolType';

/**
 * Change the seat count of an existing group session registration.
 */
export interface UpdateGroupSessionSeatsParams {
  smbToolType?: UpdateGroupSessionSeatsParamsSmbToolType;
}
/**
 * zurg schema for the UpdateGroupSessionSeatsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateGroupSessionSeatsParams: core.serialization.Schema<
  any,
  UpdateGroupSessionSeatsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => updateGroupSessionSeatsParamsSmbToolType).optional(),
  ),
});
export const updateGroupSessionSeatsParamsResponse = updateGroupSessionSeatsParams;
export const updateGroupSessionSeatsParamsRequest = updateGroupSessionSeatsParams;
