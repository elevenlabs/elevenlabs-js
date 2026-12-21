import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookUsageType } from '../../api/types/WebhookUsageType';

export const WebhookUsageType: core.serialization.Schema<
  WebhookUsageType.Raw,
  ElevenLabs.WebhookUsageType
> = webhookUsageType;

export declare namespace WebhookUsageType {
  export type Raw =
    | 'ConvAI Agent Settings'
    | 'ConvAI Settings'
    | 'Voice Library Removal Notices'
    | 'Speech to Text'
    | 'Agent QA Evaluations'
    | 'ConvAI Alerting'
    | 'Flows'
    | 'Dubbing'
    | 'Support Tickets';
}
