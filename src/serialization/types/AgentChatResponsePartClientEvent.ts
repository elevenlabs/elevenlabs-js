import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentChatResponsePartClientEventRequest,
  agentChatResponsePartClientEventResponse,
} from '../../api/types/AgentChatResponsePartClientEvent';
import type { AgentChatResponsePartClientEventData } from './AgentChatResponsePartClientEventData';

export const AgentChatResponsePartClientEvent: core.serialization.Schema<
  AgentChatResponsePartClientEvent.Raw,
  ElevenLabs.AgentChatResponsePartClientEvent
> = agentChatResponsePartClientEventResponse;

export declare namespace AgentChatResponsePartClientEvent {
  export interface Raw {
    text_response_part: AgentChatResponsePartClientEventData.Raw;
  }
}
