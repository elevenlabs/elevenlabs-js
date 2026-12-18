import * as core from '../../core';

export interface ProcedureVersionRef {
  /** Procedure ID */
  procedureId: string;
  /** Version ID of the procedure version. */
  versionId: string;
}
/**
 * zurg schema for the ProcedureVersionRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureVersionRef: core.serialization.Schema<any, ProcedureVersionRef> =
  core.serialization.object({
    procedureId: core.serialization.property('procedure_id', core.serialization.string()),
    versionId: core.serialization.property('version_id', core.serialization.string()),
  });
export const procedureVersionRefResponse = procedureVersionRef;
export const procedureVersionRefRequest = procedureVersionRef;
