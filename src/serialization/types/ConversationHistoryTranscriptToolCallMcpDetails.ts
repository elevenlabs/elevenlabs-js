import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallMcpDetailsRequest,
  conversationHistoryTranscriptToolCallMcpDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallMcpDetails';

export const ConversationHistoryTranscriptToolCallMcpDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallMcpDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallMcpDetails
> = conversationHistoryTranscriptToolCallMcpDetailsResponse;

export declare namespace ConversationHistoryTranscriptToolCallMcpDetails {
  export interface Raw {
    mcp_server_id: string;
    mcp_server_name: string;
    integration_type: string;
    parameters?: Record<string, string> | null;
    approval_policy: string;
    requires_approval?: boolean | null;
    mcp_tool_name?: string | null;
    mcp_tool_description?: string | null;
  }
}
