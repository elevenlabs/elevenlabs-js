import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentChatResponsePartClientEventDataRequest,
  agentChatResponsePartClientEventDataResponse,
} from '../../api/types/AgentChatResponsePartClientEventData';
import type { AgentChatResponsePartType } from './AgentChatResponsePartType';

export const AgentChatResponsePartClientEventData: core.serialization.Schema<
  AgentChatResponsePartClientEventData.Raw,
  ElevenLabs.AgentChatResponsePartClientEventData
> = agentChatResponsePartClientEventDataResponse;

export declare namespace AgentChatResponsePartClientEventData {
  export interface Raw {
    text: string;
    type: AgentChatResponsePartType.Raw;
    event_id: number;
    response_id: string;
  }
}
