import * as core from '../../core';
import {
  StartProcedureToolConfigProceduresValue,
  startProcedureToolConfigProceduresValue,
} from './StartProcedureToolConfigProceduresValue';

export interface StartProcedureToolConfig {
  procedures?: Record<string, StartProcedureToolConfigProceduresValue>;
}
/**
 * zurg schema for the StartProcedureToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const startProcedureToolConfig: core.serialization.Schema<any, StartProcedureToolConfig> =
  core.serialization.object({
    procedures: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => startProcedureToolConfigProceduresValue),
      )
      .optional(),
  });
export const startProcedureToolConfigResponse = startProcedureToolConfig;
export const startProcedureToolConfigRequest = startProcedureToolConfig;
