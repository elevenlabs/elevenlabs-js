import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationPingPingEventRequest,
  conversationPingPingEventResponse,
} from '../../api/types/ConversationPingPingEvent';

export const ConversationPingPingEvent: core.serialization.Schema<
  ConversationPingPingEvent.Raw,
  ElevenLabs.ConversationPingPingEvent
> = conversationPingPingEventResponse;

export declare namespace ConversationPingPingEvent {
  export interface Raw {
    event_id: number;
    ping_ms?: number | null;
  }
}
