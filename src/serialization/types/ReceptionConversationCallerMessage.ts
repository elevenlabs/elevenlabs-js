import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationCallerMessageRequest,
  receptionConversationCallerMessageResponse,
} from '../../api/types/ReceptionConversationCallerMessage';
import type { PriorityIntent } from './PriorityIntent';

export const ReceptionConversationCallerMessage: core.serialization.Schema<
  ReceptionConversationCallerMessage.Raw,
  ElevenLabs.ReceptionConversationCallerMessage
> = receptionConversationCallerMessageResponse;

export declare namespace ReceptionConversationCallerMessage {
  export interface Raw {
    message_id: string;
    body: string;
    from_name: string;
    from_phone: string;
    phone_verified: boolean;
    label: string;
    priority: PriorityIntent.Raw;
    created_at_unix: number;
  }
}
