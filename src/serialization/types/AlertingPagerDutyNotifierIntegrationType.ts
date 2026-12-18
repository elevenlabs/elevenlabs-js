import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingPagerDutyNotifierIntegrationType } from '../../api/types/AlertingPagerDutyNotifierIntegrationType';

export const AlertingPagerDutyNotifierIntegrationType: core.serialization.Schema<
  AlertingPagerDutyNotifierIntegrationType.Raw,
  ElevenLabs.AlertingPagerDutyNotifierIntegrationType
> = alertingPagerDutyNotifierIntegrationType;

export declare namespace AlertingPagerDutyNotifierIntegrationType {
  export type Raw = 'pagerduty';
}
