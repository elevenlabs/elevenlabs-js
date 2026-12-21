import * as core from '../../core';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSound22, toolCallSound22 } from './ToolCallSound22';

/**
 * Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).
 */
export type McpToolConfigOverrideInputToolCallSound = ToolCallSoundType | ToolCallSound22;

export const mcpToolConfigOverrideInputToolCallSound: core.serialization.Schema<
  any,
  McpToolConfigOverrideInputToolCallSound
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => toolCallSoundType),
  core.serialization.lazy(() => toolCallSound22),
]);
export const mcpToolConfigOverrideInputToolCallSoundResponse =
  mcpToolConfigOverrideInputToolCallSound;
export const mcpToolConfigOverrideInputToolCallSoundRequest =
  mcpToolConfigOverrideInputToolCallSound;
