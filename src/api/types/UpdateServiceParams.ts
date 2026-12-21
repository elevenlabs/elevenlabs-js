import * as core from '../../core';
import {
  UpdateServiceParamsSmbToolType,
  updateServiceParamsSmbToolType,
} from './UpdateServiceParamsSmbToolType';

/**
 * Update an existing service's information.
 */
export interface UpdateServiceParams {
  smbToolType?: UpdateServiceParamsSmbToolType;
}
/**
 * zurg schema for the UpdateServiceParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateServiceParams: core.serialization.Schema<any, UpdateServiceParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateServiceParamsSmbToolType).optional(),
    ),
  });
export const updateServiceParamsResponse = updateServiceParams;
export const updateServiceParamsRequest = updateServiceParams;
