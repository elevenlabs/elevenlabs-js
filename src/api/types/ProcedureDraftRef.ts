import * as core from '../../core';

export interface ProcedureDraftRef {
  /** Procedure ID */
  procedureId: string;
  versionId?: unknown;
}
/**
 * zurg schema for the ProcedureDraftRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureDraftRef: core.serialization.Schema<any, ProcedureDraftRef> =
  core.serialization.object({
    procedureId: core.serialization.property('procedure_id', core.serialization.string()),
    versionId: core.serialization.property('version_id', core.serialization.unknown().optional()),
  });
export const procedureDraftRefResponse = procedureDraftRef;
export const procedureDraftRefRequest = procedureDraftRef;
