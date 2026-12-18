import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallCommonModelInputRequest,
  conversationHistoryTranscriptToolCallCommonModelInputResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallCommonModelInput';
import type { ConversationHistoryTranscriptToolCallCommonModelInputToolDetails } from './ConversationHistoryTranscriptToolCallCommonModelInputToolDetails';
import type { ToolType } from './ToolType';

export const ConversationHistoryTranscriptToolCallCommonModelInput: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallCommonModelInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallCommonModelInput
> = conversationHistoryTranscriptToolCallCommonModelInputResponse;

export declare namespace ConversationHistoryTranscriptToolCallCommonModelInput {
  export interface Raw {
    type?: ToolType.Raw | null;
    request_id: string;
    tool_name: string;
    tool_id?: string | null;
    params_as_json: string;
    tool_has_been_called: boolean;
    tool_details?: ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Raw | null;
  }
}
