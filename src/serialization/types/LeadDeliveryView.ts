import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  leadDeliveryViewRequest,
  leadDeliveryViewResponse,
} from '../../api/types/LeadDeliveryView';
import type { BatchCallRecipientStatus } from './BatchCallRecipientStatus';
import type { LeadDeliveryViewStage } from './LeadDeliveryViewStage';

export const LeadDeliveryView: core.serialization.Schema<
  LeadDeliveryView.Raw,
  ElevenLabs.LeadDeliveryView
> = leadDeliveryViewResponse;

export declare namespace LeadDeliveryView {
  export interface Raw {
    status: BatchCallRecipientStatus.Raw;
    stage: LeadDeliveryViewStage.Raw;
    sent_at_unix: number | null;
    delivered_at_unix: number | null;
    read_at_unix: number | null;
    replied_at_unix: number | null;
    failed_at_unix: number | null;
    error_message: string | null;
  }
}
