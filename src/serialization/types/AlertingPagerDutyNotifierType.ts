import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingPagerDutyNotifierType } from '../../api/types/AlertingPagerDutyNotifierType';

export const AlertingPagerDutyNotifierType: core.serialization.Schema<
  AlertingPagerDutyNotifierType.Raw,
  ElevenLabs.AlertingPagerDutyNotifierType
> = alertingPagerDutyNotifierType;

export declare namespace AlertingPagerDutyNotifierType {
  export type Raw = 'integration';
}
