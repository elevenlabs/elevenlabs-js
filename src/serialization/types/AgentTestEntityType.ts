import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentTestEntityType } from '../../api/types/AgentTestEntityType';

export const AgentTestEntityType: core.serialization.Schema<
  AgentTestEntityType.Raw,
  ElevenLabs.AgentTestEntityType
> = agentTestEntityType;

export declare namespace AgentTestEntityType {
  export type Raw = 'test' | 'folder';
}
