import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  sendConversationMessageStreamRequestRequest,
  sendConversationMessageStreamRequestResponse,
} from '../../../../../../api/resources/agents/resources/conversations/types/SendConversationMessageStreamRequest';
import type { SendConversationMessageStreamRequestInputItem } from './SendConversationMessageStreamRequestInputItem';

export const SendConversationMessageStreamRequest: core.serialization.Schema<
  SendConversationMessageStreamRequest.Raw,
  ElevenLabs.agents.conversations.SendConversationMessageStreamRequest
> = sendConversationMessageStreamRequestResponse;

export declare namespace SendConversationMessageStreamRequest {
  export interface Raw {
    input: SendConversationMessageStreamRequestInputItem.Raw[];
  }
}
