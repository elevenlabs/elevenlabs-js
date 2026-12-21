import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseClientEventDataRequest,
  agentResponseClientEventDataResponse,
} from '../../api/types/AgentResponseClientEventData';
import type { AgentResponseAttachment } from './AgentResponseAttachment';
import type { AgentResponseType } from './AgentResponseType';

export const AgentResponseClientEventData: core.serialization.Schema<
  AgentResponseClientEventData.Raw,
  ElevenLabs.AgentResponseClientEventData
> = agentResponseClientEventDataResponse;

export declare namespace AgentResponseClientEventData {
  export interface Raw {
    agent_response: string;
    event_id: number;
    response_id: string;
    in_response_to_ids?: string[] | null;
    response_type?: AgentResponseType.Raw | null;
    attachments?: AgentResponseAttachment.Raw[] | null;
  }
}
