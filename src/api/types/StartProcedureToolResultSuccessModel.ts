import * as core from '../../core';
import {
  StartProcedureToolResultSuccessModelStatus,
  startProcedureToolResultSuccessModelStatus,
} from './StartProcedureToolResultSuccessModelStatus';

export interface StartProcedureToolResultSuccessModel {
  status?: StartProcedureToolResultSuccessModelStatus;
  procedureId: string;
  procedureName: string;
  procedureEntryWorkflowNode?: string;
  procedureReturnWorkflowNode?: string;
  message?: string;
}
/**
 * zurg schema for the StartProcedureToolResultSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const startProcedureToolResultSuccessModel: core.serialization.Schema<
  any,
  StartProcedureToolResultSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => startProcedureToolResultSuccessModelStatus).optional(),
  procedureId: core.serialization.property('procedure_id', core.serialization.string()),
  procedureName: core.serialization.property('procedure_name', core.serialization.string()),
  procedureEntryWorkflowNode: core.serialization.property(
    'procedure_entry_workflow_node',
    core.serialization.string().optional(),
  ),
  procedureReturnWorkflowNode: core.serialization.property(
    'procedure_return_workflow_node',
    core.serialization.string().optional(),
  ),
  message: core.serialization.string().optional(),
});
export const startProcedureToolResultSuccessModelResponse = startProcedureToolResultSuccessModel;
export const startProcedureToolResultSuccessModelRequest = startProcedureToolResultSuccessModel;
