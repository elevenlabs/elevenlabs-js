import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolErrorHandlingMode } from '../../api/types/ToolErrorHandlingMode';

export const ToolErrorHandlingMode: core.serialization.Schema<
  ToolErrorHandlingMode.Raw,
  ElevenLabs.ToolErrorHandlingMode
> = toolErrorHandlingMode;

export declare namespace ToolErrorHandlingMode {
  export type Raw = 'auto' | 'summarized' | 'passthrough' | 'hide';
}
