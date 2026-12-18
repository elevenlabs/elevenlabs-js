import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolExecutionMode } from '../../api/types/ToolExecutionMode';

export const ToolExecutionMode: core.serialization.Schema<
  ToolExecutionMode.Raw,
  ElevenLabs.ToolExecutionMode
> = toolExecutionMode;

export declare namespace ToolExecutionMode {
  export type Raw = 'immediate' | 'post_tool_speech' | 'async';
}
