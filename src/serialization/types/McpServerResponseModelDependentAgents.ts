import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpServerResponseModelDependentAgentsItem } from '../../api/types/McpServerResponseModelDependentAgentsItem';
import type { McpServerResponseModelDependentAgentsItem } from './McpServerResponseModelDependentAgentsItem';

export const McpServerResponseModelDependentAgents: core.serialization.Schema<
  McpServerResponseModelDependentAgents.Raw,
  ElevenLabs.McpServerResponseModelDependentAgents
> = core.serialization.list(
  core.serialization.lazy(() => mcpServerResponseModelDependentAgentsItem),
);

export declare namespace McpServerResponseModelDependentAgents {
  export type Raw = McpServerResponseModelDependentAgentsItem.Raw[];
}
