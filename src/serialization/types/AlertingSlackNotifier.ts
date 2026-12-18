import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSlackNotifierRequest,
  alertingSlackNotifierResponse,
} from '../../api/types/AlertingSlackNotifier';
import type { AlertingSlackNotifierIntegrationType } from './AlertingSlackNotifierIntegrationType';
import type { AlertingSlackNotifierType } from './AlertingSlackNotifierType';

export const AlertingSlackNotifier: core.serialization.Schema<
  AlertingSlackNotifier.Raw,
  ElevenLabs.AlertingSlackNotifier
> = alertingSlackNotifierResponse;

export declare namespace AlertingSlackNotifier {
  export interface Raw {
    type?: AlertingSlackNotifierType.Raw | null;
    integration_type?: AlertingSlackNotifierIntegrationType.Raw | null;
    connection_id: string;
    channel_id: string;
  }
}
