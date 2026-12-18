import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testFromConversationMetadataOutputRequest,
  testFromConversationMetadataOutputResponse,
} from '../../api/types/TestFromConversationMetadataOutput';
import type { ConversationHistoryTranscriptCommonModelOutput } from './ConversationHistoryTranscriptCommonModelOutput';

export const TestFromConversationMetadataOutput: core.serialization.Schema<
  TestFromConversationMetadataOutput.Raw,
  ElevenLabs.TestFromConversationMetadataOutput
> = testFromConversationMetadataOutputResponse;

export declare namespace TestFromConversationMetadataOutput {
  export interface Raw {
    conversation_id: string;
    agent_id: string;
    branch_id?: string | null;
    workflow_node_id?: string | null;
    original_agent_reply?: ConversationHistoryTranscriptCommonModelOutput.Raw[] | null;
  }
}
