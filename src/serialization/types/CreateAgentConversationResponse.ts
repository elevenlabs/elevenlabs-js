import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentConversationResponseRequest,
  createAgentConversationResponseResponse,
} from '../../api/types/CreateAgentConversationResponse';

export const CreateAgentConversationResponse: core.serialization.Schema<
  CreateAgentConversationResponse.Raw,
  ElevenLabs.CreateAgentConversationResponse
> = createAgentConversationResponseResponse;

export declare namespace CreateAgentConversationResponse {
  export interface Raw {
    conversation_id: string;
  }
}
