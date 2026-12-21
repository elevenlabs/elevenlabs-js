import * as core from '../../core';
import { PriorityIntent, priorityIntent } from './PriorityIntent';

export interface ReceptionConversationCallerMessage {
  messageId: string;
  body: string;
  fromName: string;
  fromPhone: string;
  phoneVerified: boolean;
  /** What kind of message this is, e.g. Job request. */
  label: string;
  priority: PriorityIntent;
  createdAtUnix: number;
}
/**
 * zurg schema for the ReceptionConversationCallerMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationCallerMessage: core.serialization.Schema<
  any,
  ReceptionConversationCallerMessage
> = core.serialization.object({
  messageId: core.serialization.property('message_id', core.serialization.string()),
  body: core.serialization.string(),
  fromName: core.serialization.property('from_name', core.serialization.string()),
  fromPhone: core.serialization.property('from_phone', core.serialization.string()),
  phoneVerified: core.serialization.property('phone_verified', core.serialization.boolean()),
  label: core.serialization.string(),
  priority: core.serialization.lazy(() => priorityIntent),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
});
export const receptionConversationCallerMessageResponse = receptionConversationCallerMessage;
export const receptionConversationCallerMessageRequest = receptionConversationCallerMessage;
