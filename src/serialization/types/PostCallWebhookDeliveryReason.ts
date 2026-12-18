import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { postCallWebhookDeliveryReason } from '../../api/types/PostCallWebhookDeliveryReason';

export const PostCallWebhookDeliveryReason: core.serialization.Schema<
  PostCallWebhookDeliveryReason.Raw,
  ElevenLabs.PostCallWebhookDeliveryReason
> = postCallWebhookDeliveryReason;

export declare namespace PostCallWebhookDeliveryReason {
  export type Raw =
    | 'not_configured'
    | 'webhook_disabled'
    | 'webhook_auto_disabled'
    | 'webhook_not_found'
    | 'configuration_error'
    | 'redaction_failed'
    | 'persistent_session'
    | 'no_audio'
    | 'internal_error'
    | 'timeout'
    | 'connection_error'
    | 'http_error'
    | 'retry_queue_full';
}
