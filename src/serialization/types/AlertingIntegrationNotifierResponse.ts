import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingIntegrationNotifierResponseRequest,
  alertingIntegrationNotifierResponseResponse,
} from '../../api/types/AlertingIntegrationNotifierResponse';
import type { AlertingIntegrationNotifierResponseIntegrationType } from './AlertingIntegrationNotifierResponseIntegrationType';

export const AlertingIntegrationNotifierResponse: core.serialization.Schema<
  AlertingIntegrationNotifierResponse.Raw,
  ElevenLabs.AlertingIntegrationNotifierResponse
> = alertingIntegrationNotifierResponseResponse;

export declare namespace AlertingIntegrationNotifierResponse {
  export interface Raw {
    integration_type?: AlertingIntegrationNotifierResponseIntegrationType.Raw | null;
    connection_id: string;
    channel_id?: string | null;
  }
}
