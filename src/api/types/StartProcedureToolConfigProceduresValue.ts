import * as core from '../../core';
import { ProcedureVersionRef, procedureVersionRef } from './ProcedureVersionRef';
import { ProcedureDraftRef, procedureDraftRef } from './ProcedureDraftRef';

export type StartProcedureToolConfigProceduresValue = ProcedureVersionRef | ProcedureDraftRef;

export const startProcedureToolConfigProceduresValue: core.serialization.Schema<
  any,
  StartProcedureToolConfigProceduresValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => procedureVersionRef),
  core.serialization.lazy(() => procedureDraftRef),
]);
export const startProcedureToolConfigProceduresValueResponse =
  startProcedureToolConfigProceduresValue;
export const startProcedureToolConfigProceduresValueRequest =
  startProcedureToolConfigProceduresValue;
