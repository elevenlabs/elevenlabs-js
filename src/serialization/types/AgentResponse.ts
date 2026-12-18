import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentResponseRequest, agentResponseResponse } from '../../api/types/AgentResponse';
import type { Type1 } from './Type1';

export const AgentResponse: core.serialization.Schema<AgentResponse.Raw, ElevenLabs.AgentResponse> =
  agentResponseResponse as unknown as core.serialization.Schema<
    AgentResponse.Raw,
    ElevenLabs.AgentResponse
  >;

export declare namespace AgentResponse {
  export interface Raw {
    type: Type1.Raw;
    event_id: number;
    content?: string | null;
    is_final?: boolean | null;
  }
}
