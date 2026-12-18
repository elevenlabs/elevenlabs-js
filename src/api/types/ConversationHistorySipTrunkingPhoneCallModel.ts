import * as core from '../../core';
import { TelephonyDirection, telephonyDirection } from './TelephonyDirection';
import { CallResult, callResult } from './CallResult';
import {
  ConversationHistorySipTrunkingPhoneCallModelType,
  conversationHistorySipTrunkingPhoneCallModelType,
} from './ConversationHistorySipTrunkingPhoneCallModelType';

export interface ConversationHistorySipTrunkingPhoneCallModel {
  direction: TelephonyDirection;
  phoneNumberId: string;
  agentNumber: string;
  externalNumber: string;
  callResult?: CallResult;
  type: 'sip_trunking';
  callId?: string;
  callSid: string;
  conferenceTransferSipCallId?: string;
  sipHeaderDynamicVariables?: Record<string, string>;
}
/**
 * zurg schema for the ConversationHistorySipTrunkingPhoneCallModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistorySipTrunkingPhoneCallModel: core.serialization.Schema<
  any,
  ConversationHistorySipTrunkingPhoneCallModel
> = core.serialization.object({
  direction: core.serialization.lazy(() => telephonyDirection),
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
  agentNumber: core.serialization.property('agent_number', core.serialization.string()),
  externalNumber: core.serialization.property('external_number', core.serialization.string()),
  callResult: core.serialization.property(
    'call_result',
    core.serialization.lazy(() => callResult).optional(),
  ),
  callId: core.serialization.property('call_id', core.serialization.string().optional()),
  callSid: core.serialization.property('call_sid', core.serialization.string()),
  conferenceTransferSipCallId: core.serialization.property(
    'conference_transfer_sip_call_id',
    core.serialization.string().optional(),
  ),
  sipHeaderDynamicVariables: core.serialization.property(
    'sip_header_dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
}) as unknown as core.serialization.Schema<any, ConversationHistorySipTrunkingPhoneCallModel>;
export const conversationHistorySipTrunkingPhoneCallModelResponse =
  conversationHistorySipTrunkingPhoneCallModel;
export const conversationHistorySipTrunkingPhoneCallModelRequest =
  conversationHistorySipTrunkingPhoneCallModel;
