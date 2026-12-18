import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentChatResponsePartRequest,
  agentChatResponsePartResponse,
} from '../../api/types/AgentChatResponsePart';
import type { AgentChatResponsePartTextResponsePart } from './AgentChatResponsePartTextResponsePart';
import type { Type2 } from './Type2';

export const AgentChatResponsePart: core.serialization.Schema<
  AgentChatResponsePart.Raw,
  ElevenLabs.AgentChatResponsePart
> = agentChatResponsePartResponse;

export declare namespace AgentChatResponsePart {
  export interface Raw {
    text_response_part: AgentChatResponsePartTextResponsePart.Raw;
    type?: Type2.Raw | null;
  }
}
