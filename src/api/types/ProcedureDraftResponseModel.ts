import * as core from '../../core';
import { ProcedureType, procedureType } from './ProcedureType';
import { ProcedureVisibilityOutput, procedureVisibilityOutput } from './ProcedureVisibilityOutput';

export interface ProcedureDraftResponseModel {
  /** Procedure ID */
  procedureId: string;
  /** Procedure name */
  name: string;
  /** Procedure content */
  content: string;
  type: ProcedureType;
  /** When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. */
  trigger?: string;
  /** Procedure ID of the folder this procedure is placed in. None means root. */
  folderParentId?: string;
  /** The condition that controls if the procedure is visible to the agent in its procedure menu. None means always visible. */
  visibility?: ProcedureVisibilityOutput;
}
/**
 * zurg schema for the ProcedureDraftResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureDraftResponseModel: core.serialization.Schema<
  any,
  ProcedureDraftResponseModel
> = core.serialization.object({
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
  name: core.serialization.string(),
  content: core.serialization.string(),
  type: core.serialization.lazy(() => procedureType),
  trigger: core.serialization.string().optional(),
  folderParentId: core.serialization.property(
    'folder_parent_id',
    core.serialization.string().optional(),
  ),
  visibility: core.serialization.lazy(() => procedureVisibilityOutput).optional(),
});
export const procedureDraftResponseModelResponse = procedureDraftResponseModel;
export const procedureDraftResponseModelRequest = procedureDraftResponseModel;
