import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { toolCallSound24 } from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/ToolCallSound24';

export const ToolCallSound24: core.serialization.Schema<
  ToolCallSound24.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.ToolCallSound24
> = toolCallSound24;

export declare namespace ToolCallSound24 {
  export type Raw = 'off';
}
