import * as core from '../../core';
import { ToolType, toolType } from './ToolType';
import {
  ConversationHistoryTranscriptToolCallCommonModelInputToolDetails,
  conversationHistoryTranscriptToolCallCommonModelInputToolDetails,
} from './ConversationHistoryTranscriptToolCallCommonModelInputToolDetails';

export interface ConversationHistoryTranscriptToolCallCommonModelInput {
  type?: ToolType;
  requestId: string;
  toolName: string;
  /** ID of the called tool. Not set for tools without an ID, such as system tools. */
  toolId?: string;
  paramsAsJson: string;
  toolHasBeenCalled: boolean;
  toolDetails?: ConversationHistoryTranscriptToolCallCommonModelInputToolDetails;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallCommonModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallCommonModelInput: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallCommonModelInput
> = core.serialization.object({
  type: core.serialization.lazy(() => toolType).optional(),
  requestId: core.serialization.property('request_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolId: core.serialization.property('tool_id', core.serialization.string().optional()),
  paramsAsJson: core.serialization.property('params_as_json', core.serialization.string()),
  toolHasBeenCalled: core.serialization.property(
    'tool_has_been_called',
    core.serialization.boolean(),
  ),
  toolDetails: core.serialization.property(
    'tool_details',
    core.serialization
      .lazy(() => conversationHistoryTranscriptToolCallCommonModelInputToolDetails)
      .optional(),
  ),
});
export const conversationHistoryTranscriptToolCallCommonModelInputResponse =
  conversationHistoryTranscriptToolCallCommonModelInput;
export const conversationHistoryTranscriptToolCallCommonModelInputRequest =
  conversationHistoryTranscriptToolCallCommonModelInput;
