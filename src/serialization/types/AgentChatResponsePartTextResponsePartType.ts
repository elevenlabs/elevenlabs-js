import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentChatResponsePartTextResponsePartType } from '../../api/types/AgentChatResponsePartTextResponsePartType';

export const AgentChatResponsePartTextResponsePartType: core.serialization.Schema<
  AgentChatResponsePartTextResponsePartType.Raw,
  ElevenLabs.AgentChatResponsePartTextResponsePartType
> = agentChatResponsePartTextResponsePartType;

export declare namespace AgentChatResponsePartTextResponsePartType {
  export type Raw = 'start' | 'delta' | 'stop';
}
