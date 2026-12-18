import * as core from '../../core';
import {
  ListCustomerFacingAgentsParamsSmbToolType,
  listCustomerFacingAgentsParamsSmbToolType,
} from './ListCustomerFacingAgentsParamsSmbToolType';

/**
 * List every customer-facing agent on the workspace.

The assistant uses this whenever it needs to act on a specific customer-facing
agent (rules, config edits, etc.) so it can pick the right ``agent_id`` to pass
to mutating tools. Mirrors the ``list_services`` / ``list_clients``
pattern: read once, then mutate by id.
 */
export interface ListCustomerFacingAgentsParams {
  smbToolType?: ListCustomerFacingAgentsParamsSmbToolType;
}
/**
 * zurg schema for the ListCustomerFacingAgentsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listCustomerFacingAgentsParams: core.serialization.Schema<
  any,
  ListCustomerFacingAgentsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => listCustomerFacingAgentsParamsSmbToolType).optional(),
  ),
});
export const listCustomerFacingAgentsParamsResponse = listCustomerFacingAgentsParams;
export const listCustomerFacingAgentsParamsRequest = listCustomerFacingAgentsParams;
