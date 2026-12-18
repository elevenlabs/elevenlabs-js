import * as core from '../../core';
import {
  CreateClientInteractionParamsSmbToolType,
  createClientInteractionParamsSmbToolType,
} from './CreateClientInteractionParamsSmbToolType';

export interface CreateClientInteractionParams {
  smbToolType?: CreateClientInteractionParamsSmbToolType;
}
/**
 * zurg schema for the CreateClientInteractionParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createClientInteractionParams: core.serialization.Schema<
  any,
  CreateClientInteractionParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => createClientInteractionParamsSmbToolType).optional(),
  ),
});
export const createClientInteractionParamsResponse = createClientInteractionParams;
export const createClientInteractionParamsRequest = createClientInteractionParams;
