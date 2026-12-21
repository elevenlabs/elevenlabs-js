import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataType } from '../../api/types/ConversationInitiationClientDataType';

export const ConversationInitiationClientDataType: core.serialization.Schema<
  ConversationInitiationClientDataType.Raw,
  ElevenLabs.ConversationInitiationClientDataType
> = conversationInitiationClientDataType;

export declare namespace ConversationInitiationClientDataType {
  export type Raw = 'conversation_initiation_client_data';
}
