import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolCallRequest, clientToolCallResponse } from '../../api/types/ClientToolCall';
import type { ClientToolCallClientToolCall } from './ClientToolCallClientToolCall';
import type { ClientToolCallType } from './ClientToolCallType';

export const ClientToolCall: core.serialization.Schema<
  ClientToolCall.Raw,
  ElevenLabs.ClientToolCall
> = clientToolCallResponse;

export declare namespace ClientToolCall {
  export interface Raw {
    client_tool_call: ClientToolCallClientToolCall.Raw;
    type?: ClientToolCallType.Raw | null;
  }
}
