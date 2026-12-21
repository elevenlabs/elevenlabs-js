import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingPagerDutyNotifierResponseIntegrationType } from '../../api/types/AlertingPagerDutyNotifierResponseIntegrationType';

export const AlertingPagerDutyNotifierResponseIntegrationType: core.serialization.Schema<
  AlertingPagerDutyNotifierResponseIntegrationType.Raw,
  ElevenLabs.AlertingPagerDutyNotifierResponseIntegrationType
> = alertingPagerDutyNotifierResponseIntegrationType;

export declare namespace AlertingPagerDutyNotifierResponseIntegrationType {
  export type Raw = 'pagerduty';
}
