import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolCallEventRequest,
  clientToolCallEventResponse,
} from '../../api/types/ClientToolCallEvent';
import type { ClientToolCallClientEventData } from './ClientToolCallClientEventData';

export const ClientToolCallEvent: core.serialization.Schema<
  ClientToolCallEvent.Raw,
  ElevenLabs.ClientToolCallEvent
> = clientToolCallEventResponse;

export declare namespace ClientToolCallEvent {
  export interface Raw {
    client_tool_call: ClientToolCallClientEventData.Raw;
  }
}
