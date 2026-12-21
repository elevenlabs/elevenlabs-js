import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingPagerDutyNotifierRequest,
  alertingPagerDutyNotifierResponse,
} from '../../api/types/AlertingPagerDutyNotifier';
import type { AlertingPagerDutyNotifierIntegrationType } from './AlertingPagerDutyNotifierIntegrationType';
import type { AlertingPagerDutyNotifierType } from './AlertingPagerDutyNotifierType';

export const AlertingPagerDutyNotifier: core.serialization.Schema<
  AlertingPagerDutyNotifier.Raw,
  ElevenLabs.AlertingPagerDutyNotifier
> = alertingPagerDutyNotifierResponse;

export declare namespace AlertingPagerDutyNotifier {
  export interface Raw {
    type?: AlertingPagerDutyNotifierType.Raw | null;
    integration_type?: AlertingPagerDutyNotifierIntegrationType.Raw | null;
    connection_id: string;
  }
}
