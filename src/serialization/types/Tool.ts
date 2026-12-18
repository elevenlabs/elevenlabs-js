import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolRequest, toolResponse } from '../../api/types/Tool';
import type { Icon } from './Icon';
import type { ToolAnnotations } from './ToolAnnotations';
import type { ToolExecution } from './ToolExecution';

export const Tool: core.serialization.Schema<Tool.Raw, ElevenLabs.Tool> = toolResponse;

export declare namespace Tool {
  export interface Raw {
    name: string;
    title?: string | null;
    description?: string | null;
    inputSchema: Record<string, unknown>;
    execution?: ToolExecution.Raw | null;
    outputSchema?: Record<string, unknown> | null;
    icons?: Icon.Raw[] | null;
    annotations?: ToolAnnotations.Raw | null;
    _meta?: Record<string, unknown> | null;
  }
}
