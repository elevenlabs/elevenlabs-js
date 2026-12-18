import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentChatResponsePartType } from '../../api/types/AgentChatResponsePartType';

export const AgentChatResponsePartType: core.serialization.Schema<
  AgentChatResponsePartType.Raw,
  ElevenLabs.AgentChatResponsePartType
> = agentChatResponsePartType;

export declare namespace AgentChatResponsePartType {
  export type Raw = 'start' | 'delta' | 'stop';
}
