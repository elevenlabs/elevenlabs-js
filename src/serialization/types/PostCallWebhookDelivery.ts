import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postCallWebhookDeliveryRequest,
  postCallWebhookDeliveryResponse,
} from '../../api/types/PostCallWebhookDelivery';
import type { PostCallWebhookDeliveryReason } from './PostCallWebhookDeliveryReason';
import type { PostCallWebhookDeliveryStatus } from './PostCallWebhookDeliveryStatus';

export const PostCallWebhookDelivery: core.serialization.Schema<
  PostCallWebhookDelivery.Raw,
  ElevenLabs.PostCallWebhookDelivery
> = postCallWebhookDeliveryResponse;

export declare namespace PostCallWebhookDelivery {
  export interface Raw {
    status: PostCallWebhookDeliveryStatus.Raw;
    reason: PostCallWebhookDeliveryReason.Raw | null;
    http_status_code: number | null;
    webhook_id: string | null;
    attempts: number;
    updated_at_unix_secs: number;
  }
}
