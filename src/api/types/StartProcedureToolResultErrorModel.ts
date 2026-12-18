import * as core from '../../core';
import {
  StartProcedureToolErrorStatus,
  startProcedureToolErrorStatus,
} from './StartProcedureToolErrorStatus';

export interface StartProcedureToolResultErrorModel {
  status: StartProcedureToolErrorStatus;
  procedureId?: string;
  message: string;
}
/**
 * zurg schema for the StartProcedureToolResultErrorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const startProcedureToolResultErrorModel: core.serialization.Schema<
  any,
  StartProcedureToolResultErrorModel
> = core.serialization.object({
  status: core.serialization.lazy(() => startProcedureToolErrorStatus),
  procedureId: core.serialization.property('procedure_id', core.serialization.string().optional()),
  message: core.serialization.string(),
});
export const startProcedureToolResultErrorModelResponse = startProcedureToolResultErrorModel;
export const startProcedureToolResultErrorModelRequest = startProcedureToolResultErrorModel;
