import * as core from '../../core';
import { ProcedureVersionRef, procedureVersionRef } from './ProcedureVersionRef';
import { ProcedureDraftRef, procedureDraftRef } from './ProcedureDraftRef';

export type EndProcedureToolConfigProceduresValue = ProcedureVersionRef | ProcedureDraftRef;

export const endProcedureToolConfigProceduresValue: core.serialization.Schema<
  any,
  EndProcedureToolConfigProceduresValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => procedureVersionRef),
  core.serialization.lazy(() => procedureDraftRef),
]);
export const endProcedureToolConfigProceduresValueResponse = endProcedureToolConfigProceduresValue;
export const endProcedureToolConfigProceduresValueRequest = endProcedureToolConfigProceduresValue;
