import * as core from '../../core';
import {
  ProcedureListItemResponseModel,
  procedureListItemResponseModel,
} from './ProcedureListItemResponseModel';

export interface ListProceduresResponseModel {
  /** Procedures on the branch with their draft-aware metadata. */
  procedures: ProcedureListItemResponseModel[];
}
/**
 * zurg schema for the ListProceduresResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listProceduresResponseModel: core.serialization.Schema<
  any,
  ListProceduresResponseModel
> = core.serialization.object({
  procedures: core.serialization.list(
    core.serialization.lazy(() => procedureListItemResponseModel),
  ),
});
export const listProceduresResponseModelResponse = listProceduresResponseModel;
export const listProceduresResponseModelRequest = listProceduresResponseModel;
