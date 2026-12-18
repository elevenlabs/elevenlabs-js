import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationPingRequest,
  conversationPingResponse,
} from '../../api/types/ConversationPing';
import type { ConversationPingPingEvent } from './ConversationPingPingEvent';
import type { ConversationPingType } from './ConversationPingType';

export const ConversationPing: core.serialization.Schema<
  ConversationPing.Raw,
  ElevenLabs.ConversationPing
> = conversationPingResponse;

export declare namespace ConversationPing {
  export interface Raw {
    ping_event: ConversationPingPingEvent.Raw;
    type?: ConversationPingType.Raw | null;
  }
}
