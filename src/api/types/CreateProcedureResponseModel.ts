import * as core from '../../core';

export interface CreateProcedureResponseModel {
  /** ID of the created procedure */
  procedureId: string;
}
/**
 * zurg schema for the CreateProcedureResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createProcedureResponseModel: core.serialization.Schema<
  any,
  CreateProcedureResponseModel
> = core.serialization.object({
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
});
export const createProcedureResponseModelResponse = createProcedureResponseModel;
export const createProcedureResponseModelRequest = createProcedureResponseModel;
