import * as core from '../../../../../../core';
import { ReassignPhoneRequest } from '../client/requests/ReassignPhoneRequest';

/**
 * Body for attaching a phone number to a different receptionist.
 */
export type { ReassignPhoneRequest };
/**
 * zurg schema for the ReassignPhoneRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const reassignPhoneRequest = core.serialization.object({
  customerFacingAgentId: core.serialization.property(
    'customer_facing_agent_id',
    core.serialization.string(),
  ),
});
export const reassignPhoneRequestResponse = reassignPhoneRequest;
export const reassignPhoneRequestRequest = reassignPhoneRequest;
