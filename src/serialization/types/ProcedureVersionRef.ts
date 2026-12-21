import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureVersionRefRequest,
  procedureVersionRefResponse,
} from '../../api/types/ProcedureVersionRef';

export const ProcedureVersionRef: core.serialization.Schema<
  ProcedureVersionRef.Raw,
  ElevenLabs.ProcedureVersionRef
> = procedureVersionRefResponse;

export declare namespace ProcedureVersionRef {
  export interface Raw {
    procedure_id: string;
    version_id: string;
  }
}
