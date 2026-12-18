import * as core from '../../core';
import { ProcedureType, procedureType } from './ProcedureType';
import { ProcedureVisibilityInput, procedureVisibilityInput } from './ProcedureVisibilityInput';

export interface CreateProcedureRequestModel {
  /** Procedure name */
  name?: string;
  /** Initial procedure content */
  content?: string;
  type?: ProcedureType;
  /** When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias. */
  trigger?: string;
  /** Procedure ID of the folder to create this procedure in, or null for root. */
  folderParentId?: string;
  /** The condition that controls if the procedure is visible to the agent in its procedure menu. None means always visible. */
  visibility?: ProcedureVisibilityInput;
}
/**
 * zurg schema for the CreateProcedureRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createProcedureRequestModel: core.serialization.Schema<
  any,
  CreateProcedureRequestModel
> = core.serialization.object({
  name: core.serialization.string().optional(),
  content: core.serialization.string().optional(),
  type: core.serialization.lazy(() => procedureType).optional(),
  trigger: core.serialization.string().optional(),
  folderParentId: core.serialization.property(
    'folder_parent_id',
    core.serialization.string().optional(),
  ),
  visibility: core.serialization.lazy(() => procedureVisibilityInput).optional(),
});
export const createProcedureRequestModelResponse = createProcedureRequestModel;
export const createProcedureRequestModelRequest = createProcedureRequestModel;
