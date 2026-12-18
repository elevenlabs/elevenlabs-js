import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingIntegrationNotifierIntegrationType } from '../../api/types/AlertingIntegrationNotifierIntegrationType';

export const AlertingIntegrationNotifierIntegrationType: core.serialization.Schema<
  AlertingIntegrationNotifierIntegrationType.Raw,
  ElevenLabs.AlertingIntegrationNotifierIntegrationType
> = alertingIntegrationNotifierIntegrationType;

export declare namespace AlertingIntegrationNotifierIntegrationType {
  export type Raw = 'pagerduty' | 'slack';
}
