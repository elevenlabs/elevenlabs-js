import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { callViewRequest, callViewResponse } from '../../api/types/CallView';
import type { BatchCallRecipientStatus } from './BatchCallRecipientStatus';
import type { CallResult } from './CallResult';
import type { CallStatus } from './CallStatus';
import type { CampaignConversationType } from './CampaignConversationType';
import type { DecisionDisposition } from './DecisionDisposition';
import type { LeadDeliveryView } from './LeadDeliveryView';

export const CallView: core.serialization.Schema<CallView.Raw, ElevenLabs.CallView> =
  callViewResponse;

export declare namespace CallView {
  export interface Raw {
    intent_id: string;
    lead_id: string;
    intent_type: CampaignConversationType.Raw;
    cold_attempt: number | null;
    status: CallStatus.Raw;
    phone_number: string;
    scheduled_time_unix: number;
    conversation_id: string | null;
    outcome: BatchCallRecipientStatus.Raw | null;
    call_result: CallResult.Raw | null;
    outcome_at_unix: number | null;
    decision_disposition: DecisionDisposition.Raw | null;
    collected_dynamic_variables?: Record<string, unknown> | null;
    delivery?: LeadDeliveryView.Raw | null;
  }
}
