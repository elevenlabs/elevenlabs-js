import * as core from '../../core';
import {
  AlertingPagerDutyNotifierResponseType,
  alertingPagerDutyNotifierResponseType,
} from './AlertingPagerDutyNotifierResponseType';
import {
  AlertingPagerDutyNotifierResponseIntegrationType,
  alertingPagerDutyNotifierResponseIntegrationType,
} from './AlertingPagerDutyNotifierResponseIntegrationType';

export interface AlertingPagerDutyNotifierResponse {
  type?: AlertingPagerDutyNotifierResponseType;
  integrationType?: AlertingPagerDutyNotifierResponseIntegrationType;
  connectionId: string;
}
/**
 * zurg schema for the AlertingPagerDutyNotifierResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingPagerDutyNotifierResponse_3: core.serialization.Schema<
  any,
  AlertingPagerDutyNotifierResponse
> = core.serialization.object({
  type: core.serialization.lazy(() => alertingPagerDutyNotifierResponseType).optional(),
  integrationType: core.serialization.property(
    'integration_type',
    core.serialization.lazy(() => alertingPagerDutyNotifierResponseIntegrationType).optional(),
  ),
  connectionId: core.serialization.property('connection_id', core.serialization.string()),
});
export const alertingPagerDutyNotifierResponseResponse = alertingPagerDutyNotifierResponse_3;
export const alertingPagerDutyNotifierResponseRequest = alertingPagerDutyNotifierResponse_3;
