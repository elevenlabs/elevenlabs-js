import * as core from '../../core';
import {
  EndProcedureToolErrorStatus,
  endProcedureToolErrorStatus,
} from './EndProcedureToolErrorStatus';

export interface EndProcedureToolResultErrorModel {
  status: EndProcedureToolErrorStatus;
  procedureId?: string;
  message: string;
}
/**
 * zurg schema for the EndProcedureToolResultErrorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endProcedureToolResultErrorModel: core.serialization.Schema<
  any,
  EndProcedureToolResultErrorModel
> = core.serialization.object({
  status: core.serialization.lazy(() => endProcedureToolErrorStatus),
  procedureId: core.serialization.property('procedure_id', core.serialization.string().optional()),
  message: core.serialization.string(),
});
export const endProcedureToolResultErrorModelResponse = endProcedureToolResultErrorModel;
export const endProcedureToolResultErrorModelRequest = endProcedureToolResultErrorModel;
