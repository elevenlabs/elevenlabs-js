import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolCallClientEventDataRequest,
  clientToolCallClientEventDataResponse,
} from '../../api/types/ClientToolCallClientEventData';

export const ClientToolCallClientEventData: core.serialization.Schema<
  ClientToolCallClientEventData.Raw,
  ElevenLabs.ClientToolCallClientEventData
> = clientToolCallClientEventDataResponse;

export declare namespace ClientToolCallClientEventData {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    parameters: Record<string, unknown>;
    event_id: number;
    expects_response: boolean;
  }
}
