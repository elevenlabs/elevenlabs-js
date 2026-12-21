import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startProcedureToolConfigProceduresValueRequest,
  startProcedureToolConfigProceduresValueResponse,
} from '../../api/types/StartProcedureToolConfigProceduresValue';
import type { ProcedureDraftRef } from './ProcedureDraftRef';
import type { ProcedureVersionRef } from './ProcedureVersionRef';

export const StartProcedureToolConfigProceduresValue: core.serialization.Schema<
  StartProcedureToolConfigProceduresValue.Raw,
  ElevenLabs.StartProcedureToolConfigProceduresValue
> = startProcedureToolConfigProceduresValueResponse;

export declare namespace StartProcedureToolConfigProceduresValue {
  export type Raw = ProcedureVersionRef.Raw | ProcedureDraftRef.Raw;
}
