import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSlackNotifierIntegrationType } from '../../api/types/AlertingSlackNotifierIntegrationType';

export const AlertingSlackNotifierIntegrationType: core.serialization.Schema<
  AlertingSlackNotifierIntegrationType.Raw,
  ElevenLabs.AlertingSlackNotifierIntegrationType
> = alertingSlackNotifierIntegrationType;

export declare namespace AlertingSlackNotifierIntegrationType {
  export type Raw = 'slack';
}
