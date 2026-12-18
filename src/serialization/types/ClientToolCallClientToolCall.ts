import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolCallClientToolCallRequest,
  clientToolCallClientToolCallResponse,
} from '../../api/types/ClientToolCallClientToolCall';

export const ClientToolCallClientToolCall: core.serialization.Schema<
  ClientToolCallClientToolCall.Raw,
  ElevenLabs.ClientToolCallClientToolCall
> = clientToolCallClientToolCallResponse;

export declare namespace ClientToolCallClientToolCall {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    parameters: Record<string, unknown>;
    event_id: number;
    expects_response: boolean;
  }
}
