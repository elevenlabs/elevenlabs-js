import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolCallSoundBehavior } from '../../api/types/ToolCallSoundBehavior';

export const ToolCallSoundBehavior: core.serialization.Schema<
  ToolCallSoundBehavior.Raw,
  ElevenLabs.ToolCallSoundBehavior
> = toolCallSoundBehavior;

export declare namespace ToolCallSoundBehavior {
  export type Raw = 'auto' | 'always';
}
