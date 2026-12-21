import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideInputToolCallSoundRequest,
  mcpToolConfigOverrideInputToolCallSoundResponse,
} from '../../api/types/McpToolConfigOverrideInputToolCallSound';
import type { ToolCallSound22 } from './ToolCallSound22';
import type { ToolCallSoundType } from './ToolCallSoundType';

export const McpToolConfigOverrideInputToolCallSound: core.serialization.Schema<
  McpToolConfigOverrideInputToolCallSound.Raw,
  ElevenLabs.McpToolConfigOverrideInputToolCallSound
> = mcpToolConfigOverrideInputToolCallSoundResponse;

export declare namespace McpToolConfigOverrideInputToolCallSound {
  export type Raw = ToolCallSoundType.Raw | ToolCallSound22.Raw;
}
