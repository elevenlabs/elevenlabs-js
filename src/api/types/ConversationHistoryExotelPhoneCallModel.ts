import * as core from '../../core';
import { TelephonyDirection, telephonyDirection } from './TelephonyDirection';
import { CallResult, callResult } from './CallResult';

export interface ConversationHistoryExotelPhoneCallModel {
  direction: TelephonyDirection;
  phoneNumberId: string;
  agentNumber: string;
  externalNumber: string;
  callResult?: CallResult;
  streamSid: string;
  callSid: string;
}
/**
 * zurg schema for the ConversationHistoryExotelPhoneCallModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryExotelPhoneCallModel: core.serialization.Schema<
  any,
  ConversationHistoryExotelPhoneCallModel
> = core.serialization.object({
  direction: core.serialization.lazy(() => telephonyDirection),
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
  agentNumber: core.serialization.property('agent_number', core.serialization.string()),
  externalNumber: core.serialization.property('external_number', core.serialization.string()),
  callResult: core.serialization.property(
    'call_result',
    core.serialization.lazy(() => callResult).optional(),
  ),
  streamSid: core.serialization.property('stream_sid', core.serialization.string()),
  callSid: core.serialization.property('call_sid', core.serialization.string()),
});
export const conversationHistoryExotelPhoneCallModelResponse =
  conversationHistoryExotelPhoneCallModel;
export const conversationHistoryExotelPhoneCallModelRequest =
  conversationHistoryExotelPhoneCallModel;
