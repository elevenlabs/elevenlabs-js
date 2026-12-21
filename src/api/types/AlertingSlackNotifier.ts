import * as core from '../../core';
import { AlertingSlackNotifierType, alertingSlackNotifierType } from './AlertingSlackNotifierType';
import {
  AlertingSlackNotifierIntegrationType,
  alertingSlackNotifierIntegrationType,
} from './AlertingSlackNotifierIntegrationType';

export interface AlertingSlackNotifier {
  type?: AlertingSlackNotifierType;
  integrationType?: AlertingSlackNotifierIntegrationType;
  /** ID of the workspace integration connection to deliver alert lifecycle notifications to. The connection's integration must have the monitoring capability and match ``integration_type``. */
  connectionId: string;
  /** ID of the Slack channel to post alert notifications to, e.g. ``C0123456789``. The Slack app must be a member of the channel and have the ``chat:write`` scope, or ``chat:write.public`` for public channels it has not joined. */
  channelId: string;
}
/**
 * zurg schema for the AlertingSlackNotifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingSlackNotifier: core.serialization.Schema<any, AlertingSlackNotifier> =
  core.serialization.object({
    type: core.serialization.lazy(() => alertingSlackNotifierType).optional(),
    integrationType: core.serialization.property(
      'integration_type',
      core.serialization.lazy(() => alertingSlackNotifierIntegrationType).optional(),
    ),
    connectionId: core.serialization.property('connection_id', core.serialization.string()),
    channelId: core.serialization.property('channel_id', core.serialization.string()),
  });
export const alertingSlackNotifierResponse = alertingSlackNotifier;
export const alertingSlackNotifierRequest = alertingSlackNotifier;
