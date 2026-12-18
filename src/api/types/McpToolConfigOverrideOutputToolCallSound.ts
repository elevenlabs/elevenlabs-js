import * as core from '../../core';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSound21, toolCallSound21 } from './ToolCallSound21';

/**
 * Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).
 */
export type McpToolConfigOverrideOutputToolCallSound = ToolCallSoundType | ToolCallSound21;

export const mcpToolConfigOverrideOutputToolCallSound: core.serialization.Schema<
  any,
  McpToolConfigOverrideOutputToolCallSound
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => toolCallSoundType),
  core.serialization.lazy(() => toolCallSound21),
]);
export const mcpToolConfigOverrideOutputToolCallSoundResponse =
  mcpToolConfigOverrideOutputToolCallSound;
export const mcpToolConfigOverrideOutputToolCallSoundRequest =
  mcpToolConfigOverrideOutputToolCallSound;
