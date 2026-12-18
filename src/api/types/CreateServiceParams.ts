import * as core from '../../core';
import {
  CreateServiceParamsSmbToolType,
  createServiceParamsSmbToolType,
} from './CreateServiceParamsSmbToolType';

/**
 * Create a new service (classic, rental, or group) in the system.
 */
export interface CreateServiceParams {
  smbToolType?: CreateServiceParamsSmbToolType;
}
/**
 * zurg schema for the CreateServiceParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createServiceParams: core.serialization.Schema<any, CreateServiceParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createServiceParamsSmbToolType).optional(),
    ),
  });
export const createServiceParamsResponse = createServiceParams;
export const createServiceParamsRequest = createServiceParams;
