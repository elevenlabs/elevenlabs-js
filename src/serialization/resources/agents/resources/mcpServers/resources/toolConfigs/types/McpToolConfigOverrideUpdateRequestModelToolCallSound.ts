import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolConfigOverrideUpdateRequestModelToolCallSoundRequest,
  mcpToolConfigOverrideUpdateRequestModelToolCallSoundResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideUpdateRequestModelToolCallSound';
import type { ToolCallSoundType } from '../../../../../../../types/ToolCallSoundType';
import type { ToolCallSound24 } from './ToolCallSound24';

export const McpToolConfigOverrideUpdateRequestModelToolCallSound: core.serialization.Schema<
  McpToolConfigOverrideUpdateRequestModelToolCallSound.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideUpdateRequestModelToolCallSound
> = mcpToolConfigOverrideUpdateRequestModelToolCallSoundResponse;

export declare namespace McpToolConfigOverrideUpdateRequestModelToolCallSound {
  export type Raw = ToolCallSoundType.Raw | ToolCallSound24.Raw;
}
