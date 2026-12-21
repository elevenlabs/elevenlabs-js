import * as core from '../../../../../../../../core';
import { ToolCallSoundType, toolCallSoundType } from '../../../../../../../types/ToolCallSoundType';
import { ToolCallSound23, toolCallSound23 } from './ToolCallSound23';

/**
 * Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).
 */
export type McpToolConfigOverrideCreateRequestModelToolCallSound =
  | ToolCallSoundType
  | ToolCallSound23;

export const mcpToolConfigOverrideCreateRequestModelToolCallSound: core.serialization.Schema<
  any,
  McpToolConfigOverrideCreateRequestModelToolCallSound
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => toolCallSoundType),
  core.serialization.lazy(() => toolCallSound23),
]);
export const mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse =
  mcpToolConfigOverrideCreateRequestModelToolCallSound;
export const mcpToolConfigOverrideCreateRequestModelToolCallSoundRequest =
  mcpToolConfigOverrideCreateRequestModelToolCallSound;
