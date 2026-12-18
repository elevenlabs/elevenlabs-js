import * as core from '../../../../../../core';
import {
  ProcedureVisibilityInput,
  procedureVisibilityInput,
} from '../../../../../types/ProcedureVisibilityInput';

export interface UpdateProcedureVisibilityRequestModel {
  /** The condition that controls if the procedure is visible to the agent in its procedure menu. Null clears it, so the procedure is always visible. */
  visibility?: ProcedureVisibilityInput;
}
/**
 * zurg schema for the UpdateProcedureVisibilityRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateProcedureVisibilityRequestModel: core.serialization.Schema<
  any,
  UpdateProcedureVisibilityRequestModel
> = core.serialization.object({
  visibility: core.serialization.lazy(() => procedureVisibilityInput).optional(),
});
export const updateProcedureVisibilityRequestModelResponse = updateProcedureVisibilityRequestModel;
export const updateProcedureVisibilityRequestModelRequest = updateProcedureVisibilityRequestModel;
