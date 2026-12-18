import * as core from '../../core';
import { ToolExecution, toolExecution } from './ToolExecution';
import { Icon, icon } from './Icon';
import { ToolAnnotations, toolAnnotations } from './ToolAnnotations';

/**
 * Definition for a tool the client can call.
 */
export interface Tool {
  name: string;
  title?: string;
  description?: string;
  inputSchema: Record<string, unknown>;
  execution?: ToolExecution;
  outputSchema?: Record<string, unknown>;
  icons?: Icon[];
  annotations?: ToolAnnotations;
  meta?: Record<string, unknown>;
}
/**
 * zurg schema for the Tool model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const tool: core.serialization.Schema<any, Tool> = core.serialization.object({
  name: core.serialization.string(),
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  inputSchema: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  execution: core.serialization.lazy(() => toolExecution).optional(),
  outputSchema: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
  icons: core.serialization.list(core.serialization.lazy(() => icon)).optional(),
  annotations: core.serialization.lazy(() => toolAnnotations).optional(),
  meta: core.serialization.property(
    '_meta',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
});
export const toolResponse = tool;
export const toolRequest = tool;
