import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testFromConversationMetadataInputRequest,
  testFromConversationMetadataInputResponse,
} from '../../api/types/TestFromConversationMetadataInput';
import type { ConversationHistoryTranscriptCommonModelInput } from './ConversationHistoryTranscriptCommonModelInput';

export const TestFromConversationMetadataInput: core.serialization.Schema<
  TestFromConversationMetadataInput.Raw,
  ElevenLabs.TestFromConversationMetadataInput
> = testFromConversationMetadataInputResponse;

export declare namespace TestFromConversationMetadataInput {
  export interface Raw {
    conversation_id: string;
    agent_id: string;
    branch_id?: string | null;
    workflow_node_id?: string | null;
    original_agent_reply?: ConversationHistoryTranscriptCommonModelInput.Raw[] | null;
  }
}
