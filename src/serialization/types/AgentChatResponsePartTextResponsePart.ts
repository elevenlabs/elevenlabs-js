import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentChatResponsePartTextResponsePartRequest,
  agentChatResponsePartTextResponsePartResponse,
} from '../../api/types/AgentChatResponsePartTextResponsePart';
import type { AgentChatResponsePartTextResponsePartType } from './AgentChatResponsePartTextResponsePartType';

export const AgentChatResponsePartTextResponsePart: core.serialization.Schema<
  AgentChatResponsePartTextResponsePart.Raw,
  ElevenLabs.AgentChatResponsePartTextResponsePart
> = agentChatResponsePartTextResponsePartResponse;

export declare namespace AgentChatResponsePartTextResponsePart {
  export interface Raw {
    text: string;
    type: AgentChatResponsePartTextResponsePartType.Raw;
    event_id: number;
    response_id: string;
  }
}
