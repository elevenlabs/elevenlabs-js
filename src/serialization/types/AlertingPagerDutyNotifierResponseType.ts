import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingPagerDutyNotifierResponseType } from '../../api/types/AlertingPagerDutyNotifierResponseType';

export const AlertingPagerDutyNotifierResponseType: core.serialization.Schema<
  AlertingPagerDutyNotifierResponseType.Raw,
  ElevenLabs.AlertingPagerDutyNotifierResponseType
> = alertingPagerDutyNotifierResponseType;

export declare namespace AlertingPagerDutyNotifierResponseType {
  export type Raw = 'integration';
}
