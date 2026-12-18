import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingIntegrationNotifierRequest,
  alertingIntegrationNotifierResponse,
} from '../../api/types/AlertingIntegrationNotifier';
import type { AlertingIntegrationNotifierIntegrationType } from './AlertingIntegrationNotifierIntegrationType';

export const AlertingIntegrationNotifier: core.serialization.Schema<
  AlertingIntegrationNotifier.Raw,
  ElevenLabs.AlertingIntegrationNotifier
> = alertingIntegrationNotifierResponse;

export declare namespace AlertingIntegrationNotifier {
  export interface Raw {
    integration_type?: AlertingIntegrationNotifierIntegrationType.Raw | null;
    connection_id: string;
    channel_id?: string | null;
  }
}
