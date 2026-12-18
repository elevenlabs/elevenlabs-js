import * as core from '../../core';
import {
  EndProcedureCompletionBehavior,
  endProcedureCompletionBehavior,
} from './EndProcedureCompletionBehavior';
import {
  EndProcedureToolConfigProceduresValue,
  endProcedureToolConfigProceduresValue,
} from './EndProcedureToolConfigProceduresValue';

export interface EndProcedureToolConfig {
  procedures?: Record<string, EndProcedureToolConfigProceduresValue>;
  completionBehavior?: EndProcedureCompletionBehavior;
}
/**
 * zurg schema for the EndProcedureToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endProcedureToolConfig: core.serialization.Schema<any, EndProcedureToolConfig> =
  core.serialization.object({
    procedures: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => endProcedureToolConfigProceduresValue),
      )
      .optional(),
    completionBehavior: core.serialization.property(
      'completion_behavior',
      core.serialization.lazy(() => endProcedureCompletionBehavior).optional(),
    ),
  });
export const endProcedureToolConfigResponse = endProcedureToolConfig;
export const endProcedureToolConfigRequest = endProcedureToolConfig;
