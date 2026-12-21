import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { postCallWebhookDeliveryStatus } from '../../api/types/PostCallWebhookDeliveryStatus';

export const PostCallWebhookDeliveryStatus: core.serialization.Schema<
  PostCallWebhookDeliveryStatus.Raw,
  ElevenLabs.PostCallWebhookDeliveryStatus
> = postCallWebhookDeliveryStatus;

export declare namespace PostCallWebhookDeliveryStatus {
  export type Raw = 'delivered' | 'retrying' | 'failed' | 'skipped';
}
