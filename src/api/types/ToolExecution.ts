import * as core from '../../core';
import { ToolExecutionTaskSupport, toolExecutionTaskSupport } from './ToolExecutionTaskSupport';

/**
 * Execution-related properties for a tool (2025-11-25 only).
 */
export interface ToolExecution {
  taskSupport?: ToolExecutionTaskSupport;
}
/**
 * zurg schema for the ToolExecution model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolExecution: core.serialization.Schema<any, ToolExecution> =
  core.serialization.object({
    taskSupport: core.serialization.lazy(() => toolExecutionTaskSupport).optional(),
  });
export const toolExecutionResponse = toolExecution;
export const toolExecutionRequest = toolExecution;
