import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingPagerDutyNotifierResponseRequest,
  alertingPagerDutyNotifierResponseResponse,
} from '../../api/types/AlertingPagerDutyNotifierResponse';
import type { AlertingPagerDutyNotifierResponseIntegrationType } from './AlertingPagerDutyNotifierResponseIntegrationType';
import type { AlertingPagerDutyNotifierResponseType } from './AlertingPagerDutyNotifierResponseType';

export const AlertingPagerDutyNotifierResponse: core.serialization.Schema<
  AlertingPagerDutyNotifierResponse.Raw,
  ElevenLabs.AlertingPagerDutyNotifierResponse
> = alertingPagerDutyNotifierResponseResponse;

export declare namespace AlertingPagerDutyNotifierResponse {
  export interface Raw {
    type?: AlertingPagerDutyNotifierResponseType.Raw | null;
    integration_type?: AlertingPagerDutyNotifierResponseIntegrationType.Raw | null;
    connection_id: string;
  }
}
