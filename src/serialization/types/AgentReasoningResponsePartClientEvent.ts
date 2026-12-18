import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentReasoningResponsePartClientEventRequest,
  agentReasoningResponsePartClientEventResponse,
} from '../../api/types/AgentReasoningResponsePartClientEvent';
import type { AgentReasoningResponsePartClientEventData } from './AgentReasoningResponsePartClientEventData';

export const AgentReasoningResponsePartClientEvent: core.serialization.Schema<
  AgentReasoningResponsePartClientEvent.Raw,
  ElevenLabs.AgentReasoningResponsePartClientEvent
> = agentReasoningResponsePartClientEventResponse;

export declare namespace AgentReasoningResponsePartClientEvent {
  export interface Raw {
    reasoning_response_part: AgentReasoningResponsePartClientEventData.Raw;
  }
}
