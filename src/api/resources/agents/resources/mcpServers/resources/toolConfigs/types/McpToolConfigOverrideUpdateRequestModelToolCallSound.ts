import * as core from '../../../../../../../../core';
import { ToolCallSoundType, toolCallSoundType } from '../../../../../../../types/ToolCallSoundType';
import { ToolCallSound24, toolCallSound24 } from './ToolCallSound24';

/**
 * Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).
 */
export type McpToolConfigOverrideUpdateRequestModelToolCallSound =
  | ToolCallSoundType
  | ToolCallSound24;

export const mcpToolConfigOverrideUpdateRequestModelToolCallSound: core.serialization.Schema<
  any,
  McpToolConfigOverrideUpdateRequestModelToolCallSound
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => toolCallSoundType),
  core.serialization.lazy(() => toolCallSound24),
]);
export const mcpToolConfigOverrideUpdateRequestModelToolCallSoundResponse =
  mcpToolConfigOverrideUpdateRequestModelToolCallSound;
export const mcpToolConfigOverrideUpdateRequestModelToolCallSoundRequest =
  mcpToolConfigOverrideUpdateRequestModelToolCallSound;
