import * as core from '../../core';
import {
  AlertingIntegrationNotifierResponseIntegrationType,
  alertingIntegrationNotifierResponseIntegrationType,
} from './AlertingIntegrationNotifierResponseIntegrationType';

export interface AlertingIntegrationNotifierResponse {
  integrationType?: AlertingIntegrationNotifierResponseIntegrationType;
  connectionId: string;
  channelId?: string;
}
/**
 * zurg schema for the AlertingIntegrationNotifierResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingIntegrationNotifierResponse_3: core.serialization.Schema<
  any,
  AlertingIntegrationNotifierResponse
> = core.serialization.object({
  integrationType: core.serialization.property(
    'integration_type',
    core.serialization.lazy(() => alertingIntegrationNotifierResponseIntegrationType).optional(),
  ),
  connectionId: core.serialization.property('connection_id', core.serialization.string()),
  channelId: core.serialization.property('channel_id', core.serialization.string().optional()),
});
export const alertingIntegrationNotifierResponseResponse = alertingIntegrationNotifierResponse_3;
export const alertingIntegrationNotifierResponseRequest = alertingIntegrationNotifierResponse_3;
