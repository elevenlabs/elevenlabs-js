import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationPongRequest,
  conversationPongResponse,
} from '../../api/types/ConversationPong';
import type { ConversationPongType } from './ConversationPongType';

export const ConversationPong: core.serialization.Schema<
  ConversationPong.Raw,
  ElevenLabs.ConversationPong
> = conversationPongResponse;

export declare namespace ConversationPong {
  export interface Raw {
    type?: ConversationPongType.Raw | null;
    event_id: number;
  }
}
