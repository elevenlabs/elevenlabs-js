import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endProcedureToolConfigProceduresValueRequest,
  endProcedureToolConfigProceduresValueResponse,
} from '../../api/types/EndProcedureToolConfigProceduresValue';
import type { ProcedureDraftRef } from './ProcedureDraftRef';
import type { ProcedureVersionRef } from './ProcedureVersionRef';

export const EndProcedureToolConfigProceduresValue: core.serialization.Schema<
  EndProcedureToolConfigProceduresValue.Raw,
  ElevenLabs.EndProcedureToolConfigProceduresValue
> = endProcedureToolConfigProceduresValueResponse;

export declare namespace EndProcedureToolConfigProceduresValue {
  export type Raw = ProcedureVersionRef.Raw | ProcedureDraftRef.Raw;
}
