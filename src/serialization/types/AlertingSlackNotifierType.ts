import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSlackNotifierType } from '../../api/types/AlertingSlackNotifierType';

export const AlertingSlackNotifierType: core.serialization.Schema<
  AlertingSlackNotifierType.Raw,
  ElevenLabs.AlertingSlackNotifierType
> = alertingSlackNotifierType;

export declare namespace AlertingSlackNotifierType {
  export type Raw = 'integration';
}
