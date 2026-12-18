import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSlackNotifierResponseType } from '../../api/types/AlertingSlackNotifierResponseType';

export const AlertingSlackNotifierResponseType: core.serialization.Schema<
  AlertingSlackNotifierResponseType.Raw,
  ElevenLabs.AlertingSlackNotifierResponseType
> = alertingSlackNotifierResponseType;

export declare namespace AlertingSlackNotifierResponseType {
  export type Raw = 'integration';
}
