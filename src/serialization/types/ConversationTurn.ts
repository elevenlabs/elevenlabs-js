import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationTurnRequest,
  conversationTurnResponse,
} from '../../api/types/ConversationTurn';
import type { AgentOutputError } from './AgentOutputError';
import type { AgentOutputStatus } from './AgentOutputStatus';
import type { ClientToolCallRequiredAction } from './ClientToolCallRequiredAction';
import type { TextOutputItem } from './TextOutputItem';

export const ConversationTurn: core.serialization.Schema<
  ConversationTurn.Raw,
  ElevenLabs.ConversationTurn
> = conversationTurnResponse;

export declare namespace ConversationTurn {
  export interface Raw {
    turn_id: string;
    status: AgentOutputStatus.Raw;
    output?: TextOutputItem.Raw[] | null;
    error?: AgentOutputError.Raw | null;
    required_actions?: ClientToolCallRequiredAction.Raw[] | null;
    stream_cursor?: string | null;
  }
}
