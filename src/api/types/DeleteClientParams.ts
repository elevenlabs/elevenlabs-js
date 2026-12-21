import * as core from '../../core';
import {
  DeleteClientParamsSmbToolType,
  deleteClientParamsSmbToolType,
} from './DeleteClientParamsSmbToolType';

/**
 * Delete a client, cascading deletion of all their appointments first.
 */
export interface DeleteClientParams {
  smbToolType?: DeleteClientParamsSmbToolType;
}
/**
 * zurg schema for the DeleteClientParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteClientParams: core.serialization.Schema<any, DeleteClientParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteClientParamsSmbToolType).optional(),
    ),
  });
export const deleteClientParamsResponse = deleteClientParams;
export const deleteClientParamsRequest = deleteClientParams;
