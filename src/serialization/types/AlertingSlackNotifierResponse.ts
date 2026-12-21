import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSlackNotifierResponseRequest,
  alertingSlackNotifierResponseResponse,
} from '../../api/types/AlertingSlackNotifierResponse';
import type { AlertingSlackNotifierResponseIntegrationType } from './AlertingSlackNotifierResponseIntegrationType';
import type { AlertingSlackNotifierResponseType } from './AlertingSlackNotifierResponseType';

export const AlertingSlackNotifierResponse: core.serialization.Schema<
  AlertingSlackNotifierResponse.Raw,
  ElevenLabs.AlertingSlackNotifierResponse
> = alertingSlackNotifierResponseResponse;

export declare namespace AlertingSlackNotifierResponse {
  export interface Raw {
    type?: AlertingSlackNotifierResponseType.Raw | null;
    integration_type?: AlertingSlackNotifierResponseIntegrationType.Raw | null;
    connection_id: string;
    channel_id: string;
  }
}
