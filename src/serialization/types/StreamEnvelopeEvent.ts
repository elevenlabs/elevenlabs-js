import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  streamEnvelopeEventRequest,
  streamEnvelopeEventResponse,
} from '../../api/types/StreamEnvelopeEvent';
import type { AgentChatResponsePartClientEvent as _AgentChatResponsePartClientEvent } from './AgentChatResponsePartClientEvent';
import type { AgentReasoningResponsePartClientEvent as _AgentReasoningResponsePartClientEvent } from './AgentReasoningResponsePartClientEvent';
import type { AgentResponseClientEvent as _AgentResponseClientEvent } from './AgentResponseClientEvent';
import type { AgentResponseMetadataStreamedEvent as _AgentResponseMetadataStreamedEvent } from './AgentResponseMetadataStreamedEvent';
import type { AgentToolRequestStreamedEvent as _AgentToolRequestStreamedEvent } from './AgentToolRequestStreamedEvent';
import type { AgentToolResponseFullPayloadStreamedEvent as _AgentToolResponseFullPayloadStreamedEvent } from './AgentToolResponseFullPayloadStreamedEvent';
import type { AgentToolResponseStreamedEvent as _AgentToolResponseStreamedEvent } from './AgentToolResponseStreamedEvent';
import type { ClientToolCallEvent as _ClientToolCallEvent } from './ClientToolCallEvent';
import type { ContextUsageClientEvent as _ContextUsageClientEvent } from './ContextUsageClientEvent';
import type { McpToolCallClientEvent as _McpToolCallClientEvent } from './McpToolCallClientEvent';
import type { StreamEndedEvent as _StreamEndedEvent } from './StreamEndedEvent';

export const StreamEnvelopeEvent: core.serialization.Schema<
  StreamEnvelopeEvent.Raw,
  ElevenLabs.StreamEnvelopeEvent
> = streamEnvelopeEventResponse;

export declare namespace StreamEnvelopeEvent {
  export type Raw =
    | StreamEnvelopeEvent.StreamEnded
    | StreamEnvelopeEvent.AgentChatResponsePart
    | StreamEnvelopeEvent.AgentReasoningResponsePart
    | StreamEnvelopeEvent.AgentResponse
    | StreamEnvelopeEvent.AgentToolRequest
    | StreamEnvelopeEvent.AgentToolResponse
    | StreamEnvelopeEvent.ClientToolCall
    | StreamEnvelopeEvent.ContextUsage
    | StreamEnvelopeEvent.McpToolCall
    | StreamEnvelopeEvent.AgentToolResponseFullPayload
    | StreamEnvelopeEvent.AgentResponseMetadata;

  export interface StreamEnded extends _StreamEndedEvent.Raw {
    type: 'stream_ended';
  }
  export interface AgentChatResponsePart extends _AgentChatResponsePartClientEvent.Raw {
    type: 'agent_chat_response_part';
  }
  export interface AgentReasoningResponsePart extends _AgentReasoningResponsePartClientEvent.Raw {
    type: 'agent_reasoning_response_part';
  }
  export interface AgentResponse extends _AgentResponseClientEvent.Raw {
    type: 'agent_response';
  }
  export interface AgentToolRequest extends _AgentToolRequestStreamedEvent.Raw {
    type: 'agent_tool_request';
  }
  export interface AgentToolResponse extends _AgentToolResponseStreamedEvent.Raw {
    type: 'agent_tool_response';
  }
  export interface ClientToolCall extends _ClientToolCallEvent.Raw {
    type: 'client_tool_call';
  }
  export interface ContextUsage extends _ContextUsageClientEvent.Raw {
    type: 'context_usage';
  }
  export interface McpToolCall extends _McpToolCallClientEvent.Raw {
    type: 'mcp_tool_call';
  }
  export interface AgentToolResponseFullPayload
    extends _AgentToolResponseFullPayloadStreamedEvent.Raw {
    type: 'agent_tool_response_full_payload';
  }
  export interface AgentResponseMetadata extends _AgentResponseMetadataStreamedEvent.Raw {
    type: 'agent_response_metadata';
  }
}
