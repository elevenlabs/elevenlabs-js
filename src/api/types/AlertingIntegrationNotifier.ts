import * as core from '../../core';
import {
  AlertingIntegrationNotifierIntegrationType,
  alertingIntegrationNotifierIntegrationType,
} from './AlertingIntegrationNotifierIntegrationType';

export interface AlertingIntegrationNotifier {
  /** Integration to deliver to. The server treats an omitted value as ``pagerduty``. */
  integrationType?: AlertingIntegrationNotifierIntegrationType;
  /** ID of the workspace integration connection to deliver alert lifecycle notifications to. The connection's integration must have the monitoring capability and match ``integration_type``. */
  connectionId: string;
  /** ID of the Slack channel to post alert notifications to, e.g. ``C0123456789``. Required when ``integration_type`` is ``slack``. The Slack app must be a member of the channel and have the ``chat:write`` scope, or ``chat:write.public`` for public channels it has not joined. */
  channelId?: string;
}
/**
 * zurg schema for the AlertingIntegrationNotifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingIntegrationNotifier: core.serialization.Schema<
  any,
  AlertingIntegrationNotifier
> = core.serialization.object({
  integrationType: core.serialization.property(
    'integration_type',
    core.serialization.lazy(() => alertingIntegrationNotifierIntegrationType).optional(),
  ),
  connectionId: core.serialization.property('connection_id', core.serialization.string()),
  channelId: core.serialization.property('channel_id', core.serialization.string().optional()),
});
export const alertingIntegrationNotifierResponse = alertingIntegrationNotifier;
export const alertingIntegrationNotifierRequest = alertingIntegrationNotifier;
