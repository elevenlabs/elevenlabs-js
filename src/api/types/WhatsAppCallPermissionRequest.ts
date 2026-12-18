import * as core from '../../core';
import {
  WhatsAppCallPermissionRequestState,
  whatsAppCallPermissionRequestState,
} from './WhatsAppCallPermissionRequestState';

export interface WhatsAppCallPermissionRequest {
  state: WhatsAppCallPermissionRequestState;
  requestedAtUnix?: number;
  respondedAtUnix?: number;
  permanent?: boolean;
  grantedByUserCall?: boolean;
}
/**
 * zurg schema for the WhatsAppCallPermissionRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppCallPermissionRequest: core.serialization.Schema<
  any,
  WhatsAppCallPermissionRequest
> = core.serialization.object({
  state: core.serialization.lazy(() => whatsAppCallPermissionRequestState),
  requestedAtUnix: core.serialization.property(
    'requested_at_unix',
    core.serialization.number().optional(),
  ),
  respondedAtUnix: core.serialization.property(
    'responded_at_unix',
    core.serialization.number().optional(),
  ),
  permanent: core.serialization.boolean().optional(),
  grantedByUserCall: core.serialization.property(
    'granted_by_user_call',
    core.serialization.boolean().optional(),
  ),
});
export const whatsAppCallPermissionRequestResponse = whatsAppCallPermissionRequest;
export const whatsAppCallPermissionRequestRequest = whatsAppCallPermissionRequest;
