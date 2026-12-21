import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  recipientDeliveryCountsRequest,
  recipientDeliveryCountsResponse,
} from '../../api/types/RecipientDeliveryCounts';

export const RecipientDeliveryCounts: core.serialization.Schema<
  RecipientDeliveryCounts.Raw,
  ElevenLabs.RecipientDeliveryCounts
> = recipientDeliveryCountsResponse;

export declare namespace RecipientDeliveryCounts {
  export interface Raw {
    sent?: number | null;
    delivered?: number | null;
    read?: number | null;
    replied?: number | null;
    failed?: number | null;
  }
}
