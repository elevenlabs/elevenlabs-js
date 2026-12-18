import * as core from '../../core';
import {
  CreateClientParamsSmbToolType,
  createClientParamsSmbToolType,
} from './CreateClientParamsSmbToolType';

/**
 * Create a new client in the system.
 */
export interface CreateClientParams {
  smbToolType?: CreateClientParamsSmbToolType;
}
/**
 * zurg schema for the CreateClientParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createClientParams: core.serialization.Schema<any, CreateClientParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createClientParamsSmbToolType).optional(),
    ),
  });
export const createClientParamsResponse = createClientParams;
export const createClientParamsRequest = createClientParams;
