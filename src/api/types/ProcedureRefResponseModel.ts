import * as core from '../../core';
import { ProcedureType, procedureType } from './ProcedureType';
import { ProcedureVisibilityOutput, procedureVisibilityOutput } from './ProcedureVisibilityOutput';

export interface ProcedureRefResponseModel {
  /** Procedure ID */
  procedureId: string;
  /** Version ID of a version of the procedure. None for a procedure never versioned. */
  versionId?: string;
  /** Procedure name */
  name?: string;
  type: ProcedureType;
  /** When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. */
  trigger?: string;
  /** Tool IDs referenced in the procedure content */
  referencedToolIds?: string[];
  /** Knowledge base IDs referenced in the procedure content */
  referencedKbIds?: string[];
  /** Procedure IDs referenced in the procedure content */
  referencedProcedureIds?: string[];
  /** Dynamic variable names used in the procedure content */
  referencedDynamicVariables?: string[];
  /** Dynamic variable names written by Update state steps */
  writtenDynamicVariables?: string[];
  /** Procedure ID of the folder this procedure is placed in. None means root. */
  folderParentId?: string;
  /** The condition that controls if the procedure is visible to the agent in its procedure menu. None means always visible. */
  visibility?: ProcedureVisibilityOutput;
}
/**
 * zurg schema for the ProcedureRefResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const procedureRefResponseModel: core.serialization.Schema<any, ProcedureRefResponseModel> =
  core.serialization.object({
    procedureId: core.serialization.property('procedure_id', core.serialization.string()),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
    name: core.serialization.string().optional(),
    type: core.serialization.lazy(() => procedureType),
    trigger: core.serialization.string().optional(),
    referencedToolIds: core.serialization.property(
      'referenced_tool_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    referencedKbIds: core.serialization.property(
      'referenced_kb_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    referencedProcedureIds: core.serialization.property(
      'referenced_procedure_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    referencedDynamicVariables: core.serialization.property(
      'referenced_dynamic_variables',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    writtenDynamicVariables: core.serialization.property(
      'written_dynamic_variables',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    folderParentId: core.serialization.property(
      'folder_parent_id',
      core.serialization.string().optional(),
    ),
    visibility: core.serialization.lazy(() => procedureVisibilityOutput).optional(),
  });
export const procedureRefResponseModelResponse = procedureRefResponseModel;
export const procedureRefResponseModelRequest = procedureRefResponseModel;
