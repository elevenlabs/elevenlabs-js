import * as core from '../../core';
import {
  EndProcedureToolResultSuccessModelStatus,
  endProcedureToolResultSuccessModelStatus,
} from './EndProcedureToolResultSuccessModelStatus';

export interface EndProcedureToolResultSuccessModel {
  status?: EndProcedureToolResultSuccessModelStatus;
  procedureId: string;
  procedureName: string;
  message?: string;
}
/**
 * zurg schema for the EndProcedureToolResultSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endProcedureToolResultSuccessModel: core.serialization.Schema<
  any,
  EndProcedureToolResultSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => endProcedureToolResultSuccessModelStatus).optional(),
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
  procedureName: core.serialization.property('procedure_name', core.serialization.string()),
  message: core.serialization.string().optional(),
});
export const endProcedureToolResultSuccessModelResponse = endProcedureToolResultSuccessModel;
export const endProcedureToolResultSuccessModelRequest = endProcedureToolResultSuccessModel;
