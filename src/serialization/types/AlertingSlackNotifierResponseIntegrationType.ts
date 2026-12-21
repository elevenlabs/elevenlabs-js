import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSlackNotifierResponseIntegrationType } from '../../api/types/AlertingSlackNotifierResponseIntegrationType';

export const AlertingSlackNotifierResponseIntegrationType: core.serialization.Schema<
  AlertingSlackNotifierResponseIntegrationType.Raw,
  ElevenLabs.AlertingSlackNotifierResponseIntegrationType
> = alertingSlackNotifierResponseIntegrationType;

export declare namespace AlertingSlackNotifierResponseIntegrationType {
  export type Raw = 'slack';
}
