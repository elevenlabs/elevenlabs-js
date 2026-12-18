import * as core from '../../core';
import { ProcedureType, procedureType } from './ProcedureType';
import { ProcedureVisibilityOutput, procedureVisibilityOutput } from './ProcedureVisibilityOutput';

export interface ProcedureAtVersionResponseModel {
  /** Procedure ID */
  procedureId: string;
  /** Version ID of a version of the procedure. None for a procedure never versioned. */
  versionId?: string;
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
 * zurg schema for the ProcedureAtVersionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureAtVersionResponseModel: core.serialization.Schema<
  any,
  ProcedureAtVersionResponseModel
> = core.serialization.object({
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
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
export const procedureAtVersionResponseModelResponse = procedureAtVersionResponseModel;
export const procedureAtVersionResponseModelRequest = procedureAtVersionResponseModel;
