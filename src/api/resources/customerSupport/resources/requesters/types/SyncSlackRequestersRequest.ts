import * as core from '../../../../../../core';

export interface SyncSlackRequestersRequest {
  integrationConnectionId: string;
}
/**
 * zurg schema for the SyncSlackRequestersRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const syncSlackRequestersRequest: core.serialization.Schema<
  any,
  SyncSlackRequestersRequest
> = core.serialization.object({
  integrationConnectionId: core.serialization.property(
    'integration_connection_id',
    core.serialization.string(),
  ),
});
export const syncSlackRequestersRequestResponse = syncSlackRequestersRequest;
export const syncSlackRequestersRequestRequest = syncSlackRequestersRequest;
