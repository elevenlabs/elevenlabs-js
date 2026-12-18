import * as core from '../../core';
import {
  RegisterForGroupSessionParamsSmbToolType,
  registerForGroupSessionParamsSmbToolType,
} from './RegisterForGroupSessionParamsSmbToolType';

/**
 * Register a client for a scheduled group session.
 */
export interface RegisterForGroupSessionParams {
  smbToolType?: RegisterForGroupSessionParamsSmbToolType;
}
/**
 * zurg schema for the RegisterForGroupSessionParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const registerForGroupSessionParams: core.serialization.Schema<
  any,
  RegisterForGroupSessionParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => registerForGroupSessionParamsSmbToolType).optional(),
  ),
});
export const registerForGroupSessionParamsResponse = registerForGroupSessionParams;
export const registerForGroupSessionParamsRequest = registerForGroupSessionParams;
