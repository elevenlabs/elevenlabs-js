import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentResponseCompleteType } from '../../api/types/AgentResponseCompleteType';

export const AgentResponseCompleteType: core.serialization.Schema<
  AgentResponseCompleteType.Raw,
  ElevenLabs.AgentResponseCompleteType
> = agentResponseCompleteType;

export declare namespace AgentResponseCompleteType {
  export type Raw = 'agent_response_complete';
}
