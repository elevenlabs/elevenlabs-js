import * as core from '../../core';
import {
  WorkflowToolLocatorSchemaOverridesValue,
  workflowToolLocatorSchemaOverridesValue,
} from './WorkflowToolLocatorSchemaOverridesValue';

export interface WorkflowToolLocator {
  toolId: string;
  /** Per-node parameter overrides applied on top of the tool's own configuration. Keys are dotted parameter paths (webhook tools prefix keys with path_params./query_params./request_body.). These take precedence over any overrides already defined on the tool itself. */
  schemaOverrides?: Record<string, WorkflowToolLocatorSchemaOverridesValue>;
}
/**
 * zurg schema for the WorkflowToolLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowToolLocator: core.serialization.Schema<any, WorkflowToolLocator> =
  core.serialization.object({
    toolId: core.serialization.property('tool_id', core.serialization.string()),
    schemaOverrides: core.serialization.property(
      'schema_overrides',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => workflowToolLocatorSchemaOverridesValue),
        )
        .optional(),
    ),
  });
export const workflowToolLocatorResponse = workflowToolLocator;
export const workflowToolLocatorRequest = workflowToolLocator;
