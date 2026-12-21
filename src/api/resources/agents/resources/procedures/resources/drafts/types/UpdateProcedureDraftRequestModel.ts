import * as core from '../../../../../../../../core';
import { ProcedureType, procedureType } from '../../../../../../../types/ProcedureType';

export interface UpdateProcedureDraftRequestModel {
  /** Procedure name */
  name: string;
  /** Procedure content */
  content: string;
  type: ProcedureType;
  /** When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias. */
  trigger?: string;
}
/**
 * zurg schema for the UpdateProcedureDraftRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateProcedureDraftRequestModel: core.serialization.Schema<
  any,
  UpdateProcedureDraftRequestModel
> = core.serialization.object({
  name: core.serialization.string(),
  content: core.serialization.string(),
  type: core.serialization.lazy(() => procedureType),
  trigger: core.serialization.string().optional(),
});
export const updateProcedureDraftRequestModelResponse = updateProcedureDraftRequestModel;
export const updateProcedureDraftRequestModelRequest = updateProcedureDraftRequestModel;
