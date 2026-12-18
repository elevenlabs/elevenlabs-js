import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  sendConversationMessageRequestRequest,
  sendConversationMessageRequestResponse,
} from '../../../../../../api/resources/agents/resources/conversations/types/SendConversationMessageRequest';
import type { SendConversationMessageRequestInputItem } from './SendConversationMessageRequestInputItem';

export const SendConversationMessageRequest: core.serialization.Schema<
  SendConversationMessageRequest.Raw,
  ElevenLabs.agents.conversations.SendConversationMessageRequest
> = sendConversationMessageRequestResponse;

export declare namespace SendConversationMessageRequest {
  export interface Raw {
    input: SendConversationMessageRequestInputItem.Raw[];
    background?: boolean | null;
  }
}
