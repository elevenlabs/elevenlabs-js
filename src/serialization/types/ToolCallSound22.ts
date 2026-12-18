import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolCallSound22 } from '../../api/types/ToolCallSound22';

export const ToolCallSound22: core.serialization.Schema<
  ToolCallSound22.Raw,
  ElevenLabs.ToolCallSound22
> = toolCallSound22;

export declare namespace ToolCallSound22 {
  export type Raw = 'off';
}
