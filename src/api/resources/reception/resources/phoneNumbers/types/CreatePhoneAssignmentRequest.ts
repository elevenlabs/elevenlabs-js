import * as core from '../../../../../../core';
import {
  ApplicationNumberType,
  applicationNumberType,
} from '../../../../../types/ApplicationNumberType';
import { CreatePhoneAssignmentRequest } from '../client/requests/CreatePhoneAssignmentRequest';

/**
 * Body for giving a receptionist a phone number.
 */
export type { CreatePhoneAssignmentRequest };
/**
 * zurg schema for the CreatePhoneAssignmentRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createPhoneAssignmentRequest = core.serialization.object({
  customerFacingAgentId: core.serialization.property(
    'customer_facing_agent_id',
    core.serialization.string(),
  ),
  areaCodes: core.serialization.property(
    'area_codes',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  numberType: core.serialization.property(
    'number_type',
    core.serialization.lazy(() => applicationNumberType).optional(),
  ),
  idempotencyKey: core.serialization.property(
    'idempotency_key',
    core.serialization.string().optional(),
  ),
});
export const createPhoneAssignmentRequestResponse = createPhoneAssignmentRequest;
export const createPhoneAssignmentRequestRequest = createPhoneAssignmentRequest;
