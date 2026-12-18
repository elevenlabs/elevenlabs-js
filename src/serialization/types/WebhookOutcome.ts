import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookOutcome } from '../../api/types/WebhookOutcome';

export const WebhookOutcome: core.serialization.Schema<
  WebhookOutcome.Raw,
  ElevenLabs.WebhookOutcome
> = webhookOutcome;

export declare namespace WebhookOutcome {
  export type Raw =
    | 'delivered'
    | 'failed_retry_scheduled'
    | 'failed_exhausted'
    | 'failed_no_retry'
    | 'failed_retry_error'
    | 'dropped_queue_full'
    | 'dropped_payload_too_large'
    | 'skipped_disabled'
    | 'not_sent_configuration';
}
