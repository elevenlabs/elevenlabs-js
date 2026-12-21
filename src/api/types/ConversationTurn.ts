import * as core from '../../core';
import { AgentOutputStatus, agentOutputStatus } from './AgentOutputStatus';
import { TextOutputItem, textOutputItem } from './TextOutputItem';
import { AgentOutputError, agentOutputError } from './AgentOutputError';
import {
  ClientToolCallRequiredAction,
  clientToolCallRequiredAction,
} from './ClientToolCallRequiredAction';

export interface ConversationTurn {
  turnId: string;
  status: AgentOutputStatus;
  output?: TextOutputItem[];
  error?: AgentOutputError;
  /** The actions the agent waits on. Answer each `client_tool_call` with a `client_tool_result` item in `input` to continue. */
  requiredActions?: ClientToolCallRequiredAction[];
  /** Resume token for this turn's event stream. Present while the turn is in progress; pass it as Last-Event-ID to stream the turn's events. */
  streamCursor?: string;
}
/**
 * zurg schema for the ConversationTurn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationTurn: core.serialization.Schema<any, ConversationTurn> =
  core.serialization.object({
    turnId: core.serialization.property('turn_id', core.serialization.string()),
    status: core.serialization.lazy(() => agentOutputStatus),
    output: core.serialization.list(core.serialization.lazy(() => textOutputItem)).optional(),
    error: core.serialization.lazy(() => agentOutputError).optional(),
    requiredActions: core.serialization.property(
      'required_actions',
      core.serialization
        .list(core.serialization.lazy(() => clientToolCallRequiredAction))
        .optional(),
    ),
    streamCursor: core.serialization.property(
      'stream_cursor',
      core.serialization.string().optional(),
    ),
  });
export const conversationTurnResponse = conversationTurn;
export const conversationTurnRequest = conversationTurn;
