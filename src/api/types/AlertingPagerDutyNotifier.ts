import * as core from '../../core';
import {
  AlertingPagerDutyNotifierType,
  alertingPagerDutyNotifierType,
} from './AlertingPagerDutyNotifierType';
import {
  AlertingPagerDutyNotifierIntegrationType,
  alertingPagerDutyNotifierIntegrationType,
} from './AlertingPagerDutyNotifierIntegrationType';

export interface AlertingPagerDutyNotifier {
  type?: AlertingPagerDutyNotifierType;
  integrationType?: AlertingPagerDutyNotifierIntegrationType;
  /** ID of the workspace integration connection to deliver alert lifecycle notifications to. The connection's integration must have the monitoring capability and match ``integration_type``. */
  connectionId: string;
}
/**
 * zurg schema for the AlertingPagerDutyNotifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingPagerDutyNotifier: core.serialization.Schema<any, AlertingPagerDutyNotifier> =
  core.serialization.object({
    type: core.serialization.lazy(() => alertingPagerDutyNotifierType).optional(),
    integrationType: core.serialization.property(
      'integration_type',
      core.serialization.lazy(() => alertingPagerDutyNotifierIntegrationType).optional(),
    ),
    connectionId: core.serialization.property('connection_id', core.serialization.string()),
  });
export const alertingPagerDutyNotifierResponse = alertingPagerDutyNotifier;
export const alertingPagerDutyNotifierRequest = alertingPagerDutyNotifier;
