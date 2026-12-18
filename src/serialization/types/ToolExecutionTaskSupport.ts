import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolExecutionTaskSupport } from '../../api/types/ToolExecutionTaskSupport';

export const ToolExecutionTaskSupport: core.serialization.Schema<
  ToolExecutionTaskSupport.Raw,
  ElevenLabs.ToolExecutionTaskSupport
> = toolExecutionTaskSupport;

export declare namespace ToolExecutionTaskSupport {
  export type Raw = 'forbidden' | 'optional' | 'required';
}
