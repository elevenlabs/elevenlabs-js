import * as core from '../../core';
import {
  CreateLocationParamsSmbToolType,
  createLocationParamsSmbToolType,
} from './CreateLocationParamsSmbToolType';

export interface CreateLocationParams {
  smbToolType?: CreateLocationParamsSmbToolType;
}
/**
 * zurg schema for the CreateLocationParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createLocationParams: core.serialization.Schema<any, CreateLocationParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createLocationParamsSmbToolType).optional(),
    ),
  });
export const createLocationParamsResponse = createLocationParams;
export const createLocationParamsRequest = createLocationParams;
