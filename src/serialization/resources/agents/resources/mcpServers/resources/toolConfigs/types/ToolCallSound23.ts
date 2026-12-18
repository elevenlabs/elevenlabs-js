import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { toolCallSound23 } from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/ToolCallSound23';

export const ToolCallSound23: core.serialization.Schema<
  ToolCallSound23.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.ToolCallSound23
> = toolCallSound23;

export declare namespace ToolCallSound23 {
  export type Raw = 'off';
}
