import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolCallSoundType } from '../../api/types/ToolCallSoundType';

export const ToolCallSoundType: core.serialization.Schema<
  ToolCallSoundType.Raw,
  ElevenLabs.ToolCallSoundType
> = toolCallSoundType;

export declare namespace ToolCallSoundType {
  export type Raw = 'typing' | 'elevator1' | 'elevator2' | 'elevator3' | 'elevator4';
}
