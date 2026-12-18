import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentDefinitionSource } from '../../api/types/AgentDefinitionSource';

export const AgentDefinitionSource: core.serialization.Schema<
  AgentDefinitionSource.Raw,
  ElevenLabs.AgentDefinitionSource
> = agentDefinitionSource;

export declare namespace AgentDefinitionSource {
  export type Raw = 'cli' | 'ui' | 'api' | 'template' | 'architect' | 'mcp' | 'unknown';
}
