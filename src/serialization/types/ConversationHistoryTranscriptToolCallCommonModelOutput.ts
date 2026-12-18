import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallCommonModelOutputRequest,
  conversationHistoryTranscriptToolCallCommonModelOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallCommonModelOutput';
import type { ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails } from './ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails';
import type { ToolType } from './ToolType';

export const ConversationHistoryTranscriptToolCallCommonModelOutput: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallCommonModelOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallCommonModelOutput
> = conversationHistoryTranscriptToolCallCommonModelOutputResponse;

export declare namespace ConversationHistoryTranscriptToolCallCommonModelOutput {
  export interface Raw {
    type?: ToolType.Raw | null;
    request_id: string;
    tool_name: string;
    tool_id?: string | null;
    params_as_json: string;
    tool_has_been_called: boolean;
    tool_details?: ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Raw | null;
  }
}
