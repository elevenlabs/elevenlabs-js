import * as core from '../../core';
import { CampaignConversationType, campaignConversationType } from './CampaignConversationType';
import { CallStatus, callStatus } from './CallStatus';
import { BatchCallRecipientStatus, batchCallRecipientStatus } from './BatchCallRecipientStatus';
import { CallResult, callResult } from './CallResult';
import { DecisionDisposition, decisionDisposition } from './DecisionDisposition';
import { LeadDeliveryView, leadDeliveryView } from './LeadDeliveryView';

export interface CallView {
  intentId: string;
  leadId: string;
  intentType: CampaignConversationType;
  /** `1` for the first call and `+1` per retry of it; unset for callbacks, redirects and their retries. */
  coldAttempt?: number;
  status: CallStatus;
  phoneNumber: string;
  /** When the call is due to be placed. */
  scheduledTimeUnix: number;
  conversationId?: string;
  /** The call's final dialing status, set once it ends. */
  outcome?: BatchCallRecipientStatus;
  /** How the call ended. */
  callResult?: CallResult;
  /** When the call ended. */
  outcomeAtUnix?: number;
  /** What the campaign did after the call, such as queue a retry or a callback, or finish the lead. */
  decisionDisposition?: DecisionDisposition;
  /** Data collection results this call copied into the lead's dynamic variables for later calls, with secrets redacted. */
  collectedDynamicVariables?: Record<string, unknown>;
  /** The message's delivery; set on message campaigns. */
  delivery?: LeadDeliveryView;
}
/**
 * zurg schema for the CallView model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const callView: core.serialization.Schema<any, CallView> = core.serialization.object({
  intentId: core.serialization.property('intent_id', core.serialization.string()),
  leadId: core.serialization.property('lead_id', core.serialization.string()),
  intentType: core.serialization.property(
    'intent_type',
    core.serialization.lazy(() => campaignConversationType),
  ),
  coldAttempt: core.serialization.property('cold_attempt', core.serialization.number().optional()),
  status: core.serialization.lazy(() => callStatus),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  scheduledTimeUnix: core.serialization.property(
    'scheduled_time_unix',
    core.serialization.number(),
  ),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  outcome: core.serialization.lazy(() => batchCallRecipientStatus).optional(),
  callResult: core.serialization.property(
    'call_result',
    core.serialization.lazy(() => callResult).optional(),
  ),
  outcomeAtUnix: core.serialization.property(
    'outcome_at_unix',
    core.serialization.number().optional(),
  ),
  decisionDisposition: core.serialization.property(
    'decision_disposition',
    core.serialization.lazy(() => decisionDisposition).optional(),
  ),
  collectedDynamicVariables: core.serialization.property(
    'collected_dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  delivery: core.serialization.lazy(() => leadDeliveryView).optional(),
});
export const callViewResponse = callView;
export const callViewRequest = callView;
