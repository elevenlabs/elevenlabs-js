import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentReasoningResponsePartClientEventDataRequest,
  agentReasoningResponsePartClientEventDataResponse,
} from '../../api/types/AgentReasoningResponsePartClientEventData';
import type { AgentChatResponsePartType } from './AgentChatResponsePartType';

export const AgentReasoningResponsePartClientEventData: core.serialization.Schema<
  AgentReasoningResponsePartClientEventData.Raw,
  ElevenLabs.AgentReasoningResponsePartClientEventData
> = agentReasoningResponsePartClientEventDataResponse;

export declare namespace AgentReasoningResponsePartClientEventData {
  export interface Raw {
    text: string;
    type: AgentChatResponsePartType.Raw;
    event_id: number;
  }
}
