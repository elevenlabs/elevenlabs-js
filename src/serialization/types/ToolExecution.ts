import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolExecutionRequest, toolExecutionResponse } from '../../api/types/ToolExecution';
import type { ToolExecutionTaskSupport } from './ToolExecutionTaskSupport';

export const ToolExecution: core.serialization.Schema<ToolExecution.Raw, ElevenLabs.ToolExecution> =
  toolExecutionResponse;

export declare namespace ToolExecution {
  export interface Raw {
    taskSupport?: ToolExecutionTaskSupport.Raw | null;
  }
}
