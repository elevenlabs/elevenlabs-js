import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationPongType } from '../../api/types/ConversationPongType';

export const ConversationPongType: core.serialization.Schema<
  ConversationPongType.Raw,
  ElevenLabs.ConversationPongType
> = conversationPongType;

export declare namespace ConversationPongType {
  export type Raw = 'pong';
}
