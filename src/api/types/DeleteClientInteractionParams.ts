import * as core from '../../core';
import {
  DeleteClientInteractionParamsSmbToolType,
  deleteClientInteractionParamsSmbToolType,
} from './DeleteClientInteractionParamsSmbToolType';

export interface DeleteClientInteractionParams {
  smbToolType?: DeleteClientInteractionParamsSmbToolType;
}
/**
 * zurg schema for the DeleteClientInteractionParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteClientInteractionParams: core.serialization.Schema<
  any,
  DeleteClientInteractionParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => deleteClientInteractionParamsSmbToolType).optional(),
  ),
});
export const deleteClientInteractionParamsResponse = deleteClientInteractionParams;
export const deleteClientInteractionParamsRequest = deleteClientInteractionParams;
