import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideOutputToolCallSoundRequest,
  mcpToolConfigOverrideOutputToolCallSoundResponse,
} from '../../api/types/McpToolConfigOverrideOutputToolCallSound';
import type { ToolCallSound21 } from './ToolCallSound21';
import type { ToolCallSoundType } from './ToolCallSoundType';

export const McpToolConfigOverrideOutputToolCallSound: core.serialization.Schema<
  McpToolConfigOverrideOutputToolCallSound.Raw,
  ElevenLabs.McpToolConfigOverrideOutputToolCallSound
> = mcpToolConfigOverrideOutputToolCallSoundResponse;

export declare namespace McpToolConfigOverrideOutputToolCallSound {
  export type Raw = ToolCallSoundType.Raw | ToolCallSound21.Raw;
}
