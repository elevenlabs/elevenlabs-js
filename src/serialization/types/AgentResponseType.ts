import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentResponseType } from '../../api/types/AgentResponseType';

export const AgentResponseType: core.serialization.Schema<
  AgentResponseType.Raw,
  ElevenLabs.AgentResponseType
> = agentResponseType;

export declare namespace AgentResponseType {
  export type Raw = 'text' | 'voice';
}
