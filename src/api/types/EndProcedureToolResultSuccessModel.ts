import * as core from '../../core';
import {
  EndProcedureToolResultSuccessModelStatus,
  endProcedureToolResultSuccessModelStatus,
} from './EndProcedureToolResultSuccessModelStatus';
import {
  EndProcedureCompletionBehavior,
  endProcedureCompletionBehavior,
} from './EndProcedureCompletionBehavior';

export interface EndProcedureToolResultSuccessModel {
  status?: EndProcedureToolResultSuccessModelStatus;
  procedureId: string;
  procedureName: string;
  completionBehavior?: EndProcedureCompletionBehavior;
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
  completionBehavior: core.serialization.property(
    'completion_behavior',
    core.serialization.lazy(() => endProcedureCompletionBehavior).optional(),
  ),
  message: core.serialization.string().optional(),
});
export const endProcedureToolResultSuccessModelResponse = endProcedureToolResultSuccessModel;
export const endProcedureToolResultSuccessModelRequest = endProcedureToolResultSuccessModel;
