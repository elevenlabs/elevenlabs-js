import * as core from '../../core';
import {
  UpdateClientParamsSmbToolType,
  updateClientParamsSmbToolType,
} from './UpdateClientParamsSmbToolType';

/**
 * Update an existing client's information.
 */
export interface UpdateClientParams {
  smbToolType?: UpdateClientParamsSmbToolType;
}
/**
 * zurg schema for the UpdateClientParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateClientParams: core.serialization.Schema<any, UpdateClientParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateClientParamsSmbToolType).optional(),
    ),
  });
export const updateClientParamsResponse = updateClientParams;
export const updateClientParamsRequest = updateClientParams;
