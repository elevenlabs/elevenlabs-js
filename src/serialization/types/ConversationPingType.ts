import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationPingType } from '../../api/types/ConversationPingType';

export const ConversationPingType: core.serialization.Schema<
  ConversationPingType.Raw,
  ElevenLabs.ConversationPingType
> = conversationPingType;

export declare namespace ConversationPingType {
  export type Raw = 'ping';
}
