import * as core from '../../core';
import {
  AlertingSlackNotifierResponseType,
  alertingSlackNotifierResponseType,
} from './AlertingSlackNotifierResponseType';
import {
  AlertingSlackNotifierResponseIntegrationType,
  alertingSlackNotifierResponseIntegrationType,
} from './AlertingSlackNotifierResponseIntegrationType';

export interface AlertingSlackNotifierResponse {
  type?: AlertingSlackNotifierResponseType;
  integrationType?: AlertingSlackNotifierResponseIntegrationType;
  connectionId: string;
  channelId: string;
}
/**
 * zurg schema for the AlertingSlackNotifierResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingSlackNotifierResponse_3: core.serialization.Schema<
  any,
  AlertingSlackNotifierResponse
> = core.serialization.object({
  type: core.serialization.lazy(() => alertingSlackNotifierResponseType).optional(),
  integrationType: core.serialization.property(
    'integration_type',
    core.serialization.lazy(() => alertingSlackNotifierResponseIntegrationType).optional(),
  ),
  connectionId: core.serialization.property('connection_id', core.serialization.string()),
  channelId: core.serialization.property('channel_id', core.serialization.string()),
});
export const alertingSlackNotifierResponseResponse = alertingSlackNotifierResponse_3;
export const alertingSlackNotifierResponseRequest = alertingSlackNotifierResponse_3;
