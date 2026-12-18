import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolConfigOverrideCreateRequestModelToolCallSoundRequest,
  mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideCreateRequestModelToolCallSound';
import type { ToolCallSoundType } from '../../../../../../../types/ToolCallSoundType';
import type { ToolCallSound23 } from './ToolCallSound23';

export const McpToolConfigOverrideCreateRequestModelToolCallSound: core.serialization.Schema<
  McpToolConfigOverrideCreateRequestModelToolCallSound.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideCreateRequestModelToolCallSound
> = mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse;

export declare namespace McpToolConfigOverrideCreateRequestModelToolCallSound {
  export type Raw = ToolCallSoundType.Raw | ToolCallSound23.Raw;
}
