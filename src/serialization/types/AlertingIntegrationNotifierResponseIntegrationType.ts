import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingIntegrationNotifierResponseIntegrationType } from '../../api/types/AlertingIntegrationNotifierResponseIntegrationType';

export const AlertingIntegrationNotifierResponseIntegrationType: core.serialization.Schema<
  AlertingIntegrationNotifierResponseIntegrationType.Raw,
  ElevenLabs.AlertingIntegrationNotifierResponseIntegrationType
> = alertingIntegrationNotifierResponseIntegrationType;

export declare namespace AlertingIntegrationNotifierResponseIntegrationType {
  export type Raw = 'pagerduty' | 'slack';
}
