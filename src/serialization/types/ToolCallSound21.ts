import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolCallSound21 } from '../../api/types/ToolCallSound21';

export const ToolCallSound21: core.serialization.Schema<
  ToolCallSound21.Raw,
  ElevenLabs.ToolCallSound21
> = toolCallSound21;

export declare namespace ToolCallSound21 {
  export type Raw = 'off';
}
